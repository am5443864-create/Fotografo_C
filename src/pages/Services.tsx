import Section from '../components/Section'

const services = [
  {
    title: 'Fotografía',
    points: ['Producto / e-commerce', 'Editorial / retrato', 'Cobertura de eventos'],
  },
  {
    title: 'Video',
    points: ['Reels / TikTok / Shorts', 'Spots cortos', 'Behind the scenes'],
  },
  {
    title: 'Marketing',
    points: ['Estrategia de contenido', 'Pauta básica', 'Dirección creativa'],
  },
] as const

export default function Services() {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="text-xs tracking-wide2 uppercase text-muted">Servicios</div>
          <h1 className="mt-3 text-3xl md:text-4xl">Una propuesta simple y clara</h1>
          <p className="mt-4 text-sm text-muted">
            Producción y entrega pensadas para que el contenido se vea premium en web, redes y campañas.
          </p>
        </div>
        <div className="grid gap-4 md:col-span-7">
          {services.map((s) => (
            <div key={s.title} className="rounded-3xl bg-panel p-6 ring-1 ring-hairline">
              <div className="text-xs tracking-wide2 uppercase text-accent">{s.title}</div>
              <ul className="mt-4 grid gap-2 text-sm text-muted">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center justify-between gap-3">
                    <span>{p}</span>
                    <span className="text-[color:var(--accent2)]">—</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
