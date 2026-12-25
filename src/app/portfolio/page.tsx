import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Portfolio',
  description: 'coyaSONG의 AI 에이전트 도구와 검증된 오픈소스 기여 포트폴리오',
}

interface ProjectCaseStudy {
  index: string
  category: string
  name: string
  repoSlug: string
  description: string
  proof: string
  stack: readonly string[]
  repository: string
  action: string
}

interface UpstreamContribution {
  index: string
  project: string
  refLabel: string
  result: string
  validation: string
  metric: string
  url: string
}

const DOSSIER_LEDGER = [
  {
    value: '03',
    label: '공개 AI 에이전트·협업 도구',
    detail: 'MCP · Local-First Runtime · Go CLI',
  },
  {
    value: '04',
    label: '검증된 업스트림 오픈소스',
    detail: 'Effect · Quicktype · Kopia · MDN',
  },
  {
    value: '6,449',
    label: '단일 업스트림 PR 최대 CI 검증',
    detail: '재현 사례 · 회귀 테스트 · 실행 명령 기록',
  },
] as const

const projects: readonly ProjectCaseStudy[] = [
  {
    index: '01',
    category: 'MCP Server',
    name: 'YouTube Research MCP',
    repoSlug: 'coyaSONG/youtube-mcp-server',
    description:
      '영상 URL을 타임스탬프와 원문 링크가 포함된 인용 가능한 연구 근거로 바꾸는 MCP 서버',
    proof:
      'API 키 없는 자막 연구, 2–5개 영상 비교, stdio·Streamable HTTP, npm·MCPB 배포',
    stack: ['TypeScript', 'MCP', 'Node.js', 'Docker'],
    repository: 'https://github.com/coyaSONG/youtube-mcp-server',
    action: 'npm 패키지와 1-click bundle 제공',
  },
  {
    index: '02',
    category: 'Local-First Runtime',
    name: 'ralph-research',
    repoSlug: 'coyaSONG/ralph-research',
    description:
      '실제 산출물을 반복 개선하고 신뢰할 수 있는 평가를 통과한 후보만 frontier로 승격하는 로컬 우선 런타임',
    proof:
      '지속 가능한 run·decision·frontier 상태, 중단 복구, CLI와 stdio MCP의 공통 서비스 계층',
    stack: ['TypeScript', 'CLI', 'MCP', 'Vitest'],
    repository: 'https://github.com/coyaSONG/ralph-research',
    action: 'writing·code 데모를 자격 증명 없이 실행',
  },
  {
    index: '03',
    category: 'Multi-Agent CLI',
    name: 'tmuxicate',
    repoSlug: 'coyaSONG/tmuxicate',
    description:
      '여러 코딩 에이전트에 pane·mailbox·task workflow를 제공하는 관찰 가능한 tmux 협업 CLI',
    proof:
      '원자적 파일 mailbox, 명시적 receipt 상태, delivery retry, coordinator·review·blocker 흐름',
    stack: ['Go', 'tmux', 'Filesystem', 'Cobra'],
    repository: 'https://github.com/coyaSONG/tmuxicate',
    action: '모델 공급자와 분리된 로컬 협업 계층',
  },
]

const contributions: readonly UpstreamContribution[] = [
  {
    index: '01',
    project: 'Effect',
    refLabel: 'PR #6416',
    result:
      'Schema 기반 record property test가 수집 단계에서 실패하던 버그를 고치고 회귀 테스트를 추가',
    validation: '패키지 테스트 34개 통과, check·lint 통과',
    metric: '34 tests pass',
    url: 'https://github.com/Effect-TS/effect/pull/6416',
  },
  {
    index: '02',
    project: 'Quicktype',
    refLabel: 'PR #2947',
    result:
      'Swift 생성기에 호환성을 유지하는 opt-in final class 옵션을 추가',
    validation: '단위 테스트 130개와 Swift fixture 241개 통과',
    metric: '130 unit · 241 fixtures',
    url: 'https://github.com/glideapps/quicktype/pull/2947',
  },
  {
    index: '03',
    project: 'Kopia',
    refLabel: 'Merged PRs',
    result:
      'cachefs와 list cache의 문자열 로그를 검색 가능한 구조화 로그로 전환',
    validation: 'Go CI 테스트 6,449개 통과, 109개 skip',
    metric: '6,449 Go CI pass',
    url: 'https://github.com/kopia/kopia/pulls?q=is%3Apr+author%3AcoyaSONG+is%3Amerged',
  },
  {
    index: '04',
    project: 'MDN Content',
    refLabel: '3 PRs Merged',
    result:
      'ARIA range role, MP4 Opus codec string, colspan 상한 설명을 표준 문서에 맞게 수정',
    validation:
      '공식 스펙 근거와 저장소 pre-commit 검증을 포함한 3개 PR 병합',
    metric: '3 PRs · spec verified',
    url: 'https://github.com/mdn/content/pulls?q=is%3Apr+author%3AcoyaSONG+is%3Amerged',
  },
]

