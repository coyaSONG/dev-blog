import Link from 'next/link'
import { format, parseISO } from 'date-fns'
import { ArrowRight } from 'lucide-react'
import type { Post } from '@/types/post'

interface RelatedPostsProps {
  posts: Post[]
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (posts.length === 0) {
    return null
  }

  return (
    <section
      aria-labelledby="related-posts-heading"
      className="not-prose mt-16 border-t border-border-subtle pt-10"
    >
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <p className="editorial-eyebrow mb-1.5">Continue Reading</p>
          <h2
            id="related-posts-heading"
            className="text-xl font-semibold tracking-[-0.02em] text-ink-primary"
          >
            이어서 읽기
          </h2>
        </div>
        <Link
          href="/posts"
          className="font-mono text-xs text-ink-muted transition-colors hover:text-accent"
        >
          전체 글 →
        </Link>
      </div>

      <div className="divide-y divide-border-subtle border-t border-border-subtle">
        {posts.map((post) => {
          const formattedDate = format(parseISO(post.date), 'yyyy.MM.dd')
          const formatLabel =
            post.format === 'deep-dive'
              ? '심층 분석'
              : post.format === 'brief'
                ? '브리핑'
                : null

          return (
            <Link
              key={encodeURIComponent(post.slug)}
              href={`/posts/${encodeURIComponent(post.slug)}`}
              className="group -mx-3 flex flex-col gap-2 rounded-md px-3 py-5 no-underline transition-colors duration-150 hover:bg-surface-subtle/50 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-ink-muted">
                  {post.category && (
                    <span className="uppercase tracking-[0.08em] text-accent">
                      {post.category}
                    </span>
                  )}
                  {post.category && formatLabel && (
                    <span aria-hidden="true">·</span>
                  )}
                  {formatLabel && <span>{formatLabel}</span>}
                  {(post.category || formatLabel) && post.readingTime > 0 && (
                    <span aria-hidden="true">·</span>
                  )}
                  {post.readingTime > 0 && (
                    <span className="tabular-nums">{post.readingTime}분 읽기</span>
                  )}
                </div>

                <h3 className="text-[1.05rem] font-semibold leading-[1.4] tracking-[-0.015em] text-ink-primary transition-colors group-hover:text-accent">
                  {post.title}
                </h3>

                {post.description && (
                  <p className="line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                    {post.description}
                  </p>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2 pt-1 font-mono text-xs text-ink-muted tabular-nums sm:pt-0">
                <time dateTime={post.date}>{formattedDate}</time>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </div>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
