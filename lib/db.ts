import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

let instance: DatabaseSync | null = null;

export function db(): DatabaseSync {
  if (instance) return instance;
  const file = process.env.DATABASE_PATH || path.join(process.cwd(), 'data', 'tact.db');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  instance = new DatabaseSync(file);
  migrate(instance);
  return instance;
}

function migrate(d: DatabaseSync) {
  d.exec(`
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL DEFAULT '');
    CREATE TABLE IF NOT EXISTS projects (
      id TEXT PRIMARY KEY, title_ar TEXT, title_en TEXT, summary_ar TEXT, summary_en TEXT,
      status TEXT DEFAULT 'in-progress', image TEXT DEFAULT '', visible INTEGER DEFAULT 1, sort INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE, title_ar TEXT, title_en TEXT,
      body_ar TEXT, body_en TEXT, cover TEXT DEFAULT '', published INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS links (
      id INTEGER PRIMARY KEY AUTOINCREMENT, label_ar TEXT, label_en TEXT, href TEXT,
      placement TEXT DEFAULT 'nav', sort INTEGER DEFAULT 0
    );
    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, phone TEXT NOT NULL, service TEXT DEFAULT '',
      problem TEXT DEFAULT '', locale TEXT DEFAULT 'ar', created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, url TEXT, placement TEXT DEFAULT 'home', sort INTEGER DEFAULT 0
    );
  `);

  const defaults: Record<string, string> = {
    whatsapp: '',
    contact_email: 'hello@tact.example',
    instagram: '',
    linkedin: '',
    site_title_ar: 'TACT — شريك النمو التشغيلي',
    site_title_en: 'TACT — operational growth partner'
  };
  const put = d.prepare('INSERT OR IGNORE INTO settings (key, value) VALUES (?, ?)');
  for (const [k, v] of Object.entries(defaults)) put.run(k, v);

  const count = d.prepare('SELECT COUNT(*) AS n FROM projects').get() as { n: number };
  if (Number(count.n) === 0) {
    const ins = d.prepare(
      'INSERT INTO projects (id, title_ar, title_en, summary_ar, summary_en, status, visible, sort) VALUES (?,?,?,?,?,?,?,?)'
    );
    const seed: [string, string, string, string, string, number][] = [
      ['maarej', 'معارج — منصة تعليمية', 'Maarej — education platform',
        'بناء منصة للسنتر التعليمي: صفحات، إدارة محتوى، وتشغيل للمدرسين. المشروع في مرحلة البناء.',
        'Platform for a learning centre: pages, content management and teacher operations. Still in build.', 1],
      ['math-quest', 'Math Quest — لعبة تعليمية للرياضيات', 'Math Quest — a maths learning game',
        'لعبة تعليمية بمنهج مصري، تصميم لعبة من GPT وتنفيذ هندسي عندنا، مع اختبارات آلية.',
        'Educational game on the Egyptian curriculum: game design by GPT, engineering and automated tests by TACT.', 2],
      ['rawnaq', 'رونق — أنظمة مبيعات', 'Rawnaq — sales systems',
        'أنظمة مبيعات ومتابعة للعملاء. المشروع قيد التنفيذ.', 'Sales and customer follow-up systems. Still in progress.', 3],
      ['el-deeb', 'صيدليات الديب — تسويق', 'El-Deeb Pharmacies — marketing',
        'تسويق ومحتوى لسلسلة صيدليات. المشروع قيد التنفيذ.', 'Marketing and content for a pharmacy chain. Still in progress.', 4]
    ];
    for (const [id, ta, te, sa, se, sort] of seed) ins.run(id, ta, te, sa, se, 'in-progress', 1, sort);
  }
}
