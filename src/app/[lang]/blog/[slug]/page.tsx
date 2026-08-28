import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getPost, getPostSlugs } from "@/lib/blog";
import { formatDate } from "@/lib/site";

export function generateStaticParams() {
  return locales.flatMap((lang) =>
    getPostSlugs(lang).map((slug) => ({ lang, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const post = getPost(lang, slug);
  if (!post) return {};
  return {
    title: `${post.title} — Justyna Bukłaho`,
    description: post.excerpt,
    alternates: { canonical: `/${lang}/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      locale: lang === "pl" ? "pl_PL" : "en_US",
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const post = getPost(lang, slug);
  if (!post) notFound();
  const dict = getDictionary(lang);

  return (
    <article className="mx-auto max-w-[680px] px-6 py-14 md:py-18">
      <Link
        href={`/${lang}/blog`}
        className="inline-flex items-center gap-2 text-[11.5px] font-bold uppercase tracking-[0.18em] text-pine/80 transition-colors hover:text-pine"
      >
        ← {dict.blog.backToBlog}
      </Link>

      <time
        dateTime={post.date}
        className="mt-8 block text-[11px] font-bold uppercase tracking-[0.24em] text-gold-deep"
      >
        {formatDate(lang, post.date)}
      </time>
      <h1 className="mt-3 font-serif text-[30px] font-medium leading-[1.25] text-pine md:text-[36px]">
        {post.title}
      </h1>
      <div aria-hidden="true" className="mt-6 flex items-center gap-3">
        <span className="h-px w-14 bg-gold/70" />
        <Image src="/redesign/icons/icon-heart.svg" alt="" width={15} height={14} />
        <span className="h-px w-14 bg-gold/70" />
      </div>

      <div
        className="article-body mt-8"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />
    </article>
  );
}
