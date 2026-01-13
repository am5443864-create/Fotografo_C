import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import ThemeToggle from './ThemeToggle'
import { site } from '../config/site'
import { cn } from '../lib/cn'

const nav = [
  { to: '/', label: 'Inicio' },
  { to: '/portafolio', label: 'Portafolio' },
  { to: '/servicios', label: 'Servicios' },
  { to: '/sobre-mi', label: 'Sobre mí' },
  { to: '/contacto', label: 'Contacto' },
] as const

export default function Layout() {
  const location = useLocation()

  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-40 border-b hairline bg-[color:var(--bg)]/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <NavLink to="/" className="group inline-flex items-center gap-3">
            <div className="relative grid size-9 place-items-center rounded-full bg-ink-900 ring-1 ring-hairline">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(225,29,46,0.35),transparent_55%)]" />
              <div className="relative h-4 w-5">
                <span className="absolute bottom-0 left-0 h-2 w-[3px] rounded bg-[color:var(--accent)]" />
                <span className="absolute bottom-0 left-[6px] h-4 w-[3px] rounded bg-[color:var(--accent)]" />
                <span className="absolute bottom-0 left-[12px] h-3 w-[3px] rounded bg-[color:var(--accent)]" />
                <span className="absolute bottom-0 left-[18px] h-1 w-[3px] rounded bg-[color:var(--accent)]" />
              </div>
            </div>
            <div className="leading-tight">
              <div className="text-sm tracking-wide2 uppercase">{site.name}</div>
              <div className="text-xs text-muted">{site.tagline}</div>
            </div>
          </NavLink>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3 py-2 text-xs tracking-wide2 uppercase transition',
                    isActive
                      ? 'bg-panel ring-1 ring-hairline text-[color:var(--fg)]'
                      : 'text-muted hover:text-[color:var(--fg)] hover:bg-panel/60',
                  )
                }
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <a
              href={`mailto:${site.email}`}
              className="hidden rounded-full bg-[color:var(--accent)] px-4 py-2 text-xs font-medium tracking-wide2 uppercase text-white shadow-soft transition hover:opacity-90 md:inline-flex"
            >
              Reservar
            </a>
          </div>
        </div>
      </header>

      <motion.main
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        <Outlet />
      </motion.main>

      <footer className="border-t hairline">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 text-xs text-muted md:flex-row md:items-center md:justify-between">
          <div>
            <span className="text-[color:var(--fg)]">{site.name}</span> · {new Date().getFullYear()}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a className="hover:text-[color:var(--fg)]" href={site.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a className="hover:text-[color:var(--fg)]" href={site.behance} target="_blank" rel="noreferrer">
              Behance
            </a>
            <a className="hover:text-[color:var(--fg)]" href={site.vimeo} target="_blank" rel="noreferrer">
              Vimeo
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
