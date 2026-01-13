import Section from '../components/Section'
import { site } from '../config/site'

export default function About() {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <div className="text-xs tracking-wide2 uppercase text-muted">Sobre mí</div>
          <h1 className="mt-3 text-3xl md:text-4xl">Dirección, detalle y ritmo</h1>
          <p className="mt-4 text-sm text-muted">
            Aquí puedes contar tu historia: cómo trabajas, tu estilo visual, y qué tipo de proyectos buscas.
          </p>
        </div>
        <div className="md:col-span-7">
          <div className="rounded-3xl bg-panel p-7 ring-1 ring-hairline">
            <div className="grid gap-4 text-sm text-muted">
              <p>
                Trabajo con una estética minimalista tipo galería: luz controlada, encuadres limpios y una narrativa
                clara.
              </p>
              <p>
                Si necesitas fotografía, video o una propuesta de marketing para lanzar (o relanzar) tu marca, armamos
                un plan simple.
              </p>
            </div>
            <div className="mt-6 border-t hairline pt-5 text-xs text-muted">
              Base: <span className="text-[color:var(--fg)]">{site.location}</span> · Disponible para viajar
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
