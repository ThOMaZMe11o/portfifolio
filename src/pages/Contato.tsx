import { useState, type ReactNode } from 'react'
import { ArrowUpRightIcon, CheckIcon, CopyIcon, GithubIcon, LinkedinIcon, MailIcon } from '../components/Icons.tsx'
import { Container, Eyebrow } from '../components/ui.tsx'
import { contact } from '../data/portfolio.ts'

function Contato() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${contact.email}`
    }
  }

  return (
    <section className="relative overflow-hidden">
      <div className="bg-grid pointer-events-none absolute inset-0" aria-hidden />
      <div
        className="pointer-events-none absolute -bottom-40 -left-40 size-[520px] rounded-full bg-accent/20 blur-[120px]"
        aria-hidden
      />

      <Container className="relative pt-16 pb-8 sm:pt-28">
        <Eyebrow index="05">Contato</Eyebrow>
        <h1 className="mt-6 font-display text-[clamp(2.75rem,8vw,6rem)] leading-[0.95] font-bold tracking-tighter text-balance">
          Vamos conversar<span className="text-accent">?</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-pretty text-muted">
          Aberto a oportunidades de estágio, projetos e parcerias. Respondo pelo e-mail ou LinkedIn.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`mailto:${contact.email}`}
            className="font-display text-xl font-semibold tracking-tight break-all underline decoration-accent decoration-2 underline-offset-[6px] transition-colors hover:text-accent-ink sm:text-3xl"
          >
            {contact.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium transition hover:border-ink sm:self-auto"
          >
            {copied ? <CheckIcon /> : <CopyIcon />}
            <span aria-live="polite">{copied ? 'Copiado!' : 'Copiar'}</span>
          </button>
        </div>

        <ul className="mt-16 grid gap-4 md:grid-cols-3">
          <ContactCard href={contact.linkedin} label="LinkedIn" value={displayUrl(contact.linkedin)}>
            <LinkedinIcon />
          </ContactCard>
          <ContactCard href={contact.github} label="GitHub" value={displayUrl(contact.github)}>
            <GithubIcon />
          </ContactCard>
          <ContactCard href={`mailto:${contact.email}`} label="E-mail" value={contact.email}>
            <MailIcon />
          </ContactCard>
        </ul>
      </Container>
    </section>
  )
}

function displayUrl(url: string) {
  return url.replace(/^https?:\/\/(www\.)?/, '')
}

function ContactCard({ href, label, value, children }: { href: string; label: string; value: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <li>
      <a
        href={href}
        {...(external && { target: '_blank', rel: 'noreferrer' })}
        className="group flex h-full flex-col rounded-3xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-ink/40"
      >
        <span className="flex items-center justify-between">
          <span className="grid size-11 place-items-center rounded-2xl bg-ink text-paper transition-colors group-hover:bg-accent group-hover:text-[#17161b]">
            {children}
          </span>
          <ArrowUpRightIcon className="size-5 text-muted transition group-hover:text-ink" />
        </span>
        <span className="mt-8 font-display text-xl font-semibold tracking-tight">{label}</span>
        <span className="mt-1 truncate text-sm text-muted">{value}</span>
      </a>
    </li>
  )
}

export default Contato
