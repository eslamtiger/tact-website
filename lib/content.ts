import { db } from './db';

export type Project = {
  id: string; title_ar: string; title_en: string; summary_ar: string; summary_en: string;
  status: string; image: string; visible: number; sort: number;
};
export type Post = {
  id: number; slug: string; title_ar: string; title_en: string; body_ar: string; body_en: string;
  cover: string; published: number; created_at: string;
};

export function getSettings(): Record<string, string> {
  const rows = db().prepare('SELECT key, value FROM settings').all() as { key: string; value: string }[];
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export function getProjects(onlyVisible = true): Project[] {
  const sql = onlyVisible
    ? 'SELECT * FROM projects WHERE visible = 1 ORDER BY sort, id'
    : 'SELECT * FROM projects ORDER BY sort, id';
  return db().prepare(sql).all() as unknown as Project[];
}

export function getPosts(onlyPublished = true): Post[] {
  const sql = onlyPublished
    ? 'SELECT * FROM posts WHERE published = 1 ORDER BY created_at DESC'
    : 'SELECT * FROM posts ORDER BY created_at DESC';
  return db().prepare(sql).all() as unknown as Post[];
}

export function getPost(slug: string): Post | undefined {
  return db().prepare('SELECT * FROM posts WHERE slug = ? AND published = 1').get(slug) as unknown as Post | undefined;
}

export function getLinks(placement = 'nav') {
  return db().prepare('SELECT * FROM links WHERE placement = ? ORDER BY sort, id').all(placement) as unknown as
    { id: number; label_ar: string; label_en: string; href: string }[];
}

export function getVideos(placement = 'home') {
  return db().prepare('SELECT * FROM videos WHERE placement = ? ORDER BY sort, id').all(placement) as unknown as
    { id: number; title: string; url: string }[];
}

export type Lead = {
  id: number; name: string; phone: string; service: string; problem: string; locale: string; created_at: string;
};

export function getLeads(limit = 100): Lead[] {
  return db().prepare('SELECT * FROM leads ORDER BY created_at DESC, id DESC LIMIT ?').all(limit) as unknown as Lead[];
}
