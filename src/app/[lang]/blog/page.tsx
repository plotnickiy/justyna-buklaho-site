import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/blog/PostCard";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getAllPosts } from "@/lib/blog";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const dict = getDictionary(lang);
  return {
    title: `${dict.blog.title} — Justyna Bukłaho`,
    description: dict.blog.subtitle,
    alternates: { canonical: `/${lang}/blog` },
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const posts = getAllPosts(lang);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-18 lg:px-12">
      <div className="text-center">
        <h1 className="font-serif text-[26px] uppercase tracking-[0.28em] text-pine md:text-[30px]">
          {dict.blog.title}
        </h1>
        <div aria-hidden="true" className="mt-4 flex items-center justify-center gap-3">
          <span className="h-px w-16 bg-gold/70" />
          <Image src="/redesign/icons/icon-heart.svg" alt="" width={15} height={14} />
          <span className="h-px w-16 bg-gold/70" />
        </div>
        <p className="mx-auto mt-5 max-w-[480px] text-[14px] leading-relaxed text-bark/85">
          {dict.blog.subtitle}
        </p>
      </div>

      {posts.length > 0 ? (
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} dict={dict} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-[14px] text-bark/80">{dict.blog.backToBlog}</p>
      )}
    </div>
  );
}
