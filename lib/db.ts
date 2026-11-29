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
    contact_email: '',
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
      ['maarej', 'منصة تعليمية لسنتر', 'Education platform for a learning centre',
        'منصة للسنتر التعليمي: صفحات، إدارة محتوى، وتشغيل للمدرسين. لسه شغالين عليها.',
        'A platform for a learning centre: pages, content management and teacher operations. Still in progress.', 2],
      ['math-quest', 'Math Quest — لعبة تعليمية للرياضيات', 'Math Quest — a maths learning game',
        'لعبة تعليمية للرياضيات على المنهج المصري، بنبنيها ونختبرها عندنا. لسه شغالين عليها.',
        'A maths learning game for the Egyptian curriculum, built and tested in-house. Still in progress.', 3],
      ['rawnaq', 'رونق — جلدية وتجميل', 'Rawnaq — dermatology and cosmetics',
        'عميل في مجال الجلدية والتجميل. شغالين معاه حاليًا.', 'A dermatology and cosmetics client. We are working with them now.', 1],
      ['el-deeb', 'تسويق لسلسلة صيدليات', 'Marketing for a pharmacy chain',
        'تسويق ومحتوى لسلسلة صيدليات. لسه شغالين عليه.', 'Marketing and content for a pharmacy chain. Still in progress.', 4]
    ];
    for (const [id, ta, te, sa, se, sort] of seed) ins.run(id, ta, te, sa, se, 'in-progress', 1, sort);
  }
}
