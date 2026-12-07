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

/** Latest publications strip on the home page (#publikacje) with compact mobile cards and no extra heart ornament. */
export async function BlogTeaser({ lang, dict }: BlogTeaserProps) {
  const posts = getLatestPosts(lang, 3);
  if (posts.length === 0) return null;

  return (
    <section id="publikacje" className="relative z-10 bg-cream-deep/65 py-9 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
        <SectionHeading title={dict.blogTeaser.title} showOrnament={false} />
        <div className="mt-6 grid gap-3.5 md:mt-10 md:grid-cols-3 md:gap-6">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} lang={lang} dict={dict} />
          ))}
        </div>
        <div className="mt-7 text-center md:mt-10">
          <GhostLink href={`/${lang}/blog`} label={dict.blogTeaser.all} />
        </div>
      </div>
    </section>
  );
}
