import Link from 'next/link';
import type { Locale } from '@/lib/routing';
import { isAdmin } from '@/lib/auth';
import { getSettings, getProjects, getPosts, getLinks, getVideos } from '@/lib/content';
import {
  loginAction, logoutAction, saveProjectAction, deleteProjectAction, toggleProjectAction,
  saveSettingsAction, savePostAction, deletePostAction, addLinkAction, deleteLinkAction,
  addVideoAction, deleteVideoAction
} from './actions';

export const metadata = { title: 'لوحة التحكم — TACT admin' };
export const dynamic = 'force-dynamic';

export default async function AdminPage({
  params,
  searchParams
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ error?: string; edit?: string }>;
}) {
  const { locale } = await params;
  const { error, edit } = await searchParams;
  const authed = await isAdmin();
  const enabled = process.env.ENABLE_ADMIN === 'true';

  if (!enabled) {
    return (
      <main className="adm-wrap">
        <h1>لوحة التحكم مقفولة</h1>
        <p>الأدمن متوقف حاليًا. فعّله بمتغير البيئة <code>ENABLE_ADMIN=true</code>.</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="adm-wrap">
        <h1>دخول لوحة التحكم</h1>
        {error ? <p className="adm-err">الباسورد غلط.</p> : null}
        <form action={loginAction} className="adm-card">
          <label>
            الباسورد
            <input type="password" name="password" required autoFocus />
          </label>
          <button className="btn primary" type="submit">دخول</button>
        </form>
      </main>
    );
  }

  const settings = getSettings();
  const projects = getProjects(false);
  const posts = getPosts(false);
  const editing = edit ? projects.find((p) => p.id === edit) : undefined;
  const links = getLinks('nav');
  const videos = getVideos('home');

  return (
    <main className="adm-wrap">
      <header className="adm-top">
        <h1>لوحة تحكم TACT</h1>
        <div>
          <Link className="btn ghost sm" href={`/${locale}`}>الموقع</Link>
          <form action={logoutAction} style={{ display: 'inline' }}>
            <button className="btn ghost sm" type="submit">خروج</button>
          </form>
        </div>
      </header>

      <section className="adm-card">
        <h2>المشاريع</h2>
        <table className="adm-table">
          <thead><tr><th>العنوان</th><th>الحالة</th><th>ظاهر</th><th></th></tr></thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>{p.title_ar}<br /><small>{p.title_en}</small></td>
                <td>{p.status}</td>
                <td>{p.visible ? 'نعم' : 'لا'}</td>
                <td className="adm-actions">
                  <Link className="btn ghost sm" href={`?edit=${p.id}`}>تعديل</Link>
                  <form action={toggleProjectAction}><input type="hidden" name="id" value={p.id} /><button className="btn ghost sm" type="submit">إظهار/إخفاء</button></form>
                  <form action={deleteProjectAction}><input type="hidden" name="id" value={p.id} /><button className="btn ghost sm" type="submit">حذف</button></form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3>{editing ? `تعديل: ${editing.title_ar}` : 'إضافة مشروع'}</h3>
        <form action={saveProjectAction} className="adm-form" key={editing ? editing.id : 'new'}>
          {editing ? <input type="hidden" name="id" value={editing.id} /> : null}
          <input name="title_ar" placeholder="العنوان بالعربي" required defaultValue={editing ? editing.title_ar : ''} />
          <input name="title_en" placeholder="Title (English)" required defaultValue={editing ? editing.title_en : ''} />
          <textarea name="summary_ar" placeholder="الوصف بالعربي" rows={2} defaultValue={editing ? editing.summary_ar : ''} />
          <textarea name="summary_en" placeholder="Summary (English)" rows={2} defaultValue={editing ? editing.summary_en : ''} />
          <input name="status" placeholder="in-progress" defaultValue={editing ? editing.status : 'in-progress'} />
          <input name="image" placeholder="/uploads/example.jpg" defaultValue={editing ? editing.image : ''} />
          <input name="sort" type="number" defaultValue={editing ? editing.sort : 10} />
          <label className="adm-check"><input type="checkbox" name="visible" defaultChecked={editing ? Boolean(editing.visible) : true} /> ظاهر على الموقع</label>
          <div className="adm-actions">
            <button className="btn primary" type="submit">{editing ? 'حفظ التعديل' : 'حفظ المشروع'}</button>
            {editing ? <Link className="btn ghost sm" href=".">إلغاء</Link> : null}
          </div>
        </form>
      </section>

      <section className="adm-card">
        <h2>إعدادات الموقع</h2>
        <form action={saveSettingsAction} className="adm-form">
          <label>رقم الواتساب (بصيغة دولية بدون +)<input name="whatsapp" defaultValue={settings.whatsapp} placeholder="201234567890" /></label>
          <label>إيميل التواصل<input name="contact_email" defaultValue={settings.contact_email} /></label>
          <label>إنستجرام<input name="instagram" defaultValue={settings.instagram} /></label>
          <label>لينكدإن<input name="linkedin" defaultValue={settings.linkedin} /></label>
          <label>عنوان الموقع بالعربي<input name="site_title_ar" defaultValue={settings.site_title_ar} /></label>
          <label>Site title (English)<input name="site_title_en" defaultValue={settings.site_title_en} /></label>
          <button className="btn primary" type="submit">حفظ الإعدادات</button>
        </form>
      </section>

      <section className="adm-card">
        <h2>المقالات (بلوج)</h2>
        <ul className="adm-list">
          {posts.map((p) => (
            <li key={p.id}>
              <span>{p.title_ar} <small>({p.slug}) {p.published ? '— منشور' : '— مسودة'}</small></span>
              <form action={deletePostAction}><input type="hidden" name="id" value={p.id} /><button className="btn ghost sm" type="submit">حذف</button></form>
            </li>
          ))}
          {posts.length === 0 ? <li>مفيش مقالات لسه.</li> : null}
        </ul>
        <h3>مقال جديد</h3>
        <form action={savePostAction} className="adm-form">
          <input name="slug" placeholder="slug-latin" />
          <input name="title_ar" placeholder="العنوان" required />
          <input name="title_en" placeholder="Title (English)" />
          <textarea name="body_ar" placeholder="النص بالعربي" rows={4} />
          <textarea name="body_en" placeholder="Body (English)" rows={4} />
          <input name="cover" placeholder="/uploads/cover.jpg" />
          <label className="adm-check"><input type="checkbox" name="published" /> نشر المقال</label>
          <button className="btn primary" type="submit">حفظ المقال</button>
        </form>
      </section>

      <section className="adm-card">
        <h2>لينكات وفيديوهات</h2>
        <ul className="adm-list">
          {links.map((l) => (
            <li key={l.id}>
              <span>{l.label_ar} → {l.href}</span>
              <form action={deleteLinkAction}><input type="hidden" name="id" value={l.id} /><button className="btn ghost sm" type="submit">حذف</button></form>
            </li>
          ))}
          {videos.map((v) => (
            <li key={`v-${v.id}`}>
              <span>🎬 {v.title} — {v.url}</span>
              <form action={deleteVideoAction}><input type="hidden" name="id" value={v.id} /><button className="btn ghost sm" type="submit">حذف</button></form>
            </li>
          ))}
        </ul>
        <div className="adm-two">
          <form action={addLinkAction} className="adm-form">
            <h3>لينك جديد</h3>
            <input name="label_ar" placeholder="الاسم بالعربي" required />
            <input name="label_en" placeholder="Label (English)" />
            <input name="href" placeholder="/ar/new-page" required />
            <button className="btn primary" type="submit">إضافة لينك</button>
          </form>
          <form action={addVideoAction} className="adm-form">
            <h3>فيديو جديد</h3>
            <input name="title" placeholder="عنوان الفيديو" required />
            <input name="url" placeholder="https://youtu.be/..." required />
            <button className="btn primary" type="submit">إضافة فيديو</button>
          </form>
        </div>
      </section>
    </main>
  );
}
