import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { allPosts } from '@/lib/posts'
import type { Post, PostFormat } from '@/types/post'

export const metadata = {
  title: 'AI 주요 발표 타임라인',
  description: '2024년 1월부터 월별로 정리한 주요 AI 모델, 연구, 제품, 정책 발표입니다.',
}

interface AiNewsPageProps {
  searchParams?: Promise<{
    format?: string
  }>
}

const monthFormatter = new Intl.DateTimeFormat('ko-KR', {
  year: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

function formatShortDay(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  return `${m}.${d}`
}

function formatFullDate(dateStr: string): string {
  const date = new Date(dateStr)
  if (Number.isNaN(date.getTime())) return dateStr
  const y = date.getUTCFullYear()
  const m = String(date.getUTCMonth() + 1).padStart(2, '0')
  const d = String(date.getUTCDate()).padStart(2, '0')
  return `${y}.${m}.${d}`
}

export default async function AiNewsPage({ searchParams }: AiNewsPageProps) {
  const params = searchParams ? await searchParams : {}
  const selectedFormat: PostFormat | undefined =
    params.format === 'deep-dive' || params.format === 'brief'
      ? params.format
      : undefined

  const allAiPosts = (allPosts as Post[])
    .filter((post) => post.category === 'AI')
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())

  const deepDives = allAiPosts.filter((post) => post.format === 'deep-dive')
  const briefs = allAiPosts.filter((post) => post.format !== 'deep-dive')

  const visiblePosts = selectedFormat
    ? selectedFormat === 'deep-dive'
      ? deepDives
      : briefs
    : allAiPosts

  const allMonthsCount = new Set(allAiPosts.map((post) => post.date.slice(0, 7))).size

  const postsByMonth = visiblePosts.reduce<Map<string, Post[]>>((months, post) => {
    const key = post.date.slice(0, 7)
    const entries = months.get(key) ?? []
    entries.push(post)
    months.set(key, entries)
    return months
  }, new Map())

  const monthEntries = Array.from(postsByMonth.entries())

  // Track first month anchor per year for fast year quick-jump
  const yearFirstMonth = new Map<string, string>()
  for (const [month] of monthEntries) {
    const year = month.slice(0, 4)
    if (!yearFirstMonth.has(year)) {
      yearFirstMonth.set(year, month)
    }
  }
  const years = Array.from(yearFirstMonth.keys())

  const oldestMonth = allAiPosts[allAiPosts.length - 1]?.date.slice(0, 7).replace('-', '.')
  const newestMonth = allAiPosts[0]?.date.slice(0, 7).replace('-', '.')

  return (
    <div className="editorial-container pt-12 sm:pt-16 pb-6">
      {/* Intelligence Briefing Header */}
      <header className="mb-10">
        <p className="editorial-eyebrow mb-2.5">AI Intelligence Timeline</p>
        <h1 className="text-3xl/[1.24] sm:text-4xl/[1.22] lg:text-[2.65rem]/[1.22] font-bold tracking-[-0.03em] text-ink-primary">
          AI 주요 발표 타임라인
        </h1>
        <p className="mt-4 max-w-3xl text-base/[1.72] sm:text-[17px]/[1.72] text-ink-secondary">
          모델·연구·개발 도구·인프라·정책 가운데 개발자가 다시 확인할 만한 발표를
          공식 발표일 기준으로 정리했습니다. 각 글에서 기술적 핵심과 한계, 1차 출처를 함께 확인할 수 있습니다.
        </p>
        <p className="mt-3.5 max-w-3xl border-l-2 border-border-strong pl-3.5 text-sm leading-relaxed text-ink-muted">
          날짜는 각 기관의 공식 발표일을 기준으로 합니다. AI는 자료 구조화와 초안 작성에 사용했으며,
          공식 1차 출처와 직접 검증 여부를 글마다 구분했습니다.
        </p>

        {/* Hairline Briefing Ledger */}
        <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border-subtle py-4 sm:grid-cols-4">
          <div>
            <dt className="editorial-eyebrow">Total Dispatches</dt>
            <dd className="mt-1 font-mono text-lg sm:text-xl font-semibold text-ink-primary tabular-nums">
              {allAiPosts.length}건
            </dd>
          </div>
          <div>
            <dt className="editorial-eyebrow">Coverage</dt>
            <dd className="mt-1 font-mono text-lg sm:text-xl font-semibold text-ink-primary tabular-nums">
              {allMonthsCount}개월
              {oldestMonth && newestMonth && (
                <span className="ml-2 hidden xl:inline text-xs font-normal text-ink-muted">
                  {oldestMonth}–{newestMonth}
                </span>
              )}
            </dd>
          </div>
          <div>
            <dt className="editorial-eyebrow">Deep Dives</dt>
            <dd className="mt-1 font-mono text-lg sm:text-xl font-semibold text-accent tabular-nums">
              {deepDives.length}편
            </dd>
          </div>
          <div>
            <dt className="editorial-eyebrow">Briefings</dt>
            <dd className="mt-1 font-mono text-lg sm:text-xl font-semibold text-ink-primary tabular-nums">
              {briefs.length}건
            </dd>
          </div>
        </dl>
      </header>

      {/* Format Filter + Year Quick-Jump Bar */}
      <nav
        aria-label="타임라인 필터 및 연도 이동"
        className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-border-subtle pb-4"
      >
        <div className="flex flex-wrap items-center gap-1.5">
          <Link
            href="/ai-news"
            aria-current={!selectedFormat ? 'page' : undefined}
            className={!selectedFormat ? 'editorial-tab-active' : 'editorial-tab'}
          >
            <span>전체</span>
            <span className="font-mono text-xs opacity-75 tabular-nums">
              {allAiPosts.length}
            </span>
          </Link>
          <Link
            href="/ai-news?format=deep-dive"
            aria-current={selectedFormat === 'deep-dive' ? 'page' : undefined}
            className={
              selectedFormat === 'deep-dive' ? 'editorial-tab-active' : 'editorial-tab'
            }
          >
            <span>심층 분석</span>
            <span className="font-mono text-xs opacity-75 tabular-nums">
              {deepDives.length}
            </span>
          </Link>
          <Link
            href="/ai-news?format=brief"
            aria-current={selectedFormat === 'brief' ? 'page' : undefined}
            className={
              selectedFormat === 'brief' ? 'editorial-tab-active' : 'editorial-tab'
            }
          >
            <span>브리핑</span>
            <span className="font-mono text-xs opacity-75 tabular-nums">
              {briefs.length}
            </span>
          </Link>
        </div>

        {years.length > 1 && (
          <div className="flex items-center gap-1.5 font-mono text-xs">
            <span className="mr-1 text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              Jump
            </span>
            {years.map((year) => (
              <a
                key={year}
                href={`#month-${yearFirstMonth.get(year)}`}
                className="rounded-sm border border-border-subtle bg-surface-elevated px-2.5 py-1 text-ink-secondary tabular-nums transition-colors hover:border-border-strong hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                {year}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Compact Editor's Picks (Deep-Dive Spotlight — only in All view so timeline stays close to fold) */}
      {!selectedFormat && deepDives.length > 0 && (
        <section className="mb-14" aria-labelledby="deep-dives-heading">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="editorial-eyebrow mb-1 text-accent">Editor&apos;s Picks</p>
              <h2
                id="deep-dives-heading"
                className="text-xl/[1.32] sm:text-2xl/[1.3] font-bold tracking-[-0.025em] text-ink-primary"
              >
                먼저 읽을 심층 분석
              </h2>
            </div>
            <Link
              href="/ai-news?format=deep-dive"
              className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
            >
              <span>심층 분석 {deepDives.length}편 모두 보기</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {deepDives.slice(0, 4).map((post) => (
              <Link
                key={encodeURIComponent(post.slug)}
                href={`/posts/${encodeURIComponent(post.slug)}`}
                className="group editorial-surface-interactive flex flex-col justify-between border-l-2 border-l-accent p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="font-medium text-accent">
                      심층 분석 · {post.readingTime}분
                    </span>
                    <time
                      dateTime={post.date}
                      className="text-ink-muted tabular-nums"
                    >
                      {formatFullDate(post.date)}
                    </time>
                  </div>
                  <h3 className="mt-2 text-base/[1.4] sm:text-[17px]/[1.4] font-semibold tracking-[-0.015em] text-ink-primary transition-colors group-hover:text-accent">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-secondary">
                    {post.description}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Chronological Issue Timeline */}
      <div className="space-y-14">
        {monthEntries.map(([month, monthPosts]) => {
          const monthDeepDives = monthPosts.filter(
            (post) => post.format === 'deep-dive'
          ).length

          return (
            <section
              key={month}
              id={`month-${month}`}
              aria-labelledby={`heading-month-${month}`}
              className="scroll-mt-24 grid grid-cols-1 gap-4 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10"
            >
              {/* Left Sticky Issue Marker */}
              <div className="flex items-baseline justify-between border-b border-border-strong pb-2.5 lg:sticky lg:top-24 lg:self-start lg:flex-col lg:border-b-0 lg:border-t lg:border-border-strong lg:pt-3.5 lg:pb-0">
                <div>
                  <p className="hidden lg:block font-mono text-[11px] text-ink-muted tabular-nums mb-1">
                    ISSUE {month.replace('-', '.')}
                  </p>
                  <h2
                    id={`heading-month-${month}`}
                    className="text-lg/[1.35] sm:text-xl/[1.35] font-bold tracking-[-0.02em] text-ink-primary"
                  >
                    {monthFormatter.format(new Date(`${month}-01T00:00:00Z`))}
                  </h2>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-ink-muted tabular-nums lg:mt-2">
                  <span>{monthPosts.length}건</span>
                  {monthDeepDives > 0 && (
                    <>
                      <span className="text-border-strong" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-accent">심층 {monthDeepDives}</span>
                    </>
                  )}
                </div>
              </div>

              {/* Right Chronological Dispatches */}
              <ol className="divide-y divide-border-subtle border-b border-border-subtle lg:border-t">
                {monthPosts.map((post) => {
                  const isDeepDive = post.format === 'deep-dive'
                  return (
                    <li key={post._id}>
                      <Link
                        href={`/posts/${encodeURIComponent(post.slug)}`}
                        className={`group grid grid-cols-1 gap-y-1.5 gap-x-5 py-4 px-3 -mx-3 rounded-sm transition-colors duration-150 sm:grid-cols-[64px_minmax(0,1fr)_auto] sm:items-baseline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                          isDeepDive
                            ? 'bg-surface-subtle/65 hover:bg-surface-subtle border-l-2 border-accent pl-3.5 sm:pl-3.5'
                            : 'hover:bg-surface-subtle/50'
                        }`}
                      >
                        {/* Release Date */}
                        <time
                          dateTime={post.date}
                          className={`font-mono text-xs tabular-nums ${
                            isDeepDive
                              ? 'font-medium text-accent'
                              : 'text-ink-muted'
                          }`}
                        >
                          {formatShortDay(post.date)}
                        </time>

                        {/* Headline & Briefing Summary */}
                        <div className="min-w-0">
                          <h3
                            className={`text-[15px]/[1.42] sm:text-base/[1.42] tracking-[-0.015em] text-ink-primary transition-colors duration-150 group-hover:text-accent ${
                              isDeepDive ? 'font-semibold' : 'font-medium'
                            }`}
                          >
                            {post.title}
                          </h3>
                          <p
                            className={`mt-1 text-sm leading-relaxed text-ink-secondary ${
                              isDeepDive ? 'line-clamp-2' : 'line-clamp-2 sm:line-clamp-1'
                            }`}
                          >
                            {post.description}
                          </p>
                        </div>

                        {/* Format Signal & Reading Time */}
                        <div className="flex shrink-0 items-center gap-3 pt-1 sm:pt-0 sm:justify-end">
                          <span
                            className={
                              isDeepDive
                                ? 'editorial-tag-accent'
                                : 'font-mono text-[11px] text-ink-muted'
                            }
                          >
                            {isDeepDive ? '심층 분석' : '브리핑'}
                          </span>
                          <span className="font-mono text-xs text-ink-muted tabular-nums">
                            {post.readingTime}분
                          </span>
                          <ArrowRight
                            className="hidden h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent sm:inline-block"
                            aria-hidden="true"
                          />
                        </div>
                      </Link>
                    </li>
                  )
                })}
              </ol>
            </section>
          )
        })}
      </div>
    </div>
  )
}
