import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="editorial-container-narrow flex min-h-[68vh] items-center py-20">
      <div className="w-full border-y border-border-subtle py-12 sm:py-16">
        <p className="editorial-eyebrow mb-4 text-accent">Error 404</p>
        <p
          aria-hidden="true"
          className="font-serif text-7xl sm:text-8xl font-normal leading-none tracking-[-0.04em] text-ink-primary tabular-nums"
        >
          404
        </p>
        <h1 className="mt-6 text-2xl/[1.3] sm:text-3xl/[1.28] font-bold tracking-[-0.025em] text-ink-primary">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-secondary">
          요청하신 페이지가 존재하지 않거나 주소가 변경되었습니다. 홈으로 돌아가거나 전체 아카이브에서 글을 찾아보실 수 있습니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-md bg-ink-primary px-5 text-sm font-medium text-ink-inverted transition-opacity duration-150 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>홈으로 돌아가기</span>
          </Link>
          <Link
            href="/posts"
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border-strong bg-transparent px-5 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <span>글 목록 보기</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
