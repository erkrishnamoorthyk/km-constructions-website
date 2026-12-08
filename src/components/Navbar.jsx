import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'
import { navLinks } from '../data/content'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur">
      <nav className="container-x flex h-20 items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-3" aria-label="KM Constructions & Designs – home">
          <img src={logo} alt="KM Constructions & Designs logo" className="h-14 w-14 object-contain" />
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((l) => (
            <li key={l.id}><a href={`#${l.id}`} className="font-display text-base font-medium text-white/80 transition hover:text-brand">{l.label}</a></li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a href="#contact" className="btn-primary hidden !py-2.5 sm:inline-flex">Get a Quote</a>
          <button className="p-2 text-white lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="border-t border-white/10 bg-ink lg:hidden">
          <ul className="container-x flex flex-col py-4">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} onClick={close} className="block border-b border-white/5 py-3 font-display text-lg text-white hover:text-brand">{l.label}</a></li>
            ))}
            <li className="pt-4"><a href="#contact" onClick={close} className="btn-primary w-full">Get a Quote</a></li>
          </ul>
        </div>
      )}
    </header>
  )
}
