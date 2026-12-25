import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { allPosts } from '@/lib/posts'
import type { Post } from '@/types/post'
import FeaturedSnippet from '@/components/FeaturedSnippet'
import CategorySection from '@/components/CategorySection'
import { PostCard } from '@/components/PostCard'
import { sortPostsByDate } from '@/utils/posts'
import { getViewCounts } from '@/lib/views'
import { siteConfig } from '@/config/site'

function formatLedgerDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export default async function Home() {
  const sortedPosts = sortPostsByDate(allPosts as Post[])
  const deepDives = sortedPosts.filter((post) => post.format === 'deep-dive')

  // Lead essay: latest deep-dive (falls back to newest post), excluded from recent stream to avoid duplication
  const leadPost = deepDives[0] ?? sortedPosts[0]
  const recentStream = sortedPosts
    .filter((post) => post._id !== leadPost?._id)
    .slice(0, 7)

  const featuredRecentCards = recentStream.slice(0, 3)
  const additionalRecentRows = recentStream.slice(3, 7)

  // Fetch view counts for all rendered recent posts in parallel
  const viewCounts = await getViewCounts(recentStream.map((post) => post.slug))

  const latestDate = sortedPosts[0]?.date
    ? formatLedgerDate(sortedPosts[0].date)
    : null

  return (
    <div className="editorial-container pt-12 sm:pt-16 pb-6 space-y-16 sm:space-y-24">
      {/* Editorial Masthead */}
      <section
        aria-labelledby="masthead-heading"
        className="border-b border-border-subtle pb-12 sm:pb-16"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-border-subtle pb-3.5">
          <p className="editorial-eyebrow">
            AI Tooling &amp; Open Source Engineering
          </p>
          <div className="flex items-center gap-3 font-mono text-[11px] text-ink-muted tabular-nums">
            <span>ARCHIVE {sortedPosts.length}편</span>
            <span className="text-border-strong" aria-hidden="true">
              ·
            </span>
            <span>심층 분석 {deepDives.length}편</span>
            {latestDate && (
              <>
                <span className="hidden sm:inline text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span className="hidden sm:inline">UPDATED {latestDate}</span>
              </>
            )}
          </div>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1
              id="masthead-heading"
              className="text-3xl/[1.24] sm:text-4xl/[1.22] lg:text-[2.75rem]/[1.2] font-bold tracking-[-0.03em] text-ink-primary"
            >
              검증 가능한 AI 에이전트와
              <br className="hidden sm:block" />
              {' '}개발자 도구를 만듭니다.
            </h1>

            <p className="mt-5 max-w-2xl text-base/[1.72] sm:text-[17px]/[1.72] text-ink-secondary">
              여러 오픈소스 생태계에 재현 가능한 수정과 테스트를 기여하며,
              AI 모델·인프라·프론트엔드 엔지니어링의 기술적 핵심과 1차 출처를 기록합니다.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex h-10 items-center gap-2 rounded-md bg-ink-primary px-5 text-sm font-medium text-ink-inverted transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                <span>포트폴리오 보기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/posts"
                className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-transparent px-5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                <span>블로그 글 보기</span>
              </Link>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-md px-3 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Quiet Editorial Focus Ledger */}
          <dl className="grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:grid-cols-3 lg:col-span-4 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
            <div>
              <dt className="editorial-eyebrow">Focus</dt>
              <dd className="mt-1 text-sm font-medium text-ink-primary">
                AI Agents · Developer Tooling · Open Source
              </dd>
            </div>
            <div className="border-t border-border-subtle pt-3.5 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-3.5">
              <dt className="editorial-eyebrow">Editorial Standard</dt>
              <dd className="mt-1 text-sm text-ink-secondary">
                공식 1차 출처와 직접 검증 여부를 구분해 기록합니다.
              </dd>
            </div>
            <div className="border-t border-border-subtle pt-3.5 sm:border-t-0 sm:pt-0 lg:border-t lg:pt-3.5">
              <dt className="editorial-eyebrow">Intelligence Brief</dt>
              <dd className="mt-1">
                <Link
                  href="/ai-news"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <span>AI 주요 발표 타임라인</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </Link>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Lead Story / Featured Essay + Colophon */}
      {leadPost && (
        <FeaturedSnippet
          post={leadPost}
          eyebrow="Featured Essay"
          showColophonLinks
        />
      )}

      {/* Recent Writing Stream */}
      {recentStream.length > 0 && (
        <section aria-labelledby="recent-writing-heading">
          <div className="mb-7 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-eyebrow mb-1.5">Recent Writing</p>
              <h2
                id="recent-writing-heading"
                className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
              >
                최근 기록
              </h2>
            </div>
            <Link
              href="/posts"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              <span>전체 {sortedPosts.length}편 보기</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featuredRecentCards.map((post, index) => (
              <PostCard
                key={post._id}
                post={post}
                viewCount={viewCounts.get(post.slug)}
                index={index}
                headingLevel="h3"
                variant="card"
              />
            ))}
          </div>

          {additionalRecentRows.length > 0 && (
            <div className="mt-8 border-t border-border-subtle">
              {additionalRecentRows.map((post, index) => (
                <PostCard
                  key={post._id}
                  post={post}
                  viewCount={viewCounts.get(post.slug)}
                  index={index + featuredRecentCards.length}
                  headingLevel="h3"
                  variant="row"
                  showTags={false}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* Curated Topic Index */}
      <CategorySection
        eyebrow="Topic Index"
        heading="주제별 아카이브"
        description="AI 모델·인프라 발표부터 프론트엔드, 보안, 오픈소스 기여 기록까지 주제별로 탐색합니다."
      />
    </div>
  )
}
