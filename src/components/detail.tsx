import type { ReactNode } from 'react'
import { Link } from 'react-router'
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
