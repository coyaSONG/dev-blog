'use client'

import { useScrollProgress } from '@/hooks/useScrollProgress'

export default function ReadingProgress() {
  const progress = useScrollProgress()
  const clamped = Math.min(100, Math.max(0, progress))

  return (
    <div
      className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] bg-transparent"
      role="progressbar"
      aria-label={`읽기 진행률 ${Math.round(clamped)}%`}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full w-full origin-left bg-accent transition-opacity duration-200"
        style={{
          transform: `scaleX(${clamped / 100})`,
          opacity: clamped > 0.5 ? 1 : 0,
        }}
      />
    </div>
  )
}
