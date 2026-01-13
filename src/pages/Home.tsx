import { NavLink } from 'react-router-dom'
import Section from '../components/Section'
import { site } from '../config/site'

export default function Home() {
  return (
    <>
      <Section>
        <div className="grid gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <div className="text-xs tracking-wide2 uppercase text-muted">{site.tagline}</div>
            <h1 className="mt-4 text-4xl leading-[1.06] md:text-6xl">
              Minimalismo visual.
              <br />
              <span className="text-accent">Impacto</span> real.
            </h1>
            <p className="mt-5 max-w-2xl text-sm text-muted md:text-base">
              Producciones fotográficas y audiovisuales con estética de galería: composición limpia, narrativa y detalle.
              Ideal para marcas, artistas y proyectos que buscan una identidad clara.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <NavLink
                to="/portafolio"
                className="rounded-2xl bg-[color:var(--accent)] px-5 py-3 text-xs font-medium tracking-wide2 uppercase text-white shadow-soft transition hover:opacity-90"
              >
                Ver portafolio
              </NavLink>
              <NavLink
                to="/contacto"
                className="rounded-2xl bg-panel px-5 py-3 text-xs tracking-wide2 uppercase text-muted ring-1 ring-hairline transition hover:text-[color:var(--fg)]"
              >
                Hablemos
              </NavLink>
            </div>
          </div>

          <div className="md:col-span-4">
            <div className="rounded-3xl bg-panel p-6 ring-1 ring-hairline">
              <div className="text-xs tracking-wide2 uppercase text-muted">Disponible para</div>
              <div className="mt-3 grid gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span>Fotografía</span>
                  <span className="text-muted">Editorial / Producto</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Video</span>
                  <span className="text-muted">Reels / Spots</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Marketing</span>
                  <span className="text-muted">Contenido / Pauta</span>
                </div>
              </div>
              <div className="mt-6 border-t hairline pt-4 text-xs text-muted">
                Respuesta en 24–48h · {site.location}
              </div>
            </div>
          </div>
        </div>
      </Section>

      <div className="border-y hairline">
        <div className="mx-auto grid max-w-6xl gap-0 px-4 py-10 md:grid-cols-3">
          <div className="py-6 md:py-0">
            <div className="text-xs tracking-wide2 uppercase text-muted">Enfoque</div>
            <div className="mt-2 text-sm">Dirección de arte y coherencia visual.</div>
          </div>
          <div className="border-y hairline py-6 md:border-y-0 md:border-x md:px-6 md:py-0">
            <div className="text-xs tracking-wide2 uppercase text-muted">Entrega</div>
            <div className="mt-2 text-sm">Procesos rápidos, archivos listos para publicar.</div>
          </div>
          <div className="py-6 md:px-6 md:py-0">
            <div className="text-xs tracking-wide2 uppercase text-muted">Calidad</div>
            <div className="mt-2 text-sm">Luz, color y detalle pensados para vender.</div>
          </div>
        </div>
      </div>
    </>
  )
}
