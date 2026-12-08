import { pillars, company } from '../data/content'
export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="container-x grid gap-14 lg:grid-cols-2">
        <div>
          <p className="eyebrow">About Us</p>
          <h2 className="h2 mt-3">Building Excellence Through Innovation</h2>
          <div className="mt-4 h-1 w-16 bg-brand" />
          <p className="mt-6 text-lg leading-relaxed text-neutral-700">
            KM Constructions &amp; Designs is a leading construction company and building contractor serving Sivaganga (Sivagangai), Madurai, and Tamil Nadu. Led by qualified civil engineers, we combine architectural design with practical building constructions and reliable North Indian skilled manpower supply to take every project from vision to foundation.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Our approach is summed up in our promise: <em>Precision in Planning. Perfection in Execution.</em> {company.statement}
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {pillars.map(([t, d], i) => (
            <li key={t} className={`rounded-lg border border-neutral-200 bg-white p-6 ${i === pillars.length - 1 ? 'sm:col-span-2' : ''}`}>
              <h3 className="font-display text-xl font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-neutral-600">{d}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
