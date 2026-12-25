import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github, Globe, Rss } from 'lucide-react'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: 'About',
  description: '개발자 소개 페이지',
}

const PRINCIPLES = [
  {
    index: '01',
    text: '재현 가능한 문제 정의와 회귀 테스트를 변경의 출발점으로 삼습니다.',
  },
  {
    index: '02',
    text: '명확한 경계, 타입 안전성, 지속 상태로 실패해도 복구 가능한 도구를 만듭니다.',
  },
  {
    index: '03',
    text: '자동화의 결과와 한계를 공개해 사람이 검증하고 개입할 수 있게 합니다.',
  },
] as const

const FOCUS_AREAS = [
  {
    code: 'F-01',
    title: '인용 가능한 리서치 도구',
    detail: 'MCP 기반 리서치 도구와 인용 가능한 에이전트 출력',
  },
  {
    code: 'F-02',
    title: '검증 기반 로컬 런타임',
    detail: '로컬 우선 연구 루프와 검증된 개선만 남기는 ratchet',
  },
  {
    code: 'F-03',
    title: '관찰 가능한 협업 계층',
    detail: 'tmux·파일 시스템 기반 멀티 에이전트 협업',
  },
  {
    code: 'F-04',
    title: '업스트림 엔지니어링',
    detail: '대규모 오픈소스의 테스트·릴리스·문서 워크플로우',
  },
] as const

const CRAFT_DOMAINS = [
  {
    index: '01',
    title: 'Agent & Tooling',
    items: [
      'Model Context Protocol, CLI, stdio·HTTP transport',
      'TypeScript / Node.js, Go, Rust, Python, Swift',
      '상태 지속성, 복구 모델, 구조화된 관찰 가능성',
    ],
  },
  {
    index: '02',
    title: 'Tooling & Ops',
    items: [
      'Vitest, node:test, Go race detector, Playwright',
      'GitHub Actions, npm, MCP Registry, Docker',
      '재현 → 최소 수정 → 회귀 테스트 → 전체 검증',
    ],
  },
  {
    index: '03',
    title: '콘텐츠 & 커뮤니티',
    items: [
      '스펙과 공식 문서를 근거로 한 기술 문서 수정',
      '검증 명령과 환경 한계를 포함한 PR 설명',
      'AI 보조 사용을 공개하는 투명한 기여 방식',
    ],
  },
  {
    index: '04',
    title: '관심사',
    items: [
      '신뢰할 수 있는 에이전트 런타임과 평가',
      '개발자 경험, 테스트 속도, 릴리스 자동화',
      '접근성·웹 표준·타입 안전성',
    ],
  },
] as const

const CHANNELS = [
  {
    name: 'GitHub',
    handle: '@coyaSONG',
    description: '오픈소스 도구와 병합된 PR 기록',
    href: siteConfig.links.github,
    icon: Github,
  },
  {
    name: 'RSS',
    handle: '/feed.xml',
    description: '기술 아티클과 주간 AI 브리핑 구독',
    href: `${siteConfig.url}/feed.xml`,
    icon: Rss,
  },
  {
    name: 'Blog',
    handle: 'coyasong.dev',
    description: 'AI 에이전트·도구 엔지니어링 아카이브',
    href: siteConfig.url,
    icon: Globe,
  },
] as const

