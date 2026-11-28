import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getPosts, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export const metadata = { title: 'المدونة — Blog' };
export const dynamic = 'force-dynamic';

export default async function BlogIndex({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const ar = locale === 'ar';
  const posts = getPosts();
  const settings = getSettings();

  return (
    <>
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog />
      <section className="svc-hero">
        <div className="wrap">
          <p className="eyebrow">📝 {ar ? 'المدونة' : 'Blog'}</p>
          <h1>{ar ? 'ملاحظات من الشغل' : 'Notes from the work'}</h1>
          <p className="lead">
            {ar
              ? 'بنكتب اللي بنتعلمه من المشاريع، بأرقام حقيقية ومن غير مبالغة.'
              : 'What we learn on projects, with real numbers and no hype.'}
          </p>
        </div>
      </section>
      <section style={{ paddingTop: 14 }}>
        <div className="wrap">
          {posts.length === 0 ? (
            <p className="lead">{ar ? 'مفيش مقالات منشورة لسه.' : 'No published posts yet.'}</p>
          ) : (
            <div className="work">
              {posts.map((p) => (
                <article key={p.id}>
                  <span className="badge">📝 {new Date(p.created_at).toLocaleDateString(ar ? 'ar-EG' : 'en-GB')}</span>
                  <h3>
                    <Link href={`/${locale}/blog/${p.slug}`}>{ar ? p.title_ar : p.title_en || p.title_ar}</Link>
                  </h3>
                  <p>{(ar ? p.body_ar : p.body_en || p.body_ar).slice(0, 180)}…</p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
      <Footer locale={locale} />
    </>
  );
}
