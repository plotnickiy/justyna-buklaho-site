import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import type { Locale } from "@/i18n/config";

/**
 * Data model shared by every blog source (local files today, a headless CMS
 * such as Sanity in the future). The UI only ever talks to this interface.
 */
export interface PostMeta {
  slug: string;
  lang: Locale;
  title: string;
  /** ISO date, yyyy-mm-dd */
  date: string;
  excerpt: string;
}

export interface Post extends PostMeta {
  contentHtml: string;
}

/**
 * Local MDX/markdown repository — the default implementation of the blog
 * data source. To move to a CMS later, re-implement the three exported
 * functions against the CMS API; no UI component needs to change.
 */
const contentDir = path.join(process.cwd(), "content", "blog");

function parsePostFile(lang: Locale, fileName: string): PostMeta | null {
  const filePath = path.join(contentDir, lang, fileName);
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  if (!data.title || !data.date) return null;
  return {
    slug: fileName.replace(/\.mdx?$/, ""),
    lang,
    title: String(data.title),
    date: String(data.date),
    excerpt: String(data.excerpt ?? ""),
  };
}

function withHtml(post: PostMeta): Post {
  const filePath = path.join(contentDir, post.lang, `${post.slug}.mdx`);
  const raw = fs.readFileSync(filePath, "utf8");
  const { content } = matter(raw);
  return { ...post, contentHtml: marked.parse(content, { async: false }) };
}

export function getAllPosts(lang: Locale): PostMeta[] {
  const dir = path.join(contentDir, lang);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => /\.mdx?$/.test(f))
    .map((f) => parsePostFile(lang, f))
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getLatestPosts(lang: Locale, count: number): PostMeta[] {
  return getAllPosts(lang).slice(0, count);
}

export function getPost(lang: Locale, slug: string): Post | null {
  const post = parsePostFile(lang, `${slug}.mdx`);
  return post ? withHtml(post) : null;
}

export function getPostSlugs(lang: Locale): string[] {
  return getAllPosts(lang).map((p) => p.slug);
}
