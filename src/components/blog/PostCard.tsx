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
    <article className="group flex flex-col rounded-3xl border border-gold/30 bg-cream-soft p-7 transition-shadow duration-300 hover:shadow-[0_10px_30px_-12px_rgba(46,91,51,0.25)]">
      <Image
        src="/redesign/icons/icon-branch-flower.svg"
        alt=""
        width={30}
        height={40}
        className="h-10 w-auto"
      />
      <time
        dateTime={post.date}
        className="mt-5 block text-[11px] font-bold uppercase tracking-[0.22em] text-gold-deep"
      >
        {formatDate(lang, post.date)}
      </time>
      <h3 className="mt-2 font-serif text-[21px] leading-snug text-pine">
        <Link
          href={`/${lang}/blog/${post.slug}`}
          className="underline-offset-4 decoration-gold/60 hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-3 line-clamp-3 text-[13.5px] leading-relaxed">{post.excerpt}</p>
      <span className="mt-auto pt-5 text-[11.5px] font-bold uppercase tracking-[0.18em] text-pine group-hover:text-pine-deep">
        {dict.blog.readMore} →
      </span>
    </article>
  );
}
