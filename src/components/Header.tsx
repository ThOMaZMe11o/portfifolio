import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { navItems } from '../data/navigation.ts'
import { profile } from '../data/portfolio.ts'
import { CloseIcon, MenuIcon } from './Icons.tsx'

export function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link to="/" onClick={close} className="group flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-full bg-ink font-display text-sm font-bold text-paper transition-colors group-hover:bg-accent group-hover:text-[#17161b]">
            {profile.initials}
          </span>
          <span className="font-display text-base font-semibold tracking-tight">{profile.name}</span>
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? 'bg-ink text-paper' : 'text-muted hover:bg-line/60 hover:text-ink'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="menu-mobile"
          className="grid size-10 place-items-center rounded-full border border-line text-ink lg:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
          <span className="sr-only">{open ? 'Fechar menu' : 'Abrir menu'}</span>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="border-t border-line px-5 pt-2 pb-6 lg:hidden">
          <ul>
            {navItems.map((item, index) => (
              <li key={item.to} className="border-b border-line/70 last:border-0">
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={close}
                  className={({ isActive }) =>
                    `flex items-baseline gap-4 py-3.5 font-display text-2xl font-semibold tracking-tight ${
                      isActive ? 'text-accent-ink' : 'text-ink'
                    }`
                  }
                >
                  <span className="font-mono text-xs font-normal text-muted">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
