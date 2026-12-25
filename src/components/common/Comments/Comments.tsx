'use client'

import Giscus from '@giscus/react'
import { useTheme } from '@/components/common/ThemeProvider'

export function Comments() {
  const { theme } = useTheme()

  return (
    <section
      aria-labelledby="comments-heading"
      className="mt-16 border-t border-border-subtle pt-10"
    >
      <div className="mb-6">
        <p className="editorial-eyebrow mb-1.5">Discussion</p>
        <h2
          id="comments-heading"
          className="text-xl font-semibold tracking-[-0.02em] text-ink-primary"
        >
          댓글
        </h2>
      </div>
      <Giscus
        repo="coyaSONG/dev-blog"
        repoId="R_kgDONsXiQg"
        category="General"
        categoryId="DIC_kwDONsXiQs4Cx0U3"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="top"
        theme={theme === 'dark' ? 'noborder_dark' : 'noborder_light'}
        lang="ko"
        loading="lazy"
      />
    </section>
  )
}
