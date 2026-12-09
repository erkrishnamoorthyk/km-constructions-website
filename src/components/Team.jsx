import { User, Phone, MessageCircle } from 'lucide-react'
import { team } from '../data/content'
export default function Team() {
  return (
    <section id="team" className="bg-neutral-50 py-20">
      <div className="container-x">
        <p className="eyebrow">Management</p>
        <h2 className="h2 mt-3">Our Team</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {team.map((m, i) => (
            <article key={m.name} className="group flex flex-col overflow-hidden rounded-xl border border-neutral-200/90 bg-white shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg sm:flex-row">
              <div className="relative shrink-0 overflow-hidden bg-gradient-to-b from-neutral-100 to-neutral-200/80 sm:w-48 sm:border-r sm:border-neutral-100">
                {m.photo ? (
                  <img
                    src={m.photo}
                    alt={`${m.name} – ${m.role}`}
                    loading="lazy"
                    className="h-72 w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] sm:h-full"
                  />
                ) : (
                  <div className="flex h-64 items-center justify-center bg-ink sm:h-full" role="img" aria-label={`Portrait placeholder for ${m.name}`}>
                    <User size={72} className="text-silver/60" strokeWidth={1} aria-hidden="true" />
                  </div>
                )}
                <span className="absolute bottom-3 left-3 rounded-md bg-ink/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-sm">
                  {String(i + 1).padStart(2, '0')} · {i === 0 ? 'Leadership' : 'Engineering'}
                </span>
              </div>
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div>
                  <h3 className="font-display text-xl font-semibold text-ink sm:text-2xl">{m.name}</h3>
                  <p className="mt-0.5 font-display text-sm font-semibold text-brand">{m.role}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {m.quals.map((q) => (
                      <li key={q} className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-medium text-neutral-700">
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
                {m.phones.length > 0 && (
                  <ul className="mt-5 space-y-2 border-t border-neutral-100 pt-4 text-sm text-neutral-700">
                    {m.phones.map((p) => (
                      <li key={p.display + p.label}>
                        <a href={p.href} className="inline-flex items-center gap-2 transition hover:text-brand" {...(p.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
                          {p.label === 'WhatsApp' ? <MessageCircle size={15} className="text-brand" /> : <Phone size={15} className="text-brand" />}
                          <span>{p.label}: {p.display}</span>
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
