import Link from 'next/link'
import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import { ko } from 'date-fns/locale'
import { ArrowLeft } from 'lucide-react'
import { allPosts } from '@/lib/posts'
import { getViewCount } from '@/lib/views'
import type { Post } from '@/types/post'
import { siteConfig } from '@/config/site'
import { getRelatedPosts } from '@/utils/posts'
import { extractHeadings } from '@/utils/toc'
import { serializeJsonForHtml } from '@/utils/serialization'
import ReadingProgress from '@/components/common/ReadingProgress'
import SocialShare from '@/components/common/SocialShare'
import { Comments } from '@/components/common/Comments'
import { ViewCount } from '@/components/ViewCount'
import TableOfContents from '@/components/TableOfContents'
import RelatedPosts from '@/components/RelatedPosts'
import { MDXContent } from '@/components/mdx/MDXContent'

type Props = {
  params: Promise<{
    slug: string
  }>
}

export async function generateStaticParams() {
  return (allPosts as Post[]).map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props) {
  const resolvedParams = await params
  const post = (allPosts as Post[]).find((p) => p.slug === resolvedParams.slug)
  if (!post) return {}

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
  const postUrl = `${siteUrl}/posts/${post.slug}`
  const ogImage = `${siteUrl}/og?title=${encodeURIComponent(post.title)}&description=${encodeURIComponent(post.description)}`

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      type: 'article',
      locale: 'ko_KR',
      url: postUrl,
      title: post.title,
      description: post.description,
      siteName: 'coyaSONG',
      publishedTime: post.date,
      authors: [post.author?.name ?? 'coyaSONG'],
      tags: post.tags,
      images: [ogImage],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  }
}

export default async function PostPage({ params }: Props) {
  const resolvedParams = await params
  const post = (allPosts as Post[]).find((p) => p.slug === resolvedParams.slug)

  if (!post) notFound()

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
  const postUrl = `${siteUrl}/posts/${post.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: {
      '@type': 'Person',
      name: post.author?.name ?? 'coyaSONG',
    },
    publisher: {
      '@type': 'Organization',
      name: 'coyaSONG',
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/logo.png`,
      },
    },
    url: postUrl,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': postUrl,
    },
    keywords: post.tags?.join(', '),
  }

  const relatedPosts = getRelatedPosts(post, allPosts as Post[], 3)
  const tocItems = extractHeadings(post.body.raw)
  const initialViews = await getViewCount(post.slug)

  const publishedDateShort = format(parseISO(post.date), 'yyyy.MM.dd')
  const publishedDateLong = format(parseISO(post.date), 'PPP', { locale: ko })
  const updatedDateShort =
    post.updated && post.updated !== post.date
      ? format(parseISO(post.updated), 'yyyy.MM.dd')
      : null
  const formatLabel =
    post.format === 'deep-dive'
      ? '심층 분석'
      : post.format === 'brief'
        ? '브리핑'
        : null

  return (
    <>
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonForHtml(jsonLd) }}
      />

      <article className="editorial-container pt-8 pb-20 sm:pt-12 sm:pb-24">
        <nav aria-label="브레드크럼" className="mb-8">
          <Link
            href="/posts"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors duration-150 hover:text-ink-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>글 목록</span>
          </Link>
        </nav>

        <header className="max-w-[72ch] border-b border-border-subtle pb-8 sm:pb-10 animate-fade-in">
          {(post.category || formatLabel) && (
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              {post.category && (
                <Link
                  href={`/posts?category=${encodeURIComponent(post.category)}`}
                  className="editorial-eyebrow text-accent transition-colors hover:text-accent-hover"
                >
                  {post.category}
                </Link>
              )}
              {post.category && formatLabel && (
                <span className="text-xs text-border-strong" aria-hidden="true">
                  /
                </span>
              )}
              {formatLabel && (
                <span
                  className={
                    post.format === 'deep-dive'
                      ? 'editorial-tag-accent'
                      : 'editorial-tag'
                  }
                >
                  {formatLabel}
                </span>
              )}
            </div>
          )}

          <h1 className="text-3xl/[1.24] font-bold tracking-[-0.03em] text-ink-primary sm:text-4xl/[1.22] lg:text-[2.65rem]/[1.22]">
            {post.title}
          </h1>

          {post.description && (
            <p className="mt-4 text-lg leading-[1.68] text-ink-secondary sm:text-[1.15rem]">
              {post.description}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-ink-muted tabular-nums">
            <time dateTime={post.date} title={publishedDateLong}>
              {publishedDateShort}
            </time>

            {updatedDateShort && (
              <>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span>
                  업데이트 <time dateTime={post.updated}>{updatedDateShort}</time>
                </span>
              </>
            )}

            {post.readingTime > 0 && (
              <>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span>{post.readingTime}분 읽기</span>
              </>
            )}

            {post.author?.name && (
              <>
                <span className="text-border-strong" aria-hidden="true">
                  ·
                </span>
                <span>{post.author.name}</span>
              </>
            )}

            <ViewCount
              slug={post.slug}
              initialViews={initialViews}
              className="pl-1"
            />
          </div>

          {post.tags && post.tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-1.5" aria-label="태그">
              {post.tags.map((tag) => (
                <span key={tag} className="editorial-tag">
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </header>

        <div
          className={`mt-8 sm:mt-12 ${
            tocItems.length > 0
              ? 'lg:grid lg:grid-cols-[minmax(0,68ch)_240px] lg:items-start lg:justify-between lg:gap-12 xl:gap-16'
              : 'max-w-reading'
          }`}
        >
          <div className="min-w-0 max-w-reading">
            {tocItems.length > 0 && (
              <div className="mb-8 lg:hidden">
                <TableOfContents items={tocItems} variant="inline" />
              </div>
            )}

            <div className="prose dark:prose-invert max-w-none">
              <MDXContent source={post.body.raw} />
            </div>

            <div className="mt-14">
              <SocialShare
                title={post.title}
                url={postUrl}
                description={post.description}
              />
            </div>

            <RelatedPosts posts={relatedPosts} />

            <Comments />
          </div>

          {tocItems.length > 0 && (
            <aside className="hidden lg:block lg:sticky lg:top-24">
              <TableOfContents items={tocItems} variant="sidebar" />
            </aside>
          )}
        </div>
      </article>
    </>
  )
}
