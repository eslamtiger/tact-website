'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { isAdmin, signIn, signOut } from '@/lib/auth';

async function guard() {
  if (!(await isAdmin())) throw new Error('unauthorized');
}

function str(f: FormData, k: string) {
  return String(f.get(k) ?? '');
}

export async function loginAction(formData: FormData) {
  const ok = await signIn(str(formData, 'password'));
  if (!ok) redirect('?error=1');
  revalidatePath('/');
  redirect('.');
}

export async function logoutAction() {
  await signOut();
  redirect('.');
}

export async function saveProjectAction(formData: FormData) {
  await guard();
  const id = str(formData, 'id').trim();
  const d = db();
  const args = [
    str(formData, 'title_ar'), str(formData, 'title_en'), str(formData, 'summary_ar'), str(formData, 'summary_en'),
    str(formData, 'status') || 'in-progress', str(formData, 'image'), formData.get('visible') ? 1 : 0,
    Number(formData.get('sort') || 0)
  ];
  if (id) {
    d.prepare('UPDATE projects SET title_ar=?, title_en=?, summary_ar=?, summary_en=?, status=?, image=?, visible=?, sort=? WHERE id=?')
      .run(...args, id);
  } else {
    const newId = str(formData, 'title_en').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `p-${Date.now()}`;
    d.prepare('INSERT INTO projects (title_ar, title_en, summary_ar, summary_en, status, image, visible, sort, id) VALUES (?,?,?,?,?,?,?,?,?)')
      .run(...args, newId);
  }
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function deleteProjectAction(formData: FormData) {
  await guard();
  db().prepare('DELETE FROM projects WHERE id = ?').run(str(formData, 'id'));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function toggleProjectAction(formData: FormData) {
  await guard();
  db().prepare('UPDATE projects SET visible = CASE visible WHEN 1 THEN 0 ELSE 1 END WHERE id = ?').run(str(formData, 'id'));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function saveSettingsAction(formData: FormData) {
  await guard();
  const stmt = db().prepare('INSERT INTO settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value');
  for (const k of ['whatsapp', 'contact_email', 'instagram', 'linkedin', 'site_title_ar', 'site_title_en']) {
    stmt.run(k, str(formData, k));
  }
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function savePostAction(formData: FormData) {
  await guard();
  const d = db();
  const id = str(formData, 'id');
  const args = [
    str(formData, 'slug') || `post-${Date.now()}`,
    str(formData, 'title_ar'), str(formData, 'title_en'), str(formData, 'body_ar'), str(formData, 'body_en'),
    str(formData, 'cover'), formData.get('published') ? 1 : 0
  ];
  if (id) {
    d.prepare('UPDATE posts SET slug=?, title_ar=?, title_en=?, body_ar=?, body_en=?, cover=?, published=? WHERE id=?').run(...args, id);
  } else {
    d.prepare('INSERT INTO posts (slug, title_ar, title_en, body_ar, body_en, cover, published) VALUES (?,?,?,?,?,?,?)').run(...args);
  }
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function deletePostAction(formData: FormData) {
  await guard();
  db().prepare('DELETE FROM posts WHERE id = ?').run(str(formData, 'id'));
  revalidatePath('/[locale]/admin', 'page');
}

export async function addLinkAction(formData: FormData) {
  await guard();
  db().prepare('INSERT INTO links (label_ar, label_en, href, placement, sort) VALUES (?,?,?,?,?)')
    .run(str(formData, 'label_ar'), str(formData, 'label_en'), str(formData, 'href') || '#', str(formData, 'placement') || 'nav', Number(formData.get('sort') || 0));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function deleteLinkAction(formData: FormData) {
  await guard();
  db().prepare('DELETE FROM links WHERE id = ?').run(str(formData, 'id'));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function addVideoAction(formData: FormData) {
  await guard();
  db().prepare('INSERT INTO videos (title, url, placement, sort) VALUES (?,?,?,?)')
    .run(str(formData, 'title'), str(formData, 'url'), str(formData, 'placement') || 'home', Number(formData.get('sort') || 0));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}

export async function deleteVideoAction(formData: FormData) {
  await guard();
  db().prepare('DELETE FROM videos WHERE id = ?').run(str(formData, 'id'));
  revalidatePath('/[locale]', 'page');
  revalidatePath('/[locale]/admin', 'page');
}
