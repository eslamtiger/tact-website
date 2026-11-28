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
      <a className="skip" href="#main">{ar ? 'تخطَّ إلى المحتوى' : 'Skip to content'}</a>
      <Header locale={locale} whatsapp={settings.whatsapp} showBlog />
      <main id="main">
        <section className="svc-hero">
          <div className="wrap">
            <p className="hero-meta">{new Date(post.created_at).toLocaleDateString(ar ? 'ar-EG' : 'en-GB')}</p>
            <h1>{title}</h1>
          </div>
        </section>
        <article className="wrap">
          <div className="post-body">
            {post.cover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className="post-cover" src={post.cover} alt="" />
            ) : null}
            {body.split(/\n{2,}/).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <Link className="btn quiet sm" href={`/${locale}/blog`}>
              {ar ? 'كل المقالات' : 'All posts'}
            </Link>
          </div>
        </article>
      </main>
      <Footer locale={locale} email={settings.contact_email} />
    </>
  );
}
