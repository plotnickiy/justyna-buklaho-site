import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/lib/site";
import type { PostMeta } from "@/lib/blog";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/pl";

interface PostCardProps {
  post: PostMeta;
  lang: Locale;
  dict: Dictionary;
}

/** Blog preview card — compact on mobile so several posts fit on screen, roomy on desktop. */
export function PostCard({ post, lang, dict }: PostCardProps) {
  return (
    <article className="group relative flex flex-col rounded-2xl border border-gold/30 bg-cream-soft p-4 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_12px_32px_-12px_rgba(46,91,51,0.2)] focus-within:ring-2 focus-within:ring-pine/40 sm:rounded-3xl sm:p-6 md:p-7">
      <div className="flex items-start justify-between gap-2.5">
        <Image
          src="/images/botanical-kit/accent-sprig.webp"
          alt=""
          width={36}
          height={52}
          className="h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-10"
        />
        <span className="rounded-full bg-gold/20 px-2.5 py-0.5 text-xs font-semibold text-pine-deep">
          {post.category}
        </span>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em] text-pine/90 sm:mt-4 sm:gap-2">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
        <time dateTime={post.date}>{formatDate(lang, post.date)}</time>
        <span aria-hidden="true">·</span>
        <span>
          {post.readingTimeMin} {dict.blog.readingTime}
        </span>
      </div>

      <h3 className="mt-2 font-serif text-base font-medium leading-snug text-pine sm:mt-2.5 sm:text-xl">
        <Link
          href={`/${lang}/blog/${post.slug}`}
          className="decoration-gold/60 underline-offset-4 hover:underline focus:outline-none after:absolute after:inset-0 after:rounded-2xl sm:after:rounded-3xl"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-bark/90 sm:mt-3 sm:line-clamp-3 sm:text-sm">
        {post.excerpt}
      </p>
      <div className="mt-auto flex items-center gap-2 pt-3 text-xs font-bold uppercase tracking-[0.16em] text-pine transition-colors group-hover:text-pine-deep sm:pt-6">
        <span>{dict.blog.readMore}</span>
        <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
          →
        </span>
      </div>
    </article>
  );
}
