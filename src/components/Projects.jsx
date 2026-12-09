import { useState } from 'react'
import { MapPin } from 'lucide-react'
import { projects, projectFilters } from '../data/content'

const statusStyles = {
  Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Ongoing: 'bg-brand/10 text-brand border-brand/25',
  'Starting Soon': 'bg-neutral-100 text-neutral-700 border-neutral-200',
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = projects.filter((p) => filter === 'All' || p.category === filter || p.status === filter)
  return (
    <section id="projects" className="bg-white py-20">
      <div className="container-x">
        <p className="eyebrow">Portfolio</p>
        <h2 className="h2 mt-3">Our Projects &amp; Sites</h2>
        <p className="mt-4 max-w-2xl text-neutral-600">
          Ongoing, upcoming, and completed construction sites across Sivagangai &amp; surrounding areas.
        </p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded-full px-4 py-1.5 text-sm transition ${filter === f ? 'bg-ink text-white' : 'border border-neutral-300 text-neutral-600 hover:border-ink hover:text-ink'}`}>{f}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p, i) => (
            <article key={p.id} className="flex flex-col justify-between rounded-lg border border-neutral-200 bg-neutral-50/60 p-6 transition hover:border-brand/50 hover:bg-white hover:shadow-md">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold tracking-widest text-neutral-400">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`rounded-full border px-3 py-1 text-xs font-medium ${statusStyles[p.status] || 'bg-neutral-100 text-neutral-600 border-neutral-200'}`}>
                    {p.status}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink">{p.title}</h3>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-neutral-200/80 pt-4 text-xs text-neutral-600">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <MapPin size={14} className="text-brand" aria-hidden="true" />
                  {p.location}
                </span>
                <span className="uppercase tracking-wider text-neutral-400">{p.category}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
