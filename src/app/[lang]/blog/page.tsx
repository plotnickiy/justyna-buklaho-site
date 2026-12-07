import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogList } from "@/components/blog/BlogList";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n";
import { getAllPosts, getPostCategories } from "@/lib/blog";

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
  const categories = getPostCategories(lang);

  return (
    <div className="mx-auto max-w-6xl px-6 py-14 md:py-18 lg:px-12">
      <div className="text-center">
        <h1 className="font-serif text-2xl uppercase tracking-[0.26em] text-pine md:text-3xl">
          {dict.blog.title}
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-bark">
          {dict.blog.subtitle}
        </p>
      </div>

      <BlogList posts={posts} categories={categories} lang={lang} dict={dict} />
    </div>
  );
}
