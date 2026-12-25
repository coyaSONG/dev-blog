import { allPosts } from '@/lib/posts'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { Post } from '@/types/post'
import { getRecentPosts } from '@/utils/posts'
import { siteConfig } from '@/config/site'

export interface FeaturedSnippetProps {
  post?: Post
  eyebrow?: string
  showColophonLinks?: boolean
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export default function FeaturedSnippet({
  post,
  eyebrow = 'Editor’s Pick',
  showColophonLinks = true,
}: FeaturedSnippetProps) {
  const fallbackDeepDive = getRecentPosts(
    (allPosts as Post[]).filter((item) => item.format === 'deep-dive'),
    1
  )[0]
  const featured = post ?? fallbackDeepDive ?? getRecentPosts(allPosts as Post[], 1)[0]

  if (!featured) return null

  const channels = [
    {
      label: 'RSS 피드 구독',
      meta: '/feed.xml',
      href: '/feed.xml',
      external: true,
    },
    {
      label: 'GitHub 저장소',
      meta: '@coyaSONG',
      href: siteConfig.links.github,
      external: true,
    },
    {
      label: '소개 및 엔지니어링 노트',
      meta: '/about',
      href: '/about',
      external: false,
    },
  ] as const

  return (
    <section
      aria-label="추천 아티클 및 구독 채널"
      className={showColophonLinks ? 'grid gap-6 lg:grid-cols-12' : ''}
    >
      {/* Curated Spotlight */}
      <div
        className={`editorial-surface flex flex-col justify-between p-6 sm:p-8 ${
          showColophonLinks ? 'lg:col-span-8' : ''
        }`}
      >
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="uppercase tracking-[0.14em] text-accent">
              {eyebrow}
            </span>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <time
              dateTime={featured.date}
              className="text-ink-muted tabular-nums"
            >
              {formatDate(featured.date)}
            </time>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <span className="text-ink-muted tabular-nums">
              {featured.readingTime}분 읽기
            </span>
          </div>

          <h2 className="text-2xl sm:text-[1.75rem] font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary">
            <Link
              href={`/posts/${encodeURIComponent(featured.slug)}`}
              className="transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              {featured.title}
            </Link>
          </h2>

          <p className="mt-3 line-clamp-3 text-[15px] leading-[1.72] text-ink-secondary">
            {featured.description}
          </p>

          {featured.tags && featured.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5">
              {featured.tags.slice(0, 3).map((tag) => (
                <span key={tag} className="editorial-tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border-subtle pt-5">
          <Link
            href={`/posts/${encodeURIComponent(featured.slug)}`}
            className="inline-flex h-9 items-center gap-2 rounded-md bg-ink-primary px-4 text-sm font-medium text-ink-inverted transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
          >
            <span>글 읽기</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/posts"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-border-strong bg-transparent px-4 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-elevated"
          >
            <span>전체 아카이브</span>
          </Link>
        </div>
      </div>

      {/* Quiet Editorial Channels Panel */}
      {showColophonLinks && (
        <aside className="editorial-surface flex flex-col justify-between p-6 lg:col-span-4">
          <div>
            <p className="editorial-eyebrow mb-1.5">Colophon</p>
            <h3 className="text-base font-semibold tracking-[-0.015em] text-ink-primary">
              구독 및 코드 채널
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
              새 글과 오픈소스 작업 기록을 RSS와 GitHub에서 바로 받아볼 수 있습니다.
            </p>
          </div>

          <ul className="mt-6 divide-y divide-border-subtle border-t border-border-subtle">
            {channels.map((channel) =>
              channel.external ? (
                <li key={channel.href}>
                  <a
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-accent"
                  >
                    <div>
                      <p className="font-medium text-ink-primary transition-colors group-hover:text-accent">
                        {channel.label}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">
                        {channel.meta}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ) : (
                <li key={channel.href}>
                  <Link
                    href={channel.href}
                    className="group flex items-center justify-between gap-3 py-3 text-sm transition-colors hover:text-accent"
                  >
                    <div>
                      <p className="font-medium text-ink-primary transition-colors group-hover:text-accent">
                        {channel.label}
                      </p>
                      <p className="font-mono text-xs text-ink-muted">
                        {channel.meta}
                      </p>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              )
            )}
          </ul>
        </aside>
      )}
    </section>
  )
}