const workingAgreements = [
  {
    index: '01',
    label: 'Reproduce First',
    body: '문제를 먼저 재현하고 실패를 설명하는 최소 사례를 남깁니다.',
  },
  {
    index: '02',
    label: 'Native Verification',
    body: '해당 저장소의 lint·typecheck·test·build를 기준으로 검증합니다.',
  },
  {
    index: '03',
    label: 'Full Disclosure',
    body: 'AI 보조 사용과 실행하지 못한 검증은 PR에 명확히 공개합니다.',
  },
] as const

export default function PortfolioPage() {
  return (
    <div className="editorial-container pt-12 sm:pt-16 pb-4 space-y-16 sm:space-y-24">
      {/* Dossier Masthead */}
      <header className="animate-fade-in">
        <p className="editorial-eyebrow mb-4">
          Engineering Dossier · Selected Work
        </p>

        <h1 className="max-w-4xl text-3xl/[1.22] sm:text-4xl/[1.22] lg:text-[2.65rem]/[1.2] font-bold tracking-[-0.03em] text-ink-primary">
          신뢰할 수 있는 도구를 만들고,
          <span className="block mt-1 text-ink-secondary">
            검증 가능한 변경을 기여합니다.
          </span>
        </h1>

        <p className="mt-6 max-w-[64ch] text-base/[1.78] sm:text-lg/[1.78] text-ink-secondary">
          AI 에이전트가 실제 개발 흐름에서 유용하려면 결과뿐 아니라 근거, 상태,
          실패 방식까지 확인할 수 있어야 합니다. 직접 만드는 프로젝트와 오픈소스
          기여 모두 같은 원칙으로 접근합니다.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/coyaSONG"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-md border border-transparent bg-ink-primary px-4 text-sm font-medium text-ink-inverted transition-all duration-150 hover:opacity-90 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub 보기</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 opacity-75 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </a>

          <Link
            href="/posts/open-source-contribution-playbook"
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-md border border-border-strong bg-transparent px-4 text-sm font-medium text-ink-primary transition-colors duration-150 hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface-base"
          >
            <span>기여 사례 읽기</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-ink-primary"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Tabular Dossier Ledger */}
        <dl className="mt-12 grid grid-cols-1 gap-y-6 border-y border-border-subtle py-6 sm:grid-cols-3 sm:divide-x sm:divide-border-subtle">
          {DOSSIER_LEDGER.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? 'sm:pr-6' : 'sm:px-6 last:sm:pr-0'}
            >
              <dt className="editorial-eyebrow">{item.label}</dt>
              <dd className="mt-2 font-serif text-3xl font-medium tracking-[-0.02em] text-ink-primary tabular-nums">
                {item.value}
              </dd>
              <dd className="mt-1 font-mono text-xs text-ink-muted">
                {item.detail}
              </dd>
            </div>
          ))}
        </dl>
      </header>

      {/* 01 · Selected Systems & Tools */}
      <section aria-labelledby="projects-heading">
        <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="editorial-eyebrow mb-1.5">01 / Systems &amp; Tools</p>
            <h2
              id="projects-heading"
              className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
            >
              대표 프로젝트
            </h2>
          </div>
          <p className="text-sm text-ink-muted">
            설치 가능하고, 테스트되며, 공개적으로 검토할 수 있습니다.
          </p>
        </div>

        <div className="border-y border-border-subtle divide-y divide-border-subtle">
          {projects.map((project) => (
            <article
              key={project.name}
              className="group px-2 py-8 transition-colors duration-200 hover:bg-surface-subtle/50 sm:px-4 sm:py-10"
            >
              <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
                {/* Left Index & Identity Column */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-serif text-2xl/none sm:text-3xl/none italic font-normal text-accent tabular-nums">
                        {project.index}
                      </span>
                      <span className="editorial-eyebrow">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="mt-3 text-xl/[1.28] sm:text-2xl/[1.28] font-bold tracking-[-0.025em] text-ink-primary">
                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-baseline gap-1.5 transition-colors duration-150 group-hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-sm"
                      >
                        <span>{project.name}</span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 self-center text-ink-muted transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </h3>

                    <p className="mt-1.5 font-mono text-xs text-ink-muted">
                      {project.repoSlug}
                    </p>
                  </div>

                  <ul
                    className="flex flex-wrap gap-1.5"
                    aria-label={`${project.name} 기술 스택`}
                  >
                    {project.stack.map((item) => (
                      <li key={item} className="editorial-tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Problem -> Architecture -> Delivery Strip */}
                <div className="lg:col-span-8 flex flex-col justify-between">
                  <div>
                    <p className="editorial-eyebrow mb-2">Problem &amp; Role</p>
                    <p className="text-base sm:text-[17px] font-medium leading-[1.68] text-ink-primary">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 grid gap-5 border-t border-border-subtle pt-5 sm:grid-cols-2 sm:gap-8">
                    <div>
                      <p className="editorial-eyebrow mb-1.5">
                        Architecture &amp; Proof
                      </p>
                      <p className="text-sm leading-[1.7] text-ink-secondary">
                        {project.proof}
                      </p>
                    </div>

                    <div className="flex flex-col justify-between gap-3">
                      <div>
                        <p className="editorial-eyebrow mb-1.5">
                          Distribution &amp; Readiness
                        </p>
                        <p className="text-sm leading-[1.7] text-ink-secondary">
                          {project.action}
                        </p>
                      </div>

                      <a
                        href={project.repository}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub 저장소 열기`}
                        className="inline-flex w-fit items-center gap-1 font-mono text-xs font-medium text-ink-primary transition-colors duration-150 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-sm"
                      >
                        <span>Inspect Repository</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02 · Verified Upstream Contributions */}
      <section aria-labelledby="contributions-heading">
        <div className="mb-8 max-w-3xl">
          <p className="editorial-eyebrow mb-1.5">02 / Verified Upstream</p>
          <h2
            id="contributions-heading"
            className="text-2xl font-bold leading-[1.3] tracking-[-0.025em] text-ink-primary"
          >
            병합된 오픈소스 기여
          </h2>
          <p className="mt-3 text-[15px]/[1.72] sm:text-base/[1.72] text-ink-secondary">
            저장소의 규칙을 먼저 읽고, 변경 범위를 좁힌 뒤, 회귀 테스트와
            프로젝트 고유 검증 명령으로 결과를 증명합니다.
          </p>
        </div>

        {/* Desktop Ledger Column Headers */}
        <div
          className="hidden md:grid md:grid-cols-12 md:gap-6 border-t border-border-strong pb-2.5 pt-3 md:px-4"
          aria-hidden="true"
        >
          <span className="editorial-eyebrow md:col-span-3">Repository</span>
          <span className="editorial-eyebrow md:col-span-5">
            Change &amp; Scope
          </span>
          <span className="editorial-eyebrow md:col-span-3">
            Verified Evidence
          </span>
          <span className="editorial-eyebrow md:col-span-1 text-right">PR</span>
        </div>

        <div className="border-y border-border-subtle divide-y divide-border-subtle">
          {contributions.map((contribution) => (
            <a
              key={contribution.project}
              href={contribution.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-1 gap-3 px-2 py-5 transition-colors duration-150 hover:bg-surface-subtle/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent md:grid-cols-12 md:items-start md:gap-6 md:px-4 md:py-6"
            >
              {/* Repository & Reference */}
              <div className="flex items-baseline justify-between gap-3 md:col-span-3 md:block">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-ink-muted tabular-nums">
                    {contribution.index}
                  </span>
                  <h3 className="text-base font-semibold tracking-[-0.015em] text-ink-primary transition-colors duration-150 group-hover:text-accent">
                    {contribution.project}
                  </h3>
                </div>
                <p className="font-mono text-xs text-ink-muted tabular-nums md:mt-1 md:pl-7">
                  {contribution.refLabel}
                </p>
              </div>

              {/* Change Summary */}
              <div className="md:col-span-5">
                <p className="text-sm sm:text-[15px] leading-[1.68] text-ink-primary">
                  {contribution.result}
                </p>
              </div>

              {/* Verification Evidence */}
              <div className="md:col-span-3">
                <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-semantic-success tabular-nums">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-semantic-success"
                    aria-hidden="true"
                  />
                  <span>{contribution.metric}</span>
                </p>
                <p className="mt-1 text-xs sm:text-[13px] leading-[1.6] text-ink-muted tabular-nums">
                  {contribution.validation}
                </p>
              </div>

              {/* Link Indicator */}
              <div className="hidden md:col-span-1 md:flex md:justify-end md:pt-0.5">
                <ArrowUpRight
                  className="h-4 w-4 text-ink-muted transition-all duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>

        <div className="mt-6">
          <a
            href="https://github.com/pulls?q=is%3Apr+author%3AcoyaSONG+is%3Amerged+-user%3AcoyaSONG"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary underline decoration-border-strong underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:rounded-sm"
          >
            <span>외부 프로젝트의 병합 PR 전체 보기</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-ink-muted transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>
        </div>
      </section>

      {/* 03 · Working Agreement Charter */}
      <section
        aria-labelledby="agreement-heading"
        className="rounded-lg border border-border-subtle bg-surface-subtle/60 px-6 py-8 sm:px-10 sm:py-12"
      >
        <div className="max-w-2xl">
          <p className="editorial-eyebrow text-accent">
            03 / Working Agreement
          </p>
          <h2
            id="agreement-heading"
            className="mt-2 text-2xl sm:text-[1.75rem] font-bold leading-[1.28] tracking-[-0.025em] text-ink-primary"
          >
            자동화는 투명하게, 검증은 저장소의 방식으로.
          </h2>
        </div>

        <ol className="mt-8 grid gap-6 md:grid-cols-3 md:gap-8">
          {workingAgreements.map((item) => (
            <li
              key={item.index}
              className="border-t border-border-strong/70 pt-4"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-xs font-medium text-accent tabular-nums">
                  {item.index}
                </span>
                <span className="editorial-eyebrow">{item.label}</span>
              </div>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.7] text-ink-secondary">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  )
}
