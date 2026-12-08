import { useState } from 'react'
import PhotoSlot from './PhotoSlot'
import { projects, projectFilters } from '../data/content'

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const shown = projects.filter((p) => filter === 'All' || p.category === filter || p.status === filter)
  return (
    <section id="projects" className="bg-white py-20">
      <div className="container-x">
        <p className="eyebrow">Portfolio</p>
        <h2 className="h2 mt-3">Our Projects</h2>
        <p className="mt-4 max-w-2xl text-neutral-600">
          <span className="draft-tag">Sample entries</span>{' '}
          Titles below are placeholders, not actual KM Constructions projects. Real photographs and details will replace them.
        </p>
        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {projectFilters.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`rounded-full px-4 py-1.5 text-sm transition ${filter === f ? 'bg-ink text-white' : 'border border-neutral-300 text-neutral-600 hover:border-ink hover:text-ink'}`}>{f}</button>
          ))}
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <article key={p.id} className="overflow-hidden rounded-lg border border-neutral-200 transition hover:shadow-lg">
              {p.image
                ? <img src={p.image} alt={`${p.title} – ${p.category}`} loading="lazy" className="aspect-[4/3] w-full object-cover" />
                : <PhotoSlot className="aspect-[4/3]" />}
              <div className="flex items-center justify-between p-5">
                <div>
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="text-sm text-neutral-500">{p.category}</p>
                </div>
                <span className="rounded-full bg-neutral-100 px-3 py-1 text-xs text-neutral-600">{p.status}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
