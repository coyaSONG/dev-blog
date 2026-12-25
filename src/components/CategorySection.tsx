import { allPosts } from '@/lib/posts'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { Post } from '@/types/post'
import { getSortedCategories } from '@/utils/posts'

export interface CategorySectionProps {
  eyebrow?: string
  heading?: string
  description?: string
}

export default function CategorySection({
  eyebrow = 'Topics',
  heading = '주제별 아카이브',
  description,
}: CategorySectionProps) {
  const categories = getSortedCategories(allPosts as Post[])

  if (categories.length === 0) return null

  return (
    <section aria-labelledby="category-section-heading">
      <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
        <div>
          <p className="editorial-eyebrow mb-1.5">{eyebrow}</p>
          <h2
            id="category-section-heading"
            className="text-2xl font-bold tracking-[-0.025em] text-ink-primary"
          >
            {heading}
          </h2>
          {description && (
            <p className="mt-1.5 text-sm text-ink-secondary">{description}</p>
          )}
        </div>
        <Link
          href="/posts"
          className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary transition-colors hover:text-accent"
        >
          <span>전체 글 보기</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div className="border-y border-border-subtle divide-y divide-border-subtle">
        {categories.map((category, index) => (
          <Link
            key={category.name}
            href={`/posts?category=${encodeURIComponent(category.name)}`}
            className="group flex items-center justify-between gap-4 py-4 px-2 -mx-2 rounded-sm transition-colors duration-150 hover:bg-surface-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="flex items-baseline gap-4 min-w-0">
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="truncate text-base font-semibold tracking-[-0.015em] text-ink-primary transition-colors group-hover:text-accent">
                {category.name}
              </h3>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <span className="font-mono text-xs text-ink-muted tabular-nums">
                {category.count}편
              </span>
              <ArrowRight
                className="h-3.5 w-3.5 text-ink-muted transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
                aria-hidden="true"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
