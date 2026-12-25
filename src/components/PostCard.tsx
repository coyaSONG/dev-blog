import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Post } from '@/types/post'
import { ViewCount } from '@/components/ViewCount'

export type PostCardVariant = 'card' | 'featured' | 'row'

export interface PostCardProps {
  post: Post
  viewCount?: number
  index?: number
  headingLevel?: 'h2' | 'h3'
  variant?: PostCardVariant
  showTags?: boolean
  maxTags?: number
}

function formatEditorialDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

function getFormatLabel(format?: Post['format']): string | null {
  if (format === 'deep-dive') return '심층 분석'
  if (format === 'brief') return '브리핑'
  return null
}

export function PostCard({
  post,
  viewCount,
  headingLevel = 'h2',
  variant = 'card',
  showTags,
  maxTags,
}: PostCardProps) {
  const Heading = headingLevel
  const formattedDate = formatEditorialDate(post.date)
  const formatLabel = getFormatLabel(post.format)
  const isDeepDive = post.format === 'deep-dive'

  const shouldShowTags = showTags ?? variant !== 'row'
  const tagLimit = maxTags ?? (variant === 'featured' ? 3 : 2)
  const visibleTags = shouldShowTags ? (post.tags ?? []).slice(0, tagLimit) : []

  if (variant === 'row') {
    return (
      <article className="group border-b border-border-subtle transition-colors duration-150 hover:bg-surface-subtle/60">
        <Link
          href={`/posts/${encodeURIComponent(post.slug)}`}
          className="grid grid-cols-1 gap-y-1.5 gap-x-6 rounded-sm px-2 py-4 -mx-2 sm:grid-cols-[104px_minmax(0,1fr)_auto] sm:items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          {/* Date */}
          <time
            dateTime={post.date}
            className="font-mono text-xs text-ink-muted tabular-nums"
          >
            {formattedDate}
          </time>

          {/* Title & Excerpt */}
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <Heading className="text-[15px] sm:text-base font-semibold leading-[1.4] tracking-[-0.015em] text-ink-primary transition-colors duration-150 group-hover:text-accent">
                {post.title}
              </Heading>
            </div>
            {post.description && (
              <p className="mt-1 line-clamp-1 text-sm leading-relaxed text-ink-secondary">
                {post.description}
              </p>
            )}
            {visibleTags.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                {visibleTags.map((tag) => (
                  <span key={tag} className="editorial-tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Right Metadata */}
          <div className="flex shrink-0 items-center gap-3 pt-1 sm:pt-0 sm:justify-end">
            {formatLabel ? (
              <span
                className={
                  isDeepDive
                    ? 'font-mono text-[11px] font-medium text-accent'
                    : 'font-mono text-[11px] text-ink-muted'
                }
              >
                {formatLabel}
              </span>
            ) : (
              post.category && (
                <span className="font-mono text-[11px] text-ink-muted">
                  {post.category}
                </span>
              )
            )}
            <span className="font-mono text-xs text-ink-muted tabular-nums">
              {post.readingTime}분
            </span>
            <ViewCount
              slug={post.slug}
              increment={false}
              initialViews={viewCount}
            />
            <ArrowRight
              className="hidden h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent sm:inline-block"
              aria-hidden="true"
            />
          </div>
        </Link>
      </article>
    )
  }

  if (variant === 'featured') {
    return (
      <article className="group editorial-surface-interactive overflow-hidden">
        <Link
          href={`/posts/${encodeURIComponent(post.slug)}`}
          className="flex h-full flex-col justify-between p-6 sm:p-9 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
        >
          <div>
            {/* Editorial Metadata Strip */}
            <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-mono text-xs">
              {post.category && (
                <span className="uppercase tracking-[0.1em] text-ink-muted">
                  {post.category}
                </span>
              )}
              {formatLabel && (
                <>
                  <span className="text-border-strong" aria-hidden="true">
                    /
                  </span>
                  <span
                    className={
                      isDeepDive ? 'font-medium text-accent' : 'text-ink-muted'
                    }
                  >
                    {formatLabel}
                  </span>
                </>
              )}
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <time
                dateTime={post.date}
                className="text-ink-muted tabular-nums"
              >
                {formattedDate}
              </time>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="text-ink-muted tabular-nums">
                {post.readingTime}분 읽기
              </span>
              <ViewCount
                slug={post.slug}
                increment={false}
                initialViews={viewCount}
              />
            </div>

            {/* Display Title */}
            <Heading className="text-2xl sm:text-[1.9rem] font-bold leading-[1.28] tracking-[-0.025em] text-ink-primary transition-colors duration-150 group-hover:text-accent">
              {post.title}
            </Heading>

            {/* Lead Excerpt */}
            <p className="mt-3.5 max-w-2xl line-clamp-3 text-[15px] sm:text-base leading-[1.72] text-ink-secondary">
              {post.description}
            </p>
          </div>

          {/* Footer Row */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-border-subtle pt-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {visibleTags.map((tag) => (
                <span key={tag} className="editorial-tag">
                  {tag}
                </span>
              ))}
            </div>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary transition-colors group-hover:text-accent">
              <span>글 읽기</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </article>
    )
  }

  // Default: 'card'
  return (
    <article className="group editorial-surface-interactive flex h-full flex-col overflow-hidden">
      <Link
        href={`/posts/${encodeURIComponent(post.slug)}`}
        className="flex h-full flex-col p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
      >
        {/* Top Metadata */}
        <div className="mb-3 flex items-center justify-between gap-2 font-mono text-[11px]">
          <div className="flex items-center gap-2 min-w-0">
            {formatLabel ? (
              <span
                className={
                  isDeepDive
                    ? 'font-medium text-accent'
                    : 'text-ink-muted'
                }
              >
                {formatLabel}
              </span>
            ) : (
              post.category && (
                <span className="uppercase tracking-[0.08em] text-ink-muted truncate">
                  {post.category}
                </span>
              )
            )}
            {formatLabel && post.category && (
              <>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span className="text-ink-muted truncate">{post.category}</span>
              </>
            )}
          </div>
          <time
            dateTime={post.date}
            className="shrink-0 text-ink-muted tabular-nums"
          >
            {formattedDate}
          </time>
        </div>

        {/* Title */}
        <Heading className="text-lg font-semibold leading-[1.38] tracking-[-0.02em] text-ink-primary transition-colors duration-150 group-hover:text-accent line-clamp-2">
          {post.title}
        </Heading>

        {/* Description */}
        <p className="mt-2.5 mb-5 flex-grow line-clamp-2 text-sm leading-[1.68] text-ink-secondary">
          {post.description}
        </p>

        {/* Optional Tags (capped at 2) */}
        {visibleTags.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-1.5">
            {visibleTags.map((tag) => (
              <span key={tag} className="editorial-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer Rule */}
        <div className="mt-auto flex items-center justify-between border-t border-border-subtle pt-3.5 text-xs text-ink-muted">
          <div className="flex items-center gap-3 font-mono tabular-nums">
            <span>{post.readingTime}분 읽기</span>
            <ViewCount
              slug={post.slug}
              increment={false}
              initialViews={viewCount}
            />
          </div>
          <ArrowRight
            className="h-3.5 w-3.5 text-ink-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
            aria-hidden="true"
          />
        </div>
      </Link>
    </article>
  )
}
