import { whyUs } from '../data/content'
export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-white py-20">
      <div className="container-x">
        <p className="eyebrow">Why Choose Us</p>
        <h2 className="h2 mt-3">Precision in Planning. Perfection in Execution.</h2>
        <div className="mt-12 grid gap-px bg-silver/50 sm:grid-cols-2 lg:grid-cols-5">
          {whyUs.map(([t, d], i) => (
            <div key={t} className="bg-white p-7 transition hover:bg-ink hover:text-white">
              <span className="font-display text-4xl font-semibold text-brand">0{i + 1}</span>
              <h3 className="mt-3 font-display text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm opacity-70">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
