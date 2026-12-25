import NextLink from 'next/link'
import { LinkProps, LinkVariant } from './types'

const VARIANT_CLASSES: Record<LinkVariant, string> = {
  nav: 'relative inline-flex items-center gap-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base rounded-sm',
  inline:
    'text-ink-primary underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm',
  plain:
    'transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-sm',
}

export const Link = ({
  href,
  children,
  external,
  active = false,
  variant = 'nav',
  className = '',
  ...props
}: LinkProps) => {
  const navTone =
    variant === 'nav'
      ? active
        ? 'text-ink-primary'
        : 'text-ink-secondary hover:text-ink-primary'
      : ''

  const linkContent =
    variant === 'nav' ? (
      <>
        <span className="inline-flex items-center gap-1 whitespace-nowrap">
          {children}
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute -bottom-1 left-0 h-[1.5px] w-full origin-left bg-accent transition-transform duration-200 ${
            active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
          }`}
        />
      </>
    ) : (
      children
    )

  const combinedClass = `group ${VARIANT_CLASSES[variant]} ${navTone} ${className}`

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClass}
        {...props}
      >
        {linkContent}
      </a>
    )
  }

  return (
    <NextLink
      href={href}
      aria-current={active ? 'page' : undefined}
      className={combinedClass}
      {...props}
    >
      {linkContent}
    </NextLink>
  )
}
