'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, List } from 'lucide-react'
import type { TocItem } from '@/utils/toc'
import { useScrollProgress } from '@/hooks/useScrollProgress'

interface TableOfContentsProps {
  items: TocItem[]
  variant?: 'sidebar' | 'inline'
}

const HEADER_SCROLL_OFFSET = 96
const ACTIVE_HEADING_THRESHOLD = 120

export default function TableOfContents({
  items,
  variant = 'sidebar',
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>('')
  const [isExpanded, setIsExpanded] = useState(false)
  const progress = useScrollProgress()

  useEffect(() => {
    if (items.length === 0) return

    let ticking = false

    const computeActiveHeading = () => {
      const elements = items
        .map((item) => ({
          id: item.id,
          el: document.getElementById(item.id),
        }))
        .filter(
          (entry): entry is { id: string; el: HTMLElement } => entry.el !== null
        )

      if (elements.length === 0) {
        ticking = false
        return
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 48

      let nextId = elements[0].id
      if (nearBottom) {
        nextId = elements[elements.length - 1].id
      } else {
        for (const entry of elements) {
          if (entry.el.getBoundingClientRect().top <= ACTIVE_HEADING_THRESHOLD) {
            nextId = entry.id
          } else {
            break
          }
        }
      }

      setActiveId((prev) => (prev === nextId ? prev : nextId))
      ticking = false
    }

    const scheduleUpdate = () => {
      if (!ticking) {
        window.requestAnimationFrame(computeActiveHeading)
        ticking = true
      }
    }

    const initialFrame = window.requestAnimationFrame(computeActiveHeading)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate, { passive: true })

    return () => {
      window.cancelAnimationFrame(initialFrame)
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
    }
  }, [items])

  const resolvedActiveId = activeId || items[0]?.id || ''

  const { activeParentId, parentByItemIndex } = useMemo(() => {
    const parents: string[] = []
    let currentH2 = ''

    items.forEach((item) => {
      if (item.level === 2) {
        currentH2 = item.id
      }
      parents.push(currentH2 || item.id)
    })

    const activeIdx = items.findIndex((item) => item.id === resolvedActiveId)
    const activeParent =
      activeIdx >= 0 ? parents[activeIdx] : items[0]?.id || ''

    return {
      activeParentId: activeParent,
      parentByItemIndex: parents,
    }
  }, [items, resolvedActiveId])

  const collapseSubheadings = items.length > 12

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    closeAfter = false
  ) => {
    e.preventDefault()
    const element = document.getElementById(id)
    if (element) {
      const targetTop =
        element.getBoundingClientRect().top +
        window.scrollY -
        HEADER_SCROLL_OFFSET

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: 'smooth',
      })
      window.history.replaceState(null, '', `#${id}`)
      setActiveId(id)
    }

    if (closeAfter) {
      setIsExpanded(false)
    }
  }

  if (items.length === 0) {
    return null
  }

  const clampedProgress = Math.min(100, Math.max(0, Math.round(progress)))

  if (variant === 'inline') {
    return (
      <nav
        aria-label="글 목차"
        className="not-prose rounded-lg border border-border-subtle bg-surface-elevated/80 shadow-hairline"
      >
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          aria-controls="mobile-toc-list"
          className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-surface-subtle/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset rounded-lg"
        >
          <span className="flex items-center gap-2">
            <List
              className="h-3.5 w-3.5 text-ink-muted"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="editorial-eyebrow text-ink-secondary">
              On This Page
            </span>
            <span className="font-mono text-[11px] text-ink-muted tabular-nums">
              ({items.length})
            </span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-ink-muted transition-transform duration-200 ${
              isExpanded ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        {isExpanded && (
          <div
            id="mobile-toc-list"
            className="border-t border-border-subtle px-4 py-3"
          >
            <ol className="space-y-1 border-l border-border-subtle">
              {items.map((item) => {
                const isActive = resolvedActiveId === item.id
                return (
                  <li key={`${item.id}-${item.level}`}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleClick(e, item.id, true)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`-ml-px block border-l-2 py-1.5 text-[13px] leading-snug transition-colors ${
                        item.level === 3 ? 'pl-6' : 'pl-3.5'
                      } ${
                        isActive
                          ? 'border-accent font-medium text-ink-primary'
                          : 'border-transparent text-ink-muted hover:border-border-strong hover:text-ink-primary'
                      }`}
                    >
                      {item.text}
                    </a>
                  </li>
                )
              })}
            </ol>
          </div>
        )}
      </nav>
    )
  }

  return (
    <nav
      aria-label="글 목차"
      className="not-prose max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-1 scrollbar-thin"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <p className="editorial-eyebrow">On This Page</p>
        <span
          className="font-mono text-[11px] text-ink-muted tabular-nums"
          aria-hidden="true"
        >
          {clampedProgress}%
        </span>
      </div>

      <div className="relative">
        {/* Continuous vertical hairline track + scroll progress fill */}
        <div
          className="pointer-events-none absolute top-0 bottom-0 left-0 w-px bg-border-subtle"
          aria-hidden="true"
        >
          <div
            className="h-full w-full origin-top bg-accent/60 transition-transform duration-150 ease-out"
            style={{ transform: `scaleY(${clampedProgress / 100})` }}
          />
        </div>

        <ol className="space-y-0.5">
          {items.map((item, index) => {
            const isVisible =
              !collapseSubheadings ||
              item.level === 2 ||
              (item.level === 3 && parentByItemIndex[index] === activeParentId)

            if (!isVisible) return null

            const isActive = resolvedActiveId === item.id

            return (
              <li key={`${item.id}-${index}`}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  aria-current={isActive ? 'location' : undefined}
                  className={`relative block border-l-2 py-1.5 text-[13px] leading-[1.45] transition-colors duration-150 focus-visible:outline-none focus-visible:text-ink-primary ${
                    item.level === 3 ? 'pl-6 text-[12.5px]' : 'pl-3.5'
                  } ${
                    isActive
                      ? 'border-accent font-medium text-ink-primary'
                      : 'border-transparent text-ink-muted hover:border-border-strong hover:text-ink-primary'
                  }`}
                >
                  {item.text}
                </a>
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}
