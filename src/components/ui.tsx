import type { ReactNode } from 'react'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
}

export function Eyebrow({ index, children }: { index?: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs tracking-[0.18em] text-muted uppercase">
      {index && <span className="text-accent-ink">{index}</span>}
      {index && <span className="h-px w-8 bg-line" aria-hidden />}
      {children}
    </p>
  )
}

type PageHeaderProps = {
  index: string
  eyebrow: string
  title: string
  description?: string
  children?: ReactNode
}

export function PageHeader({ index, eyebrow, title, description, children }: PageHeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-line">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden />
      <Container className="relative pt-16 pb-12 sm:pt-24 sm:pb-16">
        <Eyebrow index={index}>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
          {title}
        </h1>
        {description && <p className="mt-5 max-w-2xl text-lg text-pretty text-muted">{description}</p>}
        {children}
      </Container>
    </header>
  )
}

export function Tag({ children, tone = 'default' }: { children: ReactNode; tone?: 'default' | 'accent' }) {
  const styles =
    tone === 'accent'
      ? 'border-transparent bg-accent-soft text-accent-ink'
      : 'border-line bg-surface text-ink/80'
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${styles}`}>
      {children}
    </span>
  )
}

export function SectionTitle({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      {aside}
    </div>
  )
}
