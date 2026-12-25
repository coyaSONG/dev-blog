'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { RotateCcw, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/common/Button'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Application error:', error)
  }, [error])

  return (
    <section className="editorial-container-narrow flex min-h-[68vh] items-center py-20">
      <div className="w-full border-y border-border-subtle py-12 sm:py-16">
        <p className="editorial-eyebrow mb-3 text-semantic-error">
          Runtime Error
        </p>
        <h1 className="text-3xl/[1.25] sm:text-4xl/[1.22] font-bold tracking-[-0.03em] text-ink-primary">
          일시적인 오류가 발생했습니다
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink-secondary">
          페이지를 렌더링하는 중 예상치 못한 문제가 발생했습니다. 잠시 후 다시 시도하거나 홈으로 이동해 주세요.
        </p>

        <div className="mt-6 rounded-lg border border-border-subtle border-l-2 border-l-semantic-error bg-surface-subtle p-4">
          <p className="font-mono text-xs leading-relaxed text-ink-primary break-all">
            {error.message || '알 수 없는 오류가 발생했습니다.'}
          </p>
          {error.digest && (
            <p className="mt-2 font-mono text-[11px] text-ink-muted tabular-nums">
              Error ID: {error.digest}
            </p>
          )}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button onClick={reset} variant="primary" size="lg">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>다시 시도</span>
          </Button>
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-border-strong bg-transparent px-5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>홈으로 돌아가기</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
