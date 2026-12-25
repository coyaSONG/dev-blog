'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { LanguageIcon } from './LanguageIcon'

interface CodeBlockProps extends React.HTMLAttributes<HTMLPreElement> {
  children?: React.ReactNode
  raw?: string
  'data-language'?: string
  'data-title'?: string
}

export function CodeBlock({
  children,
  className,
  raw,
  style,
  'data-language': dataLanguage,
  'data-title': dataTitle,
  ...props
}: CodeBlockProps) {
  const [isCopied, setIsCopied] = useState(false)
  const preRef = useRef<HTMLPreElement>(null)
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const language =
    dataLanguage ||
    className?.match(/language-([\w-]+)/)?.[1] ||
    'plaintext'

  const copyToClipboard = async () => {
    const text = raw ?? preRef.current?.textContent ?? ''
    if (!text) return

    try {
      await navigator.clipboard.writeText(text)
      setIsCopied(true)
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
      timerRef.current = window.setTimeout(() => {
        setIsCopied(false)
        timerRef.current = null
      }, 2000)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  const sanitizedStyle = style
    ? Object.fromEntries(
        Object.entries(style).filter(([key]) => key !== 'backgroundColor')
      )
    : undefined

  return (
    <div
      data-code-block=""
      className="not-prose group my-7 overflow-hidden rounded-lg border border-border-subtle bg-surface-code shadow-hairline"
    >
      <div className="flex items-center justify-between gap-3 border-b border-border-subtle bg-surface-code-header/85 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <LanguageIcon language={language} />
          {dataTitle && (
            <>
              <span className="h-3 w-px shrink-0 bg-border-strong" aria-hidden="true" />
              <span className="truncate font-mono text-[11px] text-ink-muted">
                {dataTitle}
              </span>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={copyToClipboard}
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1 focus-visible:ring-offset-surface-code-header ${
            isCopied
              ? 'border-accent/30 bg-accent/10 text-accent'
              : 'border-transparent text-ink-muted hover:border-border-subtle hover:bg-surface-elevated hover:text-ink-primary'
          }`}
          aria-label={isCopied ? '코드 복사 완료' : '코드 복사'}
        >
          <span className="relative flex h-3.5 w-3.5 items-center justify-center">
            <span
              className="absolute inset-0 flex items-center justify-center transition-all duration-200"
              style={{
                opacity: isCopied ? 1 : 0,
                transform: isCopied ? 'scale(1)' : 'scale(0.65)',
              }}
            >
              <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            </span>
            <span
              className="absolute inset-0 flex items-center justify-center transition-all duration-200"
              style={{
                opacity: isCopied ? 0 : 1,
                transform: isCopied ? 'scale(0.65)' : 'scale(1)',
              }}
            >
              <Copy className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            </span>
          </span>
          <span className="hidden sm:inline">{isCopied ? '복사됨' : '복사'}</span>
        </button>
      </div>

      <div className="overflow-x-auto px-4 py-4 scrollbar-thin">
        <pre
          ref={preRef}
          data-language={language}
          style={sanitizedStyle}
          className={`!m-0 !bg-transparent !p-0 font-mono text-[13.5px] leading-[1.72] text-ink-primary antialiased ${
            className || ''
          }`}
          {...props}
        >
          {children}
        </pre>
      </div>
    </div>
  )
}
