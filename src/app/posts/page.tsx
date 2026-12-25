import Link from 'next/link'
import { LayoutGrid, LayoutList, RotateCcw } from 'lucide-react'
import { allPosts } from '@/lib/posts'
import type { Post, PostFormat } from '@/types/post'
import { PostCard } from '@/components/PostCard'
import {
  sortPostsByDate,
  filterPostsByCategory,
  getSortedCategories,
} from '@/utils/posts'
import { getViewCounts } from '@/lib/views'

export const metadata = {
  title: '블로그 포스트',
  description: '모든 블로그 포스트를 확인하세요.',
}

type ArchiveView = 'list' | 'grid'

interface PostsPageProps {
  searchParams: Promise<{
    category?: string
    format?: string
    tag?: string
    view?: string
  }>
}

function buildArchiveHref(params: {
  category?: string
  format?: PostFormat
  tag?: string
  view?: ArchiveView
}): string {
  const query = new URLSearchParams()
  if (params.category) query.set('category', params.category)
  if (params.format) query.set('format', params.format)
  if (params.tag) query.set('tag', params.tag)
  if (params.view === 'grid') query.set('view', 'grid')
  const qs = query.toString()
  return qs ? `/posts?${qs}` : '/posts'
}

function getTopTags(posts: Post[], limit = 6): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>()
  for (const post of posts) {
    for (const tag of post.tags ?? []) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, limit)
    .map(([name, count]) => ({ name, count }))
}

function groupPostsByYear(posts: Post[]): Array<[string, Post[]]> {
  const map = new Map<string, Post[]>()
  for (const post of posts) {
    const year = post.date.slice(0, 4) || '기타'
    const bucket = map.get(year) ?? []
    bucket.push(post)
    map.set(year, bucket)
  }
  return Array.from(map.entries())
}

