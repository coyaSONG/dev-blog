import Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypePrettyCode from 'rehype-pretty-code'
import rehypeSlug from 'rehype-slug'
import { CodeBlock } from './CodeBlock'

interface MDXContentProps {
  source: string
}

function stripLeadingH1(source: string): string {
  return source.replace(/^\uFEFF?\s*#\s+[^\r\n]+(?:\r?\n)+/, '')
}

function HeadingAnchor({ id }: { id?: string }) {
  if (!id) return null
  return (
    <a
      href={`#${id}`}
      aria-label="섹션 링크 복사"
      className="ml-2 inline-block font-mono text-[0.75em] font-normal text-ink-muted no-underline opacity-0 transition-opacity duration-150 hover:text-accent group-hover:opacity-100 focus-visible:opacity-100"
    >
      #
    </a>
  )
}

function EditorialLink({
  href = '',
  children,
  className = '',
  ...props
}: ComponentPropsWithoutRef<'a'>) {
  const linkClass = `font-medium text-ink-primary underline decoration-border-strong decoration-1 underline-offset-[3px] transition-colors duration-150 hover:text-accent hover:decoration-accent ${className}`

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={linkClass} {...props}>
        {children}
      </Link>
    )
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={linkClass} {...props}>
        {children}
      </a>
    )
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={linkClass}
      {...props}
    >
      {children}
      <span
        className="ml-0.5 inline-block font-mono text-[0.78em] text-ink-muted no-underline"
        aria-hidden="true"
      >
        ↗
      </span>
    </a>
  )
}

function EditorialCode({
  className,
  ...props
}: ComponentPropsWithoutRef<'code'> & {
  'data-theme'?: string
  'data-language'?: string
}) {
  const isCodeBlock =
    props['data-theme'] !== undefined ||
    props['data-language'] !== undefined ||
    Boolean(className?.includes('language-'))

  if (isCodeBlock) {
    return <code className={className} {...props} />
  }

  return (
    <code
      className={`rounded-sm border border-border-subtle bg-surface-subtle px-1.5 py-[0.1rem] font-mono text-[0.86em] font-medium text-ink-primary break-words ${
        className || ''
      }`}
      {...props}
    />
  )
}

function EditorialFigure({
  className = '',
  ...props
}: ComponentPropsWithoutRef<'figure'> & {
  'data-rehype-pretty-code-figure'?: string
}) {
  const isPrettyCodeFigure =
    props['data-rehype-pretty-code-figure'] !== undefined

  if (isPrettyCodeFigure) {
    return (
      <figure
        className={`not-prose my-7 [&>[data-code-block]]:my-0 ${className}`}
        {...props}
      />
    )
  }

  return <figure className={`my-8 ${className}`} {...props} />
}

function EditorialFigcaption({
  className = '',
  ...props
}: ComponentPropsWithoutRef<'figcaption'> & {
  'data-rehype-pretty-code-title'?: string
}) {
  const isPrettyCodeTitle =
    props['data-rehype-pretty-code-title'] !== undefined

  if (isPrettyCodeTitle) {
    return (
      <figcaption
        className={`rounded-t-lg border border-b-0 border-border-subtle bg-surface-code-header px-4 py-1.5 font-mono text-[11px] font-medium text-ink-secondary [&+[data-code-block]]:rounded-t-none ${className}`}
        {...props}
      />
    )
  }

  return (
    <figcaption
      className={`mt-2.5 text-center font-mono text-xs text-ink-muted ${className}`}
      {...props}
    />
  )
}

