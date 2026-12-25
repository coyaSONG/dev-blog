'use client'

import { useEffect, useRef, useState, useCallback, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { X, Search, Loader2, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useDebounce } from '@/hooks/useDebounce'
import { searchIndexItems } from '@/utils/search'
import type { SearchIndexItem, SearchIndexResponse } from '@/types/search'

interface SearchModalProps {
  isOpen: boolean
  onClose: () => void
}

const MODAL_TITLE_ID = 'search-modal-title'
type IndexStatus = 'idle' | 'loaded' | 'error'

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const router = useRouter()
  const modalRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)
  const resultRefs = useRef<Array<HTMLAnchorElement | null>>([])

  const [searchQuery, setSearchQuery] = useState('')
  const [indexItems, setIndexItems] = useState<SearchIndexItem[]>([])
  const [indexStatus, setIndexStatus] = useState<IndexStatus>('idle')
  const [error, setError] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const debouncedQuery = useDebounce(searchQuery, 200)
  const isIndexLoading = isOpen && indexStatus === 'idle' && indexItems.length === 0

  useEffect(() => {
    if (!isOpen || indexStatus !== 'idle' || indexItems.length > 0) return

    let cancelled = false

    const loadIndex = async () => {
      try {
        const response = await fetch('/api/search/index')
        if (!response.ok) {
          throw new Error('검색 인덱스를 불러오지 못했습니다.')
        }

        const data: SearchIndexResponse = await response.json()
        if (cancelled) return

        setIndexItems(data.items ?? [])
        setIndexStatus('loaded')
      } catch (err) {
        if (cancelled) return
        setIndexStatus('error')
        setError(
          err instanceof Error
            ? err.message
            : '검색 인덱스 로드 중 오류가 발생했습니다.'
        )
      }
    }

    loadIndex()

    return () => {
      cancelled = true
    }
  }, [isOpen, indexStatus, indexItems.length])

  const handleClose = useCallback(() => {
    setSearchQuery('')
    setActiveIndex(0)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return

    const previouslyFocused = document.activeElement as HTMLElement | null
    searchInputRef.current?.focus()
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = ''
      previouslyFocused?.focus()
    }
  }, [isOpen])

  const searchResults = useMemo(() => {
    if (!debouncedQuery.trim() || indexItems.length === 0) return []
    return searchIndexItems(indexItems, debouncedQuery)
  }, [debouncedQuery, indexItems])

  const safeActiveIndex =
    searchResults.length > 0
      ? Math.min(activeIndex, searchResults.length - 1)
      : -1

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        handleClose()
        return
      }

      if (e.key === 'Tab') {
        const focusableElements = modalRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (!focusableElements || focusableElements.length === 0) return

        const firstElement = focusableElements[0]
        const lastElement = focusableElements[focusableElements.length - 1]

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault()
            lastElement.focus()
          }
        } else if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
        return
      }

      if (searchResults.length === 0) return

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        const nextIndex = (safeActiveIndex + 1) % searchResults.length
        setActiveIndex(nextIndex)
        resultRefs.current[nextIndex]?.scrollIntoView({ block: 'nearest' })
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        const prevIndex =
          (safeActiveIndex - 1 + searchResults.length) % searchResults.length
        setActiveIndex(prevIndex)
        resultRefs.current[prevIndex]?.scrollIntoView({ block: 'nearest' })
      } else if (
        e.key === 'Enter' &&
        document.activeElement === searchInputRef.current &&
        safeActiveIndex >= 0
      ) {
        const target = searchResults[safeActiveIndex]
        if (target) {
          e.preventDefault()
          handleClose()
          router.push(`/posts/${target.slug}`)
        }
      }
    },
    [handleClose, router, safeActiveIndex, searchResults]
  )

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        handleClose()
      }
    },
    [handleClose]
  )

  const handleRetry = useCallback(() => {
    setError(null)
    setIndexStatus('idle')
  }, [])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby={MODAL_TITLE_ID}
      onKeyDown={handleKeyDown}
    >
      <div
        className="min-h-screen px-4 flex items-start justify-center pt-[10vh] sm:pt-[12vh]"
        onClick={handleBackdropClick}
      >
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-ink-primary/40 dark:bg-black/70 backdrop-blur-[2px] transition-opacity"
          aria-hidden="true"
        />

        {/* Command Palette Surface */}
        <div
          ref={modalRef}
          className="relative w-full max-w-2xl overflow-hidden rounded-xl border border-border-strong bg-surface-elevated shadow-xl animate-scale-in"
        >
          <h2 id={MODAL_TITLE_ID} className="sr-only">
            포스트 검색
          </h2>

          {/* Command Input Bar */}
          <div className="flex items-center gap-3 border-b border-border-subtle px-4 py-3.5">
            {isIndexLoading ? (
              <Loader2
                className="h-4 w-4 shrink-0 animate-spin text-accent"
                aria-hidden="true"
              />
            ) : (
              <Search
                className="h-4 w-4 shrink-0 text-ink-muted"
                aria-hidden="true"
              />
            )}

            <input
              ref={searchInputRef}
              type="search"
              placeholder="제목, 설명, 태그로 검색..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setActiveIndex(0)
              }}
              className="w-full bg-transparent text-[15px] text-ink-primary placeholder:text-ink-muted focus:outline-none"
              aria-label="검색어 입력"
              aria-describedby="search-hint"
              aria-activedescendant={
                safeActiveIndex >= 0
                  ? `search-result-${safeActiveIndex}`
                  : undefined
              }
            />

            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('')
                  setActiveIndex(0)
                  searchInputRef.current?.focus()
                }}
                aria-label="검색어 지우기"
                className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={handleClose}
              aria-label="검색창 닫기"
              className="editorial-kbd shrink-0 cursor-pointer transition-colors hover:bg-surface-hover hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              ESC
            </button>
          </div>

          <p id="search-hint" className="sr-only">
            검색어를 입력하면 결과가 자동으로 표시되며 화살표 키로 이동할 수 있습니다.
          </p>

          {/* Results Area */}
          <div
            className="max-h-[58vh] overflow-y-auto scrollbar-thin"
            role="region"
            aria-live="polite"
            aria-busy={isIndexLoading}
          >
            {isIndexLoading && (
              <div className="flex items-center justify-center gap-2 py-14 text-sm text-ink-muted">
                <Loader2 className="h-4 w-4 animate-spin text-accent" aria-hidden="true" />
                <span>검색 인덱스를 불러오는 중...</span>
              </div>
            )}

            {indexStatus === 'error' && error && !isIndexLoading && (
              <div className="px-6 py-12 text-center">
                <p className="text-sm text-semantic-error">{error}</p>
                <button
                  type="button"
                  onClick={handleRetry}
                  className="mt-3 text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-hover"
                >
                  다시 시도
                </button>
              </div>
            )}

            {!isIndexLoading &&
              indexStatus !== 'error' &&
              searchQuery.trim() === '' && (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm font-medium text-ink-secondary">
                    검색어를 입력하세요
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    제목, 요약, 태그 키워드로 전체 아카이브를 빠르게 찾을 수 있습니다.
                  </p>
                </div>
              )}

            {!isIndexLoading &&
              indexStatus !== 'error' &&
              searchQuery.trim() !== '' &&
              debouncedQuery === searchQuery &&
              searchResults.length === 0 && (
                <div className="px-6 py-12 text-center">
                  <p className="text-sm font-medium text-ink-secondary">
                    &ldquo;{searchQuery}&rdquo;에 해당하는 글이 없습니다.
                  </p>
                  <p className="mt-1 text-xs text-ink-muted">
                    다른 키워드나 영문 용어로 검색해 보세요.
                  </p>
                </div>
              )}

            {!isIndexLoading &&
              indexStatus !== 'error' &&
              searchResults.length > 0 && (
                <div>
                  <div className="flex items-center justify-between border-b border-border-subtle bg-surface-subtle/60 px-4 py-2">
                    <span className="editorial-eyebrow">Results</span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {searchResults.length}건
                    </span>
                  </div>
                  <ul
                    role="listbox"
                    aria-label="검색 결과"
                    className="divide-y divide-border-subtle"
                  >
                    {searchResults.map((item, index) => {
                      const isActive = index === safeActiveIndex
                      return (
                        <li
                          key={item.slug}
                          id={`search-result-${index}`}
                          role="option"
                          aria-selected={isActive}
                        >
                          <Link
                            ref={(el) => {
                              resultRefs.current[index] = el
                            }}
                            href={`/posts/${item.slug}`}
                            onClick={handleClose}
                            onMouseEnter={() => setActiveIndex(index)}
                            className={`group flex items-start justify-between gap-4 px-4 py-3.5 transition-colors focus:outline-none ${
                              isActive
                                ? 'bg-surface-subtle'
                                : 'hover:bg-surface-subtle/60'
                            }`}
                          >
                            <div className="min-w-0 flex-1">
                              <h3
                                className={`truncate text-sm font-semibold tracking-[-0.01em] transition-colors ${
                                  isActive
                                    ? 'text-accent'
                                    : 'text-ink-primary group-hover:text-accent'
                                }`}
                              >
                                {item.title}
                              </h3>
                              {item.description && (
                                <p className="mt-0.5 line-clamp-1 text-xs text-ink-secondary">
                                  {item.description}
                                </p>
                              )}
                              {item.tags.length > 0 && (
                                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                                  {item.tags.slice(0, 2).map((tag) => (
                                    <span key={tag} className="editorial-tag">
                                      {tag}
                                    </span>
                                  ))}
                                  {item.tags.length > 2 && (
                                    <span className="font-mono text-[11px] text-ink-muted tabular-nums">
                                      +{item.tags.length - 2}
                                    </span>
                                  )}
                                </div>
                              )}
                            </div>

                            <ArrowRight
                              className={`mt-0.5 h-4 w-4 shrink-0 transition-all duration-150 ${
                                isActive
                                  ? 'translate-x-0.5 text-accent opacity-100'
                                  : 'text-ink-muted opacity-40 group-hover:translate-x-0.5 group-hover:opacity-100'
                              }`}
                              aria-hidden="true"
                            />
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              )}
          </div>

          {/* Keyboard Shortcuts Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle bg-surface-subtle/40 px-4 py-2.5 text-[11px] text-ink-muted">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <kbd className="editorial-kbd">↑</kbd>
                <kbd className="editorial-kbd">↓</kbd>
                <span>이동</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="editorial-kbd">Enter</kbd>
                <span>열기</span>
              </span>
              <span className="inline-flex items-center gap-1">
                <kbd className="editorial-kbd">ESC</kbd>
                <span>닫기</span>
              </span>
            </div>
            <span className="hidden font-mono sm:inline">⌘K</span>
          </div>
        </div>
      </div>
    </div>
  )
}
