'use client'

import { Check, Link as LinkIcon, Share2 } from 'lucide-react'
import { useState } from 'react'

interface SocialShareProps {
  title: string
  url?: string
  description?: string
}

export default function SocialShare({ title, url, description }: SocialShareProps) {
  const [copied, setCopied] = useState(false)

  const getCurrentUrl = () =>
    !url || url.includes('localhost') ? window.location.href : url

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(getCurrentUrl())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleShare = (platform: 'x' | 'linkedin' | 'facebook') => {
    const encodedUrl = encodeURIComponent(getCurrentUrl())
    const encodedTitle = encodeURIComponent(title)
    const encodedDescription = encodeURIComponent(description || '')
    const shareLinks = {
      x: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}&description=${encodedDescription}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    }
    window.open(shareLinks[platform], 'share-dialog', 'width=600,height=420')
  }

  const actionButtonClass =
    'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:bg-surface-subtle hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent'

  return (
    <div
      className="flex flex-wrap items-center justify-between gap-3 border-y border-border-subtle py-3"
      aria-label="글 공유하기"
    >
      <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted">
        <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Share</span>
      </div>

      <div className="flex flex-wrap items-center gap-1">
        <button
          type="button"
          onClick={() => handleShare('x')}
          className={actionButtonClass}
          aria-label="X에 공유"
        >
          <span className="font-mono text-[11px]">X</span>
        </button>

        <button
          type="button"
          onClick={() => handleShare('linkedin')}
          className={actionButtonClass}
          aria-label="LinkedIn에 공유"
        >
          <span>LinkedIn</span>
        </button>

        <button
          type="button"
          onClick={() => handleShare('facebook')}
          className={actionButtonClass}
          aria-label="Facebook에 공유"
        >
          <span>Facebook</span>
        </button>

        <span className="mx-1 h-3.5 w-px bg-border-subtle" aria-hidden="true" />

        <button
          type="button"
          onClick={handleCopyLink}
          className={`${actionButtonClass} ${
            copied ? 'text-accent hover:text-accent' : ''
          }`}
          aria-label={copied ? '링크 복사 완료' : '링크 복사'}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>복사됨</span>
            </>
          ) : (
            <>
              <LinkIcon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>링크 복사</span>
            </>
          )}
        </button>
      </div>
    </div>
  )
}
