import Link from "next/link";
import { ArticleCover } from "@/components/article-cover";
import type { PostSummary } from "@/lib/posts";

export function PostCard({ post }: { post: PostSummary }) {
  return (
    <article className="card post-card group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
      <Link aria-label={`Read ${post.title}`} className="focus-ring block overflow-hidden" href={`/blog/${post.slug}`}>
        <ArticleCover category={post.category} slug={post.slug} title={post.title} />
      </Link>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="category-pill" data-category={post.category}>{post.category}</span>
          <span className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-[var(--muted)]">{post.readingTime} min</span>
        </div>
        <h3 className="font-geometric text-xl font-bold leading-snug tracking-tight">
          <Link className="focus-ring rounded transition-colors group-hover:text-[var(--accent)]" href={`/blog/${post.slug}`}>
            {post.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-[var(--muted)]">{post.description}</p>
        <time className="mt-6 border-t border-[var(--line)] pt-4 text-xs font-medium text-[var(--muted)]" dateTime={post.date}>
          {new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en", {
            year: "numeric",
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          })}
        </time>
      </div>
    </article>
  );
}
