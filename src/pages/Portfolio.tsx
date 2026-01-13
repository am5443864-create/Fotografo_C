import { useMemo, useState } from 'react'
import Section from '../components/Section'
import Lightbox from '../components/Lightbox'
import { cn } from '../lib/cn'
import { gallery, galleryCategories, type GalleryCategory, type GalleryItem } from '../data/gallery'

type Filter = 'Todo' | GalleryCategory

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('Todo')
  const [active, setActive] = useState<GalleryItem | null>(null)

  const items = useMemo(() => {
    if (filter === 'Todo') return gallery
    return gallery.filter((g) => g.category === filter)
  }, [filter])

  return (
    <>
      <Section>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs tracking-wide2 uppercase text-muted">Portafolio</div>
            <h1 className="mt-3 text-3xl md:text-4xl">Proyectos seleccionados</h1>
            <p className="mt-3 max-w-xl text-sm text-muted">
              Filtra por categoría y abre cada pieza para ver detalles. Reemplaza los placeholders por tus trabajos.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {(['Todo', ...galleryCategories] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={cn(
                  'rounded-full px-3 py-2 text-xs tracking-wide2 uppercase ring-1 ring-hairline transition',
                  filter === c
                    ? 'bg-panel text-[color:var(--fg)]'
                    : 'bg-transparent text-muted hover:bg-panel/60 hover:text-[color:var(--fg)]',
                )}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(item)}
              className="group overflow-hidden rounded-3xl bg-panel text-left ring-1 ring-hairline transition hover:shadow-soft"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink-900">
                <img
                  src={item.coverSrc}
                  alt={item.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]"
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(91,61,245,0.16),transparent_45%)] opacity-0 transition duration-500 group-hover:opacity-100" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="text-xs tracking-wide2 uppercase text-accent">{item.category}</div>
                  <div className="text-xs text-muted">{item.year ?? ''}</div>
                </div>
                <div className="mt-2 text-base">{item.title}</div>
                <div className="mt-2 text-xs text-muted">{item.client ?? '—'}</div>
              </div>
            </button>
          ))}
        </div>
      </Section>
      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  )
}
