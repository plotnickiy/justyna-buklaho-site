import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTAButton } from "@/components/ui/CTAButton";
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
    <article className="mx-auto max-w-2xl px-6 py-14 md:py-18">
      <Link
        href={`/${lang}/blog`}
        className="inline-flex items-center gap-2 rounded px-1.5 py-1 text-xs font-bold uppercase tracking-[0.18em] text-pine/85 transition-colors hover:text-pine focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
      >
        ← {dict.blog.backToBlog}
      </Link>

      <div className="mt-8 flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-pine/90">
        <span className="rounded-full bg-gold/20 px-3 py-1 text-pine-deep">
          {post.category}
        </span>
        <span aria-hidden="true">·</span>
        <time dateTime={post.date}>{formatDate(lang, post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>
          {post.readingTimeMin} {dict.blog.readingTime}
        </span>
      </div>

      <h1 className="mt-3 font-serif text-3xl font-medium leading-tight text-pine md:text-4xl">
        {post.title}
      </h1>

      <div
        className="article-body mt-8"
        dangerouslySetInnerHTML={{ __html: post.contentHtml }}
      />

      <div className="mt-12 flex flex-col items-center gap-6 border-t border-gold/25 pt-10 text-center">
        <Image
          src="/images/botanical-kit/divider-heart.webp"
          alt=""
          width={1129}
          height={118}
          className="h-7 w-auto max-w-md object-contain opacity-90"
        />
        <CTAButton href={`/${lang}/rezerwacja`} label={dict.hero.cta} />
      </div>
    </article>
  );
}
