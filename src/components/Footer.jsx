import logo from '../assets/logo.png'
import { company, navLinks } from '../data/content'
export default function Footer() {
  return (
    <footer className="bg-ink text-white/75">
      <div className="container-x grid gap-10 py-16 md:grid-cols-3">
        <div>
          <img src={logo} alt="KM Constructions & Designs logo" className="h-24 w-24 object-contain" />
          <p className="mt-4 text-sm">Building contractors, residential &amp; commercial constructions, architectural design, and North Indian manpower supply serving Sivaganga (Sivagangai), Madurai &amp; Tamil Nadu. {company.tagline}.</p>
        </div>
        <nav aria-label="Footer navigation">
          <h2 className="font-display text-lg text-white">Quick Links</h2>
          <ul className="mt-4 space-y-2 text-sm">{navLinks.map((l) => <li key={l.id}><a href={`#${l.id}`} className="hover:text-brand">{l.label}</a></li>)}</ul>
        </nav>
        <div className="text-sm">
          <h2 className="font-display text-lg text-white">Contact</h2>
          <ul className="mt-4 space-y-2">
            <li><a href={`mailto:${company.email}`} className="break-all hover:text-brand">{company.email}</a></li>
            <li>{company.address}</li>
            <li><a href={company.whatsapp.link} target="_blank" rel="noopener noreferrer" className="hover:text-brand">WhatsApp: {company.whatsapp.display}</a></li>
            <li><a href={company.instagramUrl} target="_blank" rel="noopener noreferrer" className="hover:text-brand">{company.instagramHandle}</a></li>
            <li className="pt-2">GSTIN: {company.gstin}</li>
            <li>MSME: {company.msme}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs">© {new Date().getFullYear()} {company.name}. All rights reserved.</div>
    </footer>
  )
}
