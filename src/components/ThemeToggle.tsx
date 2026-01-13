import { useEffect, useMemo, useState } from 'react'

type Theme = 'dark' | 'light'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark'
  const saved = window.localStorage.getItem('rego-theme')
  if (saved === 'light' || saved === 'dark') return saved
  return 'dark'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem('rego-theme', theme)
  }, [theme])

  const label = useMemo(() => (theme === 'dark' ? 'Noir' : 'Studio'), [theme])

  return (
    <button
      type="button"
      onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
      className="rounded-full bg-panel px-3 py-2 text-xs tracking-wide2 uppercase text-muted ring-1 ring-hairline transition hover:text-[color:var(--fg)]"
      aria-label="Cambiar tema"
      title="Cambiar tema"
    >
      {label}
    </button>
  )
}
