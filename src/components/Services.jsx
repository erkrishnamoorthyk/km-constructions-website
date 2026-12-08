import { Home, Building2, PencilRuler, Layers, Box, ClipboardCheck, Users } from 'lucide-react'
import { services } from '../data/content'

const iconMap = { Home, Building2, PencilRuler, Layers, Box, ClipboardCheck, Users }

export default function Services() {
  return (
    <section id="services" className="bg-neutral-50 py-20">
      <div className="container-x">
        <p className="eyebrow">What We Do</p>
        <h2 className="h2 mt-3">Our Services</h2>
        <p className="mt-4 max-w-2xl text-neutral-600">
          End-to-end construction, architectural design, and skilled manpower solutions across Sivagangai, Madurai, and Tamil Nadu.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = iconMap[s.icon] || Building2
            return (
              <article key={s.title} className="rounded-lg border border-neutral-200 bg-white p-7 transition hover:border-brand hover:shadow-md">
                <Icon className="text-brand" size={36} strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-neutral-600">{s.text}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
