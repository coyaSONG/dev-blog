'use client'

import { ArrowUpRight } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { NAV_ITEMS } from '@/constants/layout'
import { Link } from '@/components/common/Link'

interface MobileMenuProps {
  isOpen: boolean
  onClose?: () => void
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname()

  if (!isOpen) return null

  const isRouteActive = (path: string, external?: boolean) => {
    if (external) return false
    if (path === '/') return pathname === '/'
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <nav
      className="md:hidden border-t border-border-subtle border-b border-b-border-strong bg-surface-base shadow-lg animate-fade-in-down"
      role="navigation"
      aria-label="모바일 메뉴"
    >
      <div className="editorial-container py-3">
        <ul className="divide-y divide-border-subtle">
          {NAV_ITEMS.map((item) => {
            const active = isRouteActive(item.path, item.external)
            return (
              <li key={item.path}>
                <Link
                  href={item.path}
                  external={item.external}
                  variant="plain"
                  active={active}
                  onClick={onClose}
                  className={`flex items-center justify-between py-3 text-[15px] font-medium ${
                    active
                      ? 'text-ink-primary'
                      : 'text-ink-secondary hover:text-ink-primary'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {active && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-accent"
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.label}</span>
                  </span>
                  {item.external && (
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-muted"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  )
}