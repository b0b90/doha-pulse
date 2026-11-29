import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { marked } from "marked";

export interface BlogPostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date, e.g. 2026-11-28
  updated?: string;
  author: string;
  tags: string[];
  coverAlt: string;
  faq?: { q: string; a: string }[];
}

export interface BlogPost extends BlogPostMeta {
  /** Rendered HTML (sanitised at build: content is ours, in the repo). */
  html: string;
  /** Plain-text word count, for reading-time display. */
  words: number;
}

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

export function getPostSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

export function getPostMeta(slug: string): BlogPostMeta | null {
  const file = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data } = matter(raw);
  return {
    slug,
    title: data.title as string,
    excerpt: data.excerpt as string,
    date: data.date as string,
    updated: data.updated as string | undefined,
    author: (data.author as string) ?? "Doha Pulse",
    tags: (data.tags as string[]) ?? [],
    coverAlt: (data.coverAlt as string) ?? "",
    faq: (data.faq as { q: string; a: string }[] | undefined) ?? undefined,
  };
}

export function getAllPostMeta(): BlogPostMeta[] {
  return getPostSlugs()
    .map((slug) => getPostMeta(slug))
    .filter((m): m is BlogPostMeta => m !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug: string): BlogPost | null {
  const meta = getPostMeta(slug);
  if (!meta) return null;
  const file = path.join(POSTS_DIR, `${slug}.md`);
  const raw = fs.readFileSync(file, "utf8");
  const { content } = matter(raw);
  const html = marked.parse(content, { async: false }) as string;
  const words = content.split(/\s+/).filter(Boolean).length;
  return { ...meta, html, words };
}

export function readingMinutes(words: number): number {
  return Math.max(1, Math.round(words / 200));
}
