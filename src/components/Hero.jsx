import logo from '../assets/logo.png'
import { company } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="bg-ink pt-20 text-white">
      <div className="container-x grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
        <div className="rise">
          <p className="eyebrow">{company.tagline}</p>
          <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
            Building Your Vision.<br /><span className="text-brand">Creating Your Future.</span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/70">
            Trusted building contractors in Sivagangai (Sivaganga) &amp; Madurai — delivering residential &amp; commercial building constructions, architectural design, and North Indian skilled manpower supply.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">Explore Our Projects</a>
            <a href="#contact" className="btn-outline">Get a Free Consultation</a>
          </div>
        </div>
        <div className="rise flex justify-center lg:justify-end" style={{ animationDelay: '.15s' }}>
          <img src={logo} alt="KM Constructions & Designs official logo" className="w-64 sm:w-80 lg:w-96" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="container-x py-5 text-center text-sm tracking-wide text-silver">{company.statement}</p>
      </div>
    </section>
  )
}
