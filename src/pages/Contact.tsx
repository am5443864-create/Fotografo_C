import Section from '../components/Section'
import { site } from '../config/site'

export default function Contact() {
  return (
    <Section>
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="text-xs tracking-wide2 uppercase text-muted">Contacto</div>
          <h1 className="mt-3 text-3xl md:text-4xl">Hablemos de tu proyecto</h1>
          <p className="mt-4 text-sm text-muted">
            Cuéntame objetivo, referencias y fechas. Si ya tienes presupuesto aproximado, mejor.
          </p>
        </div>
        <div className="md:col-span-7">
          <div className="rounded-3xl bg-panel p-7 ring-1 ring-hairline">
            <div className="grid gap-3 text-sm">
              <div>
                <div className="text-xs tracking-wide2 uppercase text-muted">Email</div>
                <a className="mt-1 inline-block hover:text-accent" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
              </div>
              <div>
                <div className="text-xs tracking-wide2 uppercase text-muted">WhatsApp</div>
                <a className="mt-1 inline-block hover:text-accent" href="#" onClick={(e) => e.preventDefault()}>
                  {site.phone}
                </a>
              </div>
            </div>
            <div className="mt-6 border-t hairline pt-5 text-xs text-muted">
              Nota: este sitio no envía formularios todavía. Si quieres, puedo agregarte un formulario real (EmailJS,
              Formspree o backend).
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
