import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { siteConfig } from '@/config/site'

const INDEX_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Posts', href: '/posts' },
  { label: 'AI Timeline', href: '/ai-news' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
] as const

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-24 border-t border-border-subtle bg-surface-subtle/40">
      <div className="editorial-container py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Editorial Colophon */}
          <div className="md:col-span-6">
            <Link
              href="/"
              className="inline-flex items-baseline gap-1.5 font-serif text-lg font-semibold tracking-[-0.02em] text-ink-primary transition-colors hover:text-accent"
            >
              <span>{siteConfig.name}</span>
              <span
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
                aria-hidden="true"
              />
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-secondary">
              {siteConfig.description}
            </p>
            <p className="mt-6 font-mono text-xs text-ink-muted tabular-nums">
              © {year} {siteConfig.name}. Built with Next.js &amp; editorial craft.
            </p>
          </div>

          {/* Publication Index */}
          <div className="md:col-span-3">
            <h2 className="editorial-eyebrow mb-4">Index</h2>
            <ul className="space-y-2.5 text-sm">
              {INDEX_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Syndication & Code */}
          <div className="md:col-span-3">
            <h2 className="editorial-eyebrow mb-4">Channels</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
              <li>
                <a
                  href="/feed.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-ink-secondary transition-colors duration-150 hover:text-ink-primary"
                >
                  <span>RSS Feed</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink-primary"
                    aria-hidden="true"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}
