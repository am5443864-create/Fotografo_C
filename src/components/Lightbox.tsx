import { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { GalleryItem } from '../data/gallery'

type Props = {
  item: GalleryItem | null
  onClose: () => void
}

export default function Lightbox({ item, onClose }: Props) {
  useEffect(() => {
    if (!item) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', onKeyDown)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = prevOverflow
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4 backdrop-blur"
          role="dialog"
          aria-modal="true"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="w-full max-w-5xl overflow-hidden rounded-3xl bg-panel shadow-soft ring-1 ring-hairline"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
          >
            <div className="grid gap-0 md:grid-cols-[1.35fr_0.65fr]">
              <div className="relative bg-ink-900">
                <img src={item.coverSrc} alt={item.title} className="h-full w-full object-cover" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(225,29,46,0.16),transparent_45%)]" />
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-xs tracking-wide2 uppercase text-accent">{item.category}</div>
                    <h2 className="mt-2 text-xl">{item.title}</h2>
                    <div className="mt-2 text-xs text-muted">{[item.client, item.year].filter(Boolean).join(' · ')}</div>
                  </div>
                  <button
                    type="button"
                    className="rounded-full px-3 py-2 text-xs tracking-wide2 uppercase text-muted ring-1 ring-hairline hover:text-[color:var(--fg)]"
                    onClick={onClose}
                  >
                    Cerrar
                  </button>
                </div>

                {item.description ? <p className="text-sm text-muted">{item.description}</p> : null}

                <div className="mt-auto grid gap-2">
                  <a
                    href="#"
                    className="rounded-2xl bg-[color:var(--accent)] px-4 py-3 text-center text-xs font-medium tracking-wide2 uppercase text-white transition hover:opacity-90"
                    onClick={(e) => e.preventDefault()}
                  >
                    Ver caso completo
                  </a>
                  <a
                    href="#"
                    className="rounded-2xl bg-panel px-4 py-3 text-center text-xs tracking-wide2 uppercase text-muted ring-1 ring-hairline transition hover:text-[color:var(--fg)]"
                    onClick={(e) => e.preventDefault()}
                  >
                    Solicitar presupuesto
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
