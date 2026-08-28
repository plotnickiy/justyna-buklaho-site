import { PostCard } from "@/components/blog/PostCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GhostLink } from "@/components/ui/CTAButton";
import { getLatestPosts } from "@/lib/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface BlogTeaserProps {
  lang: Locale;
  dict: Dictionary;
}

/** Quiet "latest publications" strip on the home page — keeps the mockup composition. */
export async function BlogTeaser({ lang, dict }: BlogTeaserProps) {
  const posts = getLatestPosts(lang, 3);
  if (posts.length === 0) return null;

  return (
    <section id="publikacje" className="relative">
      <div className="mx-auto max-w-6xl px-6 pb-4 lg:px-12">
        <SectionHeading title={dict.blogTeaser.title} />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} dict={dict} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <GhostLink href={`/${lang}/blog`} label={dict.blogTeaser.all} />
        </div>
      </div>
    </section>
  );
}
