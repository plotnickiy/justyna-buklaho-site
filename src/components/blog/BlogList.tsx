"use client";

import { useMemo, useState } from "react";
import { PostCard } from "@/components/blog/PostCard";
import type { PostMeta } from "@/lib/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface BlogListProps {
  posts: PostMeta[];
  categories: string[];
  lang: Locale;
  dict: Dictionary;
}

export function BlogList({ posts, categories, lang, dict }: BlogListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visiblePosts = useMemo(() => {
    if (selectedCategory === "all") return posts;
    return posts.filter((p) => p.category === selectedCategory);
  }, [posts, selectedCategory]);

  return (
    <div className="mt-10 space-y-10">
      {categories.length > 0 && (
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
              selectedCategory === "all"
                ? "border-pine bg-pine text-cream"
                : "border-pine/30 bg-cream-soft text-pine hover:border-pine"
            }`}
          >
            {dict.blog.allCategories}
          </button>
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine ${
                  isActive
                    ? "border-pine bg-pine text-cream"
                    : "border-pine/30 bg-cream-soft text-pine hover:border-pine"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {visiblePosts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePosts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} dict={dict} />
          ))}
        </div>
      ) : (
        <p className="text-center text-sm text-bark">{dict.blog.backToBlog}</p>
      )}
    </div>
  );
}
