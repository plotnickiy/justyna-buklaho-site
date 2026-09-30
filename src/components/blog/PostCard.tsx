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

/** Blog preview card in the site's visual system (decor icon, serif title, gold date). */
export function PostCard({ post, lang, dict }: PostCardProps) {
  return (
    <article className="group relative flex flex-col rounded-3xl border border-gold/30 bg-cream-soft p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_12px_32px_-12px_rgba(46,91,51,0.2)] focus-within:ring-2 focus-within:ring-pine/40">
      <Image
        src="/redesign/icons/icon-branch-flower.svg"
        alt=""
        width={30}
        height={40}
        className="h-10 w-auto transition-transform duration-300 group-hover:scale-105"
      />
      <div className="mt-5 flex items-center gap-2">
        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-gold" />
        <time
          dateTime={post.date}
          className="block text-[11.5px] font-semibold uppercase tracking-[0.2em] text-pine/90"
        >
          {formatDate(lang, post.date)}
        </time>
      </div>
      <h3 className="mt-2.5 font-serif text-[21px] leading-snug text-pine">
        <Link
          href={`/${lang}/blog/${post.slug}`}
          className="decoration-gold/60 underline-offset-4 hover:underline focus:outline-none after:absolute after:inset-0 after:rounded-3xl"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed text-bark/90">{post.excerpt}</p>
      <div className="mt-auto flex items-center gap-2 pt-6 text-[12px] font-bold uppercase tracking-[0.18em] text-pine transition-colors group-hover:text-pine-deep">
        <span>{dict.blog.readMore}</span>
        <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
          →
        </span>
      </div>
    </article>
  );
}