export default function AboutPage() {
  return (
    <div className="editorial-container pt-12 sm:pt-16 pb-4 space-y-16 sm:space-y-24">
      {/* Monograph Masthead */}
      <header className="animate-fade-in border-b border-border-subtle pb-12 sm:pb-14">
        <p className="editorial-eyebrow mb-4">
          Profile · Engineering Monograph
        </p>

        <h1 className="text-3xl/[1.22] sm:text-4xl/[1.22] lg:text-[2.65rem]/[1.2] font-bold tracking-[-0.03em] text-ink-primary">
          coyaSONG
        </h1>

        <p className="mt-2 font-serif text-xl/[1.35] sm:text-2xl/[1.35] italic text-ink-secondary">
          AI Tooling &amp; Open Source Engineer
        </p>

        <p className="mt-6 max-w-[64ch] text-base/[1.78] sm:text-lg/[1.78] text-ink-secondary">
          신뢰할 수 있는 AI 에이전트와 개발자 도구를 만들고,
          TypeScript·Go·Rust·Python·Swift 생태계의 오픈소스에 테스트와 검증
          근거를 갖춘 개선을 기여합니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-1.5 text-ink-primary underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-sm"
          >
            <span>대표 프로젝트 &amp; 업스트림 기여 보기</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </Link>
          <Link
            href="/posts"
            className="group inline-flex items-center gap-1.5 text-ink-secondary transition-colors duration-150 hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-sm"
          >
            <span>전체 글 아카이브</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-primary"
              aria-hidden="true"
            />
          </Link>
        </div>
      </header>

      {/* 01 · Engineering Philosophy */}
      <section
        aria-labelledby="philosophy-heading"
        className="grid gap-6 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-4">
          <p className="editorial-eyebrow mb-1.5">01 / Philosophy</p>
          <h2
            id="philosophy-heading"
            className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
          >
            지향점
          </h2>
          <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted">
            모든 변경과 도구 설계에 일관되게 적용하는 작업 원칙입니다.
          </p>
        </div>

        <div className="md:col-span-8">
          <ol className="border-y border-border-subtle divide-y divide-border-subtle">
            {PRINCIPLES.map((principle) => (
              <li
                key={principle.index}
                className="flex items-baseline gap-4 py-5 sm:gap-6 sm:py-6"
              >
                <span className="font-mono text-xs font-medium text-accent tabular-nums shrink-0">
                  {principle.index}
                </span>
                <p className="text-base leading-[1.72] text-ink-primary">
                  {principle.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 02 · Current Focus */}
      <section
        aria-labelledby="focus-heading"
        className="grid gap-6 border-t border-border-subtle pt-12 sm:pt-16 md:grid-cols-12 md:gap-10"
      >
        <div className="md:col-span-4">
          <p className="editorial-eyebrow mb-1.5">02 / Current Focus</p>
          <h2
            id="focus-heading"
            className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
          >
            최근 집중하는 것
          </h2>
          <p className="mt-2.5 text-sm leading-[1.68] text-ink-muted">
            실제 개발 워크플로우에서 검증 가능한 에이전트 도구와 협업 구조를
            탐구합니다.
          </p>
        </div>

        <div className="md:col-span-8 grid gap-x-8 gap-y-7 sm:grid-cols-2">
          {FOCUS_AREAS.map((area) => (
            <div
              key={area.code}
              className="border-t border-border-subtle pt-4"
            >
              <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted tabular-nums">
                {area.code}
              </p>
              <h3 className="mt-2 text-base font-semibold leading-[1.38] tracking-[-0.015em] text-ink-primary">
                {area.title}
              </h3>
              <p className="mt-1.5 text-sm sm:text-[15px] leading-[1.68] text-ink-secondary">
                {area.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 03 · Technical Craft Stack (Typographic Specification Ledger) */}
      <section
        aria-labelledby="stack-heading"
        className="border-t border-border-subtle pt-12 sm:pt-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-eyebrow mb-1.5">03 / Technical Craft</p>
            <h2
              id="stack-heading"
              className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
            >
              기술 스택
            </h2>
          </div>
          <p className="text-sm text-ink-muted">
            언어·런타임·검증·기여 방식 전반의 실무 도구와 기준
          </p>
        </div>

        <div className="border-y border-border-subtle divide-y divide-border-subtle">
          {CRAFT_DOMAINS.map((domain) => (
            <div
              key={domain.title}
              className="grid gap-4 py-6 sm:py-7 md:grid-cols-12 md:gap-10"
            >
              <div className="flex items-baseline gap-3 md:col-span-4">
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {domain.index}
                </span>
                <h3 className="text-base font-semibold tracking-[-0.015em] text-ink-primary">
                  {domain.title}
                </h3>
              </div>

              <ul className="space-y-2.5 md:col-span-8">
                {domain.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 text-sm sm:text-[15px] leading-[1.68] text-ink-secondary"
                  >
                    <span
                      className="font-mono text-xs text-border-strong select-none"
                      aria-hidden="true"
                    >
                      —
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 04 · Contact & Channels Strip */}
      <section
        aria-labelledby="channels-heading"
        className="border-t border-border-subtle pt-12 sm:pt-16"
      >
        <div className="mb-8">
          <p className="editorial-eyebrow mb-1.5">04 / Channels</p>
          <h2
            id="channels-heading"
            className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
          >
            연락 및 팔로우
          </h2>
        </div>

        <div className="grid grid-cols-1 border-y border-border-subtle divide-y divide-border-subtle sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {CHANNELS.map((channel) => {
            const Icon = channel.icon
            return (
              <a
                key={channel.name}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-4 px-3 py-6 transition-colors duration-150 hover:bg-surface-subtle/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:px-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 editorial-eyebrow">
                    <Icon
                      className="h-3.5 w-3.5 text-ink-muted transition-colors duration-150 group-hover:text-accent"
                      aria-hidden="true"
                    />
                    <span>{channel.name}</span>
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <p className="font-mono text-base font-medium tracking-[-0.015em] text-ink-primary transition-colors duration-150 group-hover:text-accent">
                    {channel.handle}
                  </p>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-ink-muted">
                    {channel.description}
                  </p>
                </div>
              </a>
            )
          })}
        </div>
      </section>
    </div>
  )
}
