import type { ReactNode } from 'react'
import { Link } from 'react-router'
import type { AppliedSkill, Delivery, EvolutionStep } from '../data/portfolio.ts'
import { ArrowLeftIcon, ArrowRightIcon } from './Icons.tsx'
import { Container } from './ui.tsx'

/* Blocos compartilhados pelas páginas de detalhe (projeto e carreira). */

export function BackLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="group inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
    >
      <ArrowLeftIcon className="size-4 transition group-hover:-translate-x-0.5" />
      {children}
    </Link>
  )
}

export function Highlight({ label, accent = false, children }: { label: string; accent?: boolean; children: ReactNode }) {
  return (
    <div
      className={`rounded-3xl border p-6 sm:p-7 ${accent ? 'border-accent/30 bg-accent-soft' : 'border-line bg-surface'}`}
    >
      <p className={`font-mono text-xs tracking-[0.18em] uppercase ${accent ? 'text-accent-ink' : 'text-muted'}`}>
        {label}
      </p>
      <p className="mt-3 text-pretty">{children}</p>
    </div>
  )
}

export function Detail({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-4 font-display text-2xl font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export function List({ items, marker }: { items: string[]; marker?: string }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={item} className="flex gap-4 border-b border-line pb-3 last:border-0">
          <span className="w-6 shrink-0 font-mono text-sm text-accent-ink">
            {marker ?? String(index + 1).padStart(2, '0')}
          </span>
          <span className="text-pretty text-muted">{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Deliveries({ items }: { items: Delivery[] }) {
  return (
    <ol className="space-y-6">
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-4 border-b border-line pb-6 last:border-0 last:pb-0">
          <span className="w-6 shrink-0 pt-1 font-mono text-sm text-accent-ink" aria-hidden>
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-1.5 text-pretty text-muted">{item.description}</p>
            <p className="mt-3 text-pretty">
              <span className="font-semibold text-accent-ink">Resultado: </span>
              {item.result}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Timeline({ steps }: { steps: EvolutionStep[] }) {
  return (
    <ol className="ml-1.5 space-y-10 border-l border-line">
      {steps.map((step) => (
        <li key={step.stage} className="relative pl-7 sm:pl-9">
          <span className="absolute top-0.5 -left-1.5 size-3 rounded-full bg-accent ring-4 ring-paper" aria-hidden />
          <p className="font-mono text-xs tracking-[0.18em] text-muted uppercase">
            <span className="text-accent-ink">{step.stage}</span> · {step.period}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{step.title}</h3>
          <p className="mt-2 text-pretty text-muted">{step.description}</p>
          <p className="mt-4 rounded-2xl bg-accent-soft p-4 text-pretty">
            <span className="font-semibold text-accent-ink">O que aprendi: </span>
            {step.learning}
          </p>
        </li>
      ))}
    </ol>
  )
}

export function SkillCards({ skills }: { skills: AppliedSkill[] }) {
  return (
    <ul className="grid gap-4">
      {skills.map((skill) => (
        <li key={skill.name} className="rounded-3xl border border-line bg-surface p-6 sm:p-7">
          <h3 className="font-display text-xl font-semibold tracking-tight">{skill.name}</h3>
          <dl className="mt-4 space-y-4">
            <SkillRow label="Como usei">{skill.usage}</SkillRow>
            <SkillRow label="Resultado">{skill.result}</SkillRow>
            <SkillRow label="O que aprendi">{skill.learning}</SkillRow>
          </dl>
        </li>
      ))}
    </ul>
  )
}

function SkillRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-4">
      <dt className="text-sm font-semibold text-accent-ink sm:pt-0.5">{label}</dt>
      <dd className="text-pretty text-muted">{children}</dd>
    </div>
  )
}

export function Gallery({ images }: { images: { src: string; alt: string }[] }) {
  return (
    <div className={`grid gap-4 ${images.length > 1 ? 'sm:grid-cols-2' : ''}`}>
      {images.map((image) => (
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="w-full rounded-2xl border border-line"
        />
      ))}
    </div>
  )
}

export function MetaItem({ label, children, first = false }: { label: string; children: ReactNode; first?: boolean }) {
  return (
    <div className={first ? '' : 'border-t border-line pt-6'}>
      <dt className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{label}</dt>
      <dd className="mt-1.5 font-medium">{children}</dd>
    </div>
  )
}

export function NextLink({ to, label, title }: { to: string; label: string; title: string }) {
  return (
    <Container className="mt-20">
      <Link
        to={to}
        className="group flex items-center justify-between gap-6 rounded-3xl border border-line bg-surface p-7 transition-colors hover:border-ink/40 sm:p-9"
      >
        <span>
          <span className="font-mono text-xs tracking-[0.18em] text-muted uppercase">{label}</span>
          <span className="mt-2 block font-display text-2xl font-semibold tracking-tight sm:text-3xl">{title}</span>
        </span>
        <span className="grid size-12 shrink-0 place-items-center rounded-full bg-ink text-paper transition group-hover:bg-accent group-hover:text-[#17161b]">
          <ArrowRightIcon className="size-5" />
        </span>
      </Link>
    </Container>
  )
}
