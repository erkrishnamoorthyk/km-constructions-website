import { User, Phone, MessageCircle } from 'lucide-react'
import { team } from '../data/content'
export default function Team() {
  return (
    <section id="team" className="bg-neutral-50 py-20">
      <div className="container-x">
        <p className="eyebrow">Management</p>
        <h2 className="h2 mt-3">Our Team</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {team.map((m) => (
            <article key={m.name} className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white sm:flex-row">
              {m.photo ? (
                <img src={m.photo} alt={`${m.name} – ${m.role}`} loading="lazy" className="h-64 w-full object-cover object-top sm:h-auto sm:w-48 sm:shrink-0" />
              ) : (
                <div className="flex h-56 items-center justify-center bg-ink sm:h-auto sm:w-48 sm:shrink-0" role="img" aria-label={`Portrait placeholder for ${m.name}`}>
                  <User size={72} className="text-silver/60" strokeWidth={1} aria-hidden="true" />
                </div>
              )}
              <div className="p-7">
                <h3 className="font-display text-2xl font-semibold">{m.name}</h3>
                <p className="font-display text-brand">{m.role}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {m.quals.map((q) => <li key={q} className="bg-neutral-100 px-2.5 py-1 text-sm">{q}</li>)}
                </ul>
                {m.phones.length > 0 && (
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {m.phones.map((p) => (
                      <li key={p.display + p.label}>
                        <a href={p.href} className="inline-flex items-center gap-2 hover:text-brand" {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                          {p.label === 'WhatsApp' ? <MessageCircle size={16} /> : <Phone size={16} />} {p.label}: {p.display}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
