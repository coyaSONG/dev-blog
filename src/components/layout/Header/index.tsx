'use client'

import { ArrowUpRight, Menu, Search, X } from 'lucide-react'
import { useState, useCallback, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import NextLink from 'next/link'
import ThemeToggle from '@/components/common/ThemeToggle'
import MobileMenu from './MobileMenu'
import SearchModal from './SearchModal'
import { NAV_ITEMS } from '@/constants/layout'
import { Button } from '@/components/common/Button'
import { Link } from '@/components/common/Link'

export default function Header() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  const handleSearchOpen = useCallback(() => {
    setIsSearchOpen(true)
    setIsMenuOpen(false)
  }, [])

  const handleSearchClose = useCallback(() => {
    setIsSearchOpen(false)
  }, [])

  const handleMenuToggle = useCallback(() => {
    setIsMenuOpen((prev) => !prev)
  }, [])

  const handleMenuClose = useCallback(() => {
    setIsMenuOpen(false)
  }, [])

  // Global Cmd/Ctrl+K shortcut for quick archive search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsSearchOpen((prev) => !prev)
        setIsMenuOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const isRouteActive = (path: string, external?: boolean) => {
    if (external) return false
    if (path === '/') return pathname === '/'
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <>
      <header className="sticky top-0 z-40 h-header border-b border-border-subtle bg-surface-base/85 backdrop-blur-md">
        <div className="editorial-container flex h-full items-center justify-between gap-4">
          {/* Typographic Editorial Wordmark */}
          <NextLink
            href="/"
            onClick={handleMenuClose}
            className="group inline-flex items-baseline gap-1.5 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <span className="font-serif text-[1.35rem] font-semibold tracking-[-0.025em] text-ink-primary transition-colors group-hover:text-accent">
              coyaSONG
            </span>
            <span
              className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              aria-hidden="true"
            />
          </NextLink>

          {/* Desktop Navigation + Controls */}
          <div className="flex items-center gap-6">
            <nav
              className="hidden md:flex items-center gap-6"
              aria-label="주 메뉴"
            >
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.path}
                  href={item.path}
                  external={item.external}
                  active={isRouteActive(item.path, item.external)}
                >
                  <span>{item.label}</span>
                  {item.external && (
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-1.5">
              {/* Quiet Command Search Trigger */}
              <button
                type="button"
                onClick={handleSearchOpen}
                aria-label="포스트 검색 (⌘K)"
                className="inline-flex h-9 items-center gap-2 rounded-md border border-border-subtle bg-surface-elevated/80 px-2.5 text-xs text-ink-secondary transition-colors duration-150 hover:border-border-strong hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden lg:inline text-ink-muted">검색</span>
                <kbd className="hidden sm:inline-flex items-center font-mono text-[10px] text-ink-muted">
                  ⌘K
                </kbd>
              </button>

              <ThemeToggle />

              {/* Mobile Menu Toggle */}
              <Button
                onClick={handleMenuToggle}
                variant="ghost"
                size="icon"
                className="md:hidden text-ink-secondary hover:text-ink-primary"
                aria-label={isMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </Button>
            </div>
          </div>
        </div>

        <MobileMenu isOpen={isMenuOpen} onClose={handleMenuClose} />
      </header>

      <SearchModal isOpen={isSearchOpen} onClose={handleSearchClose} />
    </>
  )
}
