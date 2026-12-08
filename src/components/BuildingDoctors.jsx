import { doctorPhrases } from '../data/content'
export default function BuildingDoctors() {
  return (
    <section id="building-doctors" className="bg-ink py-20 text-white">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow">Building Doctor's</p>
          <h2 className="h2 mt-3">Your Building. Our Expertise.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">
            Building Doctor's is our proposed building consultation offering – a way to talk through your building with our engineers and plan the right next step.
          </p>
          <p className="mt-4"><span className="draft-tag">Draft – scope to be confirmed by client</span></p>
          <a href="#contact" className="btn-primary mt-8">Enquire Now</a>
        </div>
        <ul className="grid grid-cols-2 gap-px bg-white/10">
          {doctorPhrases.map((p, i) => (
            <li key={p} className="bg-ink p-7">
              <span className="text-sm text-brand">0{i + 1}</span>
              <p className="mt-2 text-xl font-semibold">{p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
