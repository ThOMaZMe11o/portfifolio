import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { navItems } from '../data/navigation.ts'
import { contact, profile } from '../data/portfolio.ts'
import { GithubIcon, LinkedinIcon, MailIcon } from './Icons.tsx'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-display text-2xl font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            {profile.course} · {profile.institution}
          </p>
          <div className="mt-5 flex gap-2">
            <SocialLink href={contact.linkedin} label="LinkedIn">
              <LinkedinIcon className="size-4" />
            </SocialLink>
            <SocialLink href={contact.github} label="GitHub">
              <GithubIcon className="size-4" />
            </SocialLink>
            <SocialLink href={`mailto:${contact.email}`} label="E-mail">
              <MailIcon className="size-4" />
            </SocialLink>
          </div>
        </div>

        <nav aria-label="Rodapé">
          <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:grid-cols-3">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-muted transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-5 py-5 font-mono text-xs text-muted sm:px-8">
          © {new Date().getFullYear()} {profile.name} · Atualizado em {profile.updatedAt}
        </p>
      </div>
    </footer>
  )
}

function SocialLink({ href, label, children }: { href: string; label: string; children: ReactNode }) {
  const external = href.startsWith('http')
  return (
    <a
      href={href}
      aria-label={label}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-ink hover:text-ink"
    >
      {children}
    </a>
  )
}
