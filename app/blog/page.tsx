import type { Metadata } from "next";
import Link from "next/link";
import { getAllPostMeta } from "@/lib/blog";
import { SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog — E-Cars, E-Bikes & Self-Driving in Doha",
  description:
    "Doha Pulse blog: EV charging guides, Qatar's e-scooter law, the Karwa robotaxi trial, e-cars and everything electric on Doha's roads.",
  alternates: {
    canonical: `${SITE_URL}/blog`,
    languages: { en: `${SITE_URL}/blog`, ar: `${SITE_URL}/blog?lang=ar` },
  },
  openGraph: {
    title: `Blog — E-Cars, E-Bikes & Self-Driving in Doha | ${SITE_NAME}`,
    description:
      "Guides and news for EV drivers in Doha: charging, e-scooters, robotaxis.",
    url: `${SITE_URL}/blog`,
    type: "website",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getAllPostMeta();
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        Blog
      </h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-soft">
        E-cars, e-bikes, e-copters and self-driving — everything electric on
        Doha&apos;s roads, written from verified facts, not press-release
        adjectives.
      </p>

      <div className="mt-10 space-y-10">
        {posts.map((post) => (
          <article key={post.slug} className="border-t-2 border-gold pt-6">
            <div className="flex flex-wrap items-center gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-sand px-2.5 py-0.5 text-xs font-medium text-ink-soft">
                  {tag}
                </span>
              ))}
              <span className="text-xs text-ink-soft">
                {formatDate(post.date)} · {post.author}
              </span>
            </div>
            <h2 className="font-display mt-3 max-w-3xl text-2xl font-semibold leading-snug text-ink">
              <Link href={`/blog/${post.slug}`} className="hover:text-maroon">
                {post.title}
              </Link>
            </h2>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-ink-soft">
              {post.excerpt}
            </p>
            <Link
              href={`/blog/${post.slug}`}
              className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-maroon hover:underline"
            >
              Read the article
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