export default async function PostsPage({ searchParams }: PostsPageProps) {
  const params = await searchParams
  const selectedCategory = params.category || undefined
  const selectedFormat: PostFormat | undefined =
    params.format === 'deep-dive' || params.format === 'brief'
      ? params.format
      : undefined
  const selectedTag = params.tag || undefined
  const viewMode: ArchiveView = params.view === 'grid' ? 'grid' : 'list'

  // 모든 포스트를 날짜순으로 정렬
  const allSortedPosts = sortPostsByDate(allPosts as Post[])

  // 카테고리 목록 (전체 기준 live counts)
  const categories = getSortedCategories(allSortedPosts)

  // 1단계: 카테고리 필터링
  const categoryScopedPosts = filterPostsByCategory(allSortedPosts, selectedCategory)

  // 포맷 카운트 (현재 카테고리 기준)
  const deepDiveCount = categoryScopedPosts.filter(
    (post) => post.format === 'deep-dive'
  ).length
  const briefCount = categoryScopedPosts.filter(
    (post) => post.format === 'brief'
  ).length
  const hasFormats = deepDiveCount > 0 || briefCount > 0

  // 2단계: 포맷 필터링
  const formatScopedPosts = selectedFormat
    ? categoryScopedPosts.filter((post) => post.format === selectedFormat)
    : categoryScopedPosts

  // 인기 태그 목록 (현재 카테고리 + 포맷 기준)
  const topTags = getTopTags(formatScopedPosts, 6)
  const visibleTags =
    selectedTag && !topTags.some((t) => t.name === selectedTag)
      ? [
          {
            name: selectedTag,
            count: formatScopedPosts.filter((p) => p.tags?.includes(selectedTag)).length,
          },
          ...topTags.slice(0, 5),
        ]
      : topTags

  // 3단계: 태그 필터링
  const posts = selectedTag
    ? formatScopedPosts.filter((post) => post.tags?.includes(selectedTag))
    : formatScopedPosts

  // Fetch view counts for all filtered posts in parallel
  const viewCounts = await getViewCounts(posts.map((post) => post.slug))

  const hasActiveFilter = Boolean(selectedCategory || selectedFormat || selectedTag)
  const postsByYear = viewMode === 'list' ? groupPostsByYear(posts) : []

  return (
    <div className="editorial-container pt-12 sm:pt-16 pb-6">
      {/* Archive Header */}
      <header className="mb-10">
        <p className="editorial-eyebrow mb-2.5">Archive</p>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl/[1.24] sm:text-4xl/[1.22] lg:text-[2.65rem]/[1.22] font-bold tracking-[-0.03em] text-ink-primary">
              {selectedCategory ? `${selectedCategory} 아카이브` : '모든 포스트'}
            </h1>
            <p className="mt-3 max-w-2xl text-[15px]/[1.72] sm:text-base/[1.72] text-ink-secondary">
              {selectedCategory
                ? `${selectedCategory} 주제로 정리한 기술 기록과 분석 글입니다.`
                : 'AI 모델·개발 도구·프론트엔드·오픈소스 엔지니어링 기록을 시간순으로 탐색합니다.'}
            </p>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs text-ink-muted tabular-nums">
            <span>
              {hasActiveFilter
                ? `${posts.length} / ${allSortedPosts.length}편 표시`
                : `총 ${allSortedPosts.length}편`}
            </span>
            {hasActiveFilter && (
              <>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <Link
                  href={buildArchiveHref({ view: viewMode })}
                  className="inline-flex items-center gap-1 text-accent transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  <span>필터 초기화</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Editorial Filter & View Toolbar */}
      <section
        aria-label="아카이브 필터 및 보기 방식"
        className="mb-10 border-y border-border-subtle py-4 space-y-3.5"
      >
        {/* Primary Row: Categories + List/Grid Toggle */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <nav
            aria-label="카테고리 필터"
            className="flex flex-wrap items-center gap-1.5"
          >
            <Link
              href={buildArchiveHref({ view: viewMode })}
              aria-current={!selectedCategory ? 'page' : undefined}
              className={!selectedCategory ? 'editorial-tab-active' : 'editorial-tab'}
            >
              <span>전체</span>
              <span className="font-mono text-xs opacity-75 tabular-nums">
                {allSortedPosts.length}
              </span>
            </Link>
            {categories.map(({ name, count }) => {
              const isActive = selectedCategory === name
              return (
                <Link
                  key={name}
                  href={buildArchiveHref({ category: name, view: viewMode })}
                  aria-current={isActive ? 'page' : undefined}
                  className={isActive ? 'editorial-tab-active' : 'editorial-tab'}
                >
                  <span>{name}</span>
                  <span className="font-mono text-xs opacity-75 tabular-nums">
                    {count}
                  </span>
                </Link>
              )
            })}
          </nav>

          {/* List / Grid View Switcher */}
          <div
            role="group"
            aria-label="보기 방식 전환"
            className="inline-flex self-start sm:self-auto shrink-0 items-center rounded-md border border-border-subtle bg-surface-elevated p-0.5"
          >
            <Link
              href={buildArchiveHref({
                category: selectedCategory,
                format: selectedFormat,
                tag: selectedTag,
                view: 'list',
              })}
              aria-current={viewMode === 'list' ? 'true' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                viewMode === 'list'
                  ? 'bg-ink-primary text-ink-inverted'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <LayoutList className="h-3.5 w-3.5" aria-hidden="true" />
              <span>목록</span>
            </Link>
            <Link
              href={buildArchiveHref({
                category: selectedCategory,
                format: selectedFormat,
                tag: selectedTag,
                view: 'grid',
              })}
              aria-current={viewMode === 'grid' ? 'true' : undefined}
              className={`inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                viewMode === 'grid'
                  ? 'bg-ink-primary text-ink-inverted'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>카드</span>
            </Link>
          </div>
        </div>

        {/* Secondary Row: Format Filter + Top Tags */}
        {(hasFormats || visibleTags.length > 0) && (
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-border-subtle pt-3">
            {hasFormats && (
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                <span className="text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Format
                </span>
                <Link
                  href={buildArchiveHref({
                    category: selectedCategory,
                    view: viewMode,
                  })}
                  className={`rounded-sm px-2 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    !selectedFormat
                      ? 'bg-surface-subtle font-medium text-ink-primary'
                      : 'text-ink-muted hover:text-ink-primary'
                  }`}
                >
                  전체 <span className="tabular-nums">{categoryScopedPosts.length}</span>
                </Link>
                {deepDiveCount > 0 && (
                  <Link
                    href={buildArchiveHref({
                      category: selectedCategory,
                      format: 'deep-dive',
                      view: viewMode,
                    })}
                    className={`rounded-sm px-2 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      selectedFormat === 'deep-dive'
                        ? 'bg-accent/10 font-medium text-accent'
                        : 'text-ink-muted hover:text-accent'
                    }`}
                  >
                    심층 분석 <span className="tabular-nums">{deepDiveCount}</span>
                  </Link>
                )}
                {briefCount > 0 && (
                  <Link
                    href={buildArchiveHref({
                      category: selectedCategory,
                      format: 'brief',
                      view: viewMode,
                    })}
                    className={`rounded-sm px-2 py-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      selectedFormat === 'brief'
                        ? 'bg-surface-subtle font-medium text-ink-primary'
                        : 'text-ink-muted hover:text-ink-primary'
                    }`}
                  >
                    브리핑 <span className="tabular-nums">{briefCount}</span>
                  </Link>
                )}
              </div>
            )}

            {visibleTags.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                  Tags
                </span>
                {visibleTags.map(({ name, count }) => {
                  const isTagActive = selectedTag === name
                  return (
                    <Link
                      key={name}
                      href={buildArchiveHref({
                        category: selectedCategory,
                        format: selectedFormat,
                        tag: isTagActive ? undefined : name,
                        view: viewMode,
                      })}
                      aria-current={isTagActive ? 'true' : undefined}
                      className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[11px] font-medium leading-tight transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isTagActive
                          ? 'border-accent/40 bg-accent/10 text-accent'
                          : 'border-border-subtle bg-surface-subtle text-ink-secondary hover:border-border-strong hover:text-ink-primary'
                      }`}
                    >
                      <span>{name}</span>
                      <span className="opacity-65 tabular-nums">{count}</span>
                    </Link>
                  )
                })}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Posts Stream */}
      {posts.length === 0 ? (
        <div className="editorial-surface px-6 py-12 text-center">
          <p className="text-base font-medium text-ink-primary">
            조건에 맞는 포스트가 없습니다.
          </p>
          <p className="mt-1.5 text-sm text-ink-secondary">
            {selectedCategory
              ? `${selectedCategory} 카테고리의 필터 조건을 완화해 보세요.`
              : '아직 작성된 포스트가 없습니다.'}
          </p>
          {hasActiveFilter && (
            <Link
              href={buildArchiveHref({ view: viewMode })}
              className="mt-5 inline-flex h-9 items-center gap-2 rounded-md bg-ink-primary px-4 text-sm font-medium text-ink-inverted transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              전체 포스트 보기
            </Link>
          )}
        </div>
      ) : viewMode === 'list' ? (
        <div className="space-y-12">
          {postsByYear.map(([year, yearPosts]) => (
            <section key={year} aria-labelledby={`archive-year-${year}`}>
              <div className="mb-1 flex items-baseline justify-between border-b border-border-strong pb-2.5">
                <h2
                  id={`archive-year-${year}`}
                  className="font-serif text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink-primary tabular-nums"
                >
                  {year}
                </h2>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {yearPosts.length}편
                </span>
              </div>

              <div>
                {yearPosts.map((post, index) => (
                  <PostCard
                    key={post._id}
                    post={post}
                    viewCount={viewCounts.get(post.slug)}
                    index={index}
                    headingLevel="h3"
                    variant="row"
                    showTags={false}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post, index) => (
            <PostCard
              key={post._id}
              post={post}
              viewCount={viewCounts.get(post.slug)}
              index={index}
              headingLevel="h2"
              variant="card"
            />
          ))}
        </div>
      )}
    </div>
  )
}
