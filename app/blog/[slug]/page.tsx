import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock } from "lucide-react";
import { getAllPostMeta, getPost, getPostSlugs, readingMinutes } from "@/lib/blog";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/JsonLd";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `${SITE_URL}/blog/${post.slug}`,
      languages: {
        en: `${SITE_URL}/blog/${post.slug}`,
        ar: `${SITE_URL}/blog/${post.slug}?lang=ar`,
      },
    },
    openGraph: {
      title: `${post.title} | ${SITE_NAME}`,
      description: post.excerpt,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const others = getAllPostMeta().filter((p) => p.slug !== post.slug);

  const blogPosting = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    ...(post.updated ? { dateModified: post.updated } : {}),
    author: { "@type": "Organization", name: post.author, url: SITE_URL },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    inLanguage: "en",
  };

  const faqPage = post.faq
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: post.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }
    : null;

  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <JsonLd data={blogPosting} />
      {faqPage && <JsonLd data={faqPage} />}
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title, url: `${SITE_URL}/blog/${post.slug}` },
        ])}
      />

      <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-maroon hover:underline"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.75} />
        Back to blog
      </Link>

      <header className="mt-6 border-b border-sand-deep pb-6">
        <div className="flex flex-wrap items-center gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-medium text-ink-soft">
              {tag}
            </span>
          ))}
        </div>
        <h1 className="font-display mt-4 text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-4xl">
          {post.title}
        </h1>
        <p className="mt-3 text-lg leading-relaxed text-ink-soft">{post.excerpt}</p>
        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
          <span>{post.author}</span>
          <span>{formatDate(post.date)}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-4 w-4" strokeWidth={1.75} />
            {readingMinutes(post.words)} min read
          </span>
        </p>
      </header>

      <div
        className="dp-article mt-8"
        dangerouslySetInnerHTML={{ __html: post.html }}
      />

      {post.faq && post.faq.length > 0 && (
        <section className="mt-12 border-t border-sand-deep pt-8" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-2xl font-semibold text-ink">
            Questions, answered
          </h2>
          <dl className="mt-6 space-y-6">
            {post.faq.map((f) => (
              <div key={f.q}>
                <dt className="font-semibold text-ink">{f.q}</dt>
                <dd className="mt-1 text-base leading-relaxed text-ink-soft">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {others.length > 0 && (
        <footer className="mt-12 border-t border-sand-deep pt-8">
          <h2 className="font-display text-xl font-semibold text-ink">More from the blog</h2>
          <ul className="mt-4 space-y-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/blog/${o.slug}`} className="font-medium text-maroon hover:underline">
                  {o.title}
                </Link>
                <span className="block text-sm text-ink-soft">{formatDate(o.date)}</span>
              </li>
            ))}
          </ul>
        </footer>
      )}
    </article>
  );
}
