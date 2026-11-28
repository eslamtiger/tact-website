import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { getPost, getSettings } from '@/lib/content';
import type { Locale } from '@/lib/routing';

export const dynamic = 'force-dynamic';

export default async function BlogPost({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const ar = locale === 'ar';
  const post = getPost(slug);
  if (!post) notFound();
  const settings = getSettings();
  const body = (ar ? post.body_ar : post.body_en || post.body_ar) || '';
  const title = ar ? post.title_ar : post.title_en || post.title_ar;

  return (
    <>
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog />
      <section className="svc-hero">
        <div className="wrap">
          <p className="eyebrow">📝 {new Date(post.created_at).toLocaleDateString(ar ? 'ar-EG' : 'en-GB')}</p>
          <h1>{title}</h1>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="wrap" style={{ maxWidth: 760 }}>
          {post.cover ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={post.cover} alt="" style={{ width: '100%', borderRadius: 20, marginBottom: 24 }} />
          ) : null}
          {body.split(/\n{2,}/).map((para, i) => (
            <p key={i} className="lead" style={{ maxWidth: 'none' }}>
              {para}
            </p>
          ))}
          <p style={{ marginTop: 32 }}>
            <Link className="btn ghost sm" href={`/${locale}/blog`}>
              {ar ? 'كل المقالات' : 'All posts'}
            </Link>
          </p>
        </div>
      </section>
      <Footer locale={locale} />
    </>
  );
}