const components = {
  pre: CodeBlock,
  code: EditorialCode,
  figure: EditorialFigure,
  figcaption: EditorialFigcaption,
  a: EditorialLink,
  h1: ({ id, children, className = '', ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      id={id}
      className={`group scroll-mt-24 mt-14 mb-5 border-t border-border-subtle pt-8 text-[1.45rem] sm:text-[1.6rem] font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary first:mt-0 first:border-t-0 first:pt-0 ${className}`}
      {...props}
    >
      {children}
      <HeadingAnchor id={id} />
    </h2>
  ),
  h2: ({ id, children, className = '', ...props }: ComponentPropsWithoutRef<'h2'>) => (
    <h2
      id={id}
      className={`group scroll-mt-24 mt-14 mb-5 border-t border-border-subtle pt-8 text-[1.45rem] sm:text-[1.6rem] font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary first:mt-0 first:border-t-0 first:pt-0 ${className}`}
      {...props}
    >
      {children}
      <HeadingAnchor id={id} />
    </h2>
  ),
  h3: ({ id, children, className = '', ...props }: ComponentPropsWithoutRef<'h3'>) => (
    <h3
      id={id}
      className={`group scroll-mt-24 mt-10 mb-3.5 text-[1.15rem] sm:text-[1.225rem] font-semibold leading-[1.38] tracking-[-0.02em] text-ink-primary ${className}`}
      {...props}
    >
      {children}
      <HeadingAnchor id={id} />
    </h3>
  ),
  h4: ({ id, children, className = '', ...props }: ComponentPropsWithoutRef<'h4'>) => (
    <h4
      id={id}
      className={`scroll-mt-24 mt-8 mb-2.5 text-base font-semibold leading-[1.45] tracking-[-0.015em] text-ink-primary ${className}`}
      {...props}
    >
      {children}
    </h4>
  ),
  p: ({ className = '', ...props }: ComponentPropsWithoutRef<'p'>) => (
    <p
      className={`my-5 text-[1.025rem] sm:text-[1.0625rem] leading-[1.84] text-ink-secondary first:mt-0 ${className}`}
      {...props}
    />
  ),
  strong: ({ className = '', ...props }: ComponentPropsWithoutRef<'strong'>) => (
    <strong className={`font-semibold text-ink-primary ${className}`} {...props} />
  ),
  blockquote: ({ className = '', ...props }: ComponentPropsWithoutRef<'blockquote'>) => (
    <blockquote
      className={`not-prose my-7 rounded-r-md border-l-2 border-accent bg-surface-subtle/75 px-5 py-4 text-[0.985rem] leading-[1.78] text-ink-primary [&>p]:my-2 [&>p:first-child]:mt-0 [&>p:last-child]:mb-0 [&>p]:text-ink-primary [&_strong]:font-semibold [&_strong]:text-ink-primary ${className}`}
      {...props}
    />
  ),
  ul: ({ className = '', ...props }: ComponentPropsWithoutRef<'ul'>) => (
    <ul
      className={`my-5 list-disc space-y-2.5 pl-5 text-[1.025rem] sm:text-[1.0625rem] leading-[1.8] text-ink-secondary marker:text-border-strong ${className}`}
      {...props}
    />
  ),
  ol: ({ className = '', ...props }: ComponentPropsWithoutRef<'ol'>) => (
    <ol
      className={`my-5 list-decimal space-y-2.5 pl-5 text-[1.025rem] sm:text-[1.0625rem] leading-[1.8] text-ink-secondary marker:font-mono marker:text-xs marker:text-ink-muted ${className}`}
      {...props}
    />
  ),
  li: ({ className = '', ...props }: ComponentPropsWithoutRef<'li'>) => (
    <li className={`pl-1 [&>p]:my-1.5 ${className}`} {...props} />
  ),
  hr: ({ className = '', ...props }: ComponentPropsWithoutRef<'hr'>) => (
    <hr className={`my-12 border-0 border-t border-border-subtle ${className}`} {...props} />
  ),
  table: ({ className = '', ...props }: ComponentPropsWithoutRef<'table'>) => (
    <div className="not-prose my-8 overflow-x-auto rounded-lg border border-border-subtle bg-surface-elevated shadow-hairline">
      <table
        className={`w-full border-collapse text-left text-sm ${className}`}
        {...props}
      />
    </div>
  ),
  thead: ({ className = '', ...props }: ComponentPropsWithoutRef<'thead'>) => (
    <thead
      className={`border-b border-border-strong bg-surface-subtle/75 ${className}`}
      {...props}
    />
  ),
  tbody: ({ className = '', ...props }: ComponentPropsWithoutRef<'tbody'>) => (
    <tbody className={`divide-y divide-border-subtle ${className}`} {...props} />
  ),
  tr: ({ className = '', ...props }: ComponentPropsWithoutRef<'tr'>) => (
    <tr
      className={`transition-colors hover:bg-surface-subtle/40 ${className}`}
      {...props}
    />
  ),
  th: ({ className = '', ...props }: ComponentPropsWithoutRef<'th'>) => (
    <th
      className={`px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-ink-primary ${className}`}
      {...props}
    />
  ),
  td: ({ className = '', ...props }: ComponentPropsWithoutRef<'td'>) => (
    <td
      className={`px-4 py-3 align-top leading-relaxed text-ink-secondary ${className}`}
      {...props}
    />
  ),
  img: ({
    className = '',
    alt = '',
    ...props
  }: ComponentPropsWithoutRef<'img'>) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      loading="lazy"
      className={`my-8 block w-full rounded-lg border border-border-subtle bg-surface-subtle shadow-hairline ${className}`}
      {...props}
    />
  ),
}

export function MDXContent({ source }: MDXContentProps) {
  const normalizedSource = stripLeadingH1(source)

  return (
    <MDXRemote
      source={normalizedSource}
      components={components}
      options={{
        mdxOptions: {
          rehypePlugins: [
            rehypeSlug,
            [
              rehypePrettyCode,
              {
                theme: { dark: 'github-dark-dimmed', light: 'github-light' },
                keepBackground: false,
                defaultLang: 'plaintext',
              },
            ],
          ],
        },
      }}
    />
  )
}
