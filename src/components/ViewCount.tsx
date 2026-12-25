'use client'

import { Eye } from 'lucide-react'
import { useViewCount } from '@/hooks/useViewCount'

interface ViewCountProps {
  slug: string
  increment?: boolean
  className?: string
  initialViews?: number
}

/**
 * Displays and optionally tracks post view count.
 * Fails silently and omits placeholder skeletons when views are unavailable.
 */
export function ViewCount({
  slug,
  increment = true,
  className = '',
  initialViews,
}: ViewCountProps) {
  const { views, isLoading, error } = useViewCount(slug, increment, initialViews)

  if (error || (isLoading && initialViews === undefined)) {
    return null
  }

  return (
    <span
      className={`inline-flex items-center gap-1 font-mono text-xs text-ink-muted tabular-nums ${className}`}
      aria-label={`조회수 ${views.toLocaleString()}회`}
    >
      <Eye className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{views.toLocaleString()}</span>
    </span>
  )
}
