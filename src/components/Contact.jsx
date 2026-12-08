import { useState } from 'react'
import { Mail, MapPin, Phone, MessageCircle, Instagram as IgIcon, CheckCircle2 } from 'lucide-react'
import { company, team, constructionTypes } from '../data/content'

const empty = { name: '', phone: '', email: '', type: '', location: '', message: '' }
function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!/^(\+?\d[\d\s-]{8,14}\d)$/.test(v.phone.trim())) e.phone = 'Enter a valid phone number (9–15 digits).'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (!v.type) e.type = 'Please choose a type of construction.'
  if (v.location.trim().length < 2) e.location = 'Please enter the project location.'
  if (v.message.trim().length < 10) e.message = 'Please add a short message (at least 10 characters).'
  return e
}

export default function Contact() {
  const [v, setV] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const set = (k) => (ev) => setV({ ...v, [k]: ev.target.value })
  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(v)
    setErrors(e)
    if (Object.keys(e).length === 0) setDone(true)
  }
  const whatsappText = encodeURIComponent(
    `Hello KM Constructions & Designs,\nName: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.type}\nLocation: ${v.location}\nMessage: ${v.message}`
  )
  const mailSubject = encodeURIComponent(`Project Enquiry – ${v.type} (${v.location})`)
  const mailBody = encodeURIComponent(
    `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.type}\nLocation: ${v.location}\n\nMessage:\n${v.message}`
  )
  const Field = ({ id, label, children }) => (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      {children}
      {errors[id] && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-red-600">{errors[id]}</p>}
    </div>
  )
  const input = 'w-full border border-neutral-300 bg-white px-4 py-3 outline-none transition focus:border-brand'
  const a = (id) => ({ id, value: v[id], onChange: set(id), 'aria-invalid': !!errors[id], 'aria-describedby': errors[id] ? `${id}-err` : undefined })
  const row = 'flex items-start gap-3 hover:text-brand'

  return (
    <section id="contact" className="bg-white py-20">
      <div className="container-x grid gap-14 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="eyebrow">Get in Touch</p>
          <h2 className="h2 mt-3">Contact Us</h2>
          <ul className="mt-8 space-y-5">
            <li><a className={row} href={`mailto:${company.email}`}><Mail className="mt-0.5 shrink-0 text-brand" size={20} /><span className="break-all">{company.email}</span></a></li>
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 shrink-0 text-brand" size={20} /><address className="not-italic">{company.address}</address></li>
            {team.map((m) => m.phones.filter((p) => p.label === 'Phone').map((p) => (
              <li key={m.name}><a className={row} href={p.href}><Phone className="mt-0.5 shrink-0 text-brand" size={20} /><span>{p.display}<br /><span className="text-sm text-neutral-500">{m.name}</span></span></a></li>
            )))}
            <li><a className={row} href={company.whatsapp.link} target="_blank" rel="noopener noreferrer"><MessageCircle className="mt-0.5 shrink-0 text-brand" size={20} /><span>WhatsApp: {company.whatsapp.display}</span></a></li>
            <li><a className={row} href={company.instagramUrl} target="_blank" rel="noopener noreferrer"><IgIcon className="mt-0.5 shrink-0 text-brand" size={20} /><span>{company.instagramHandle}</span></a></li>
          </ul>
        </div>
        <div className="bg-neutral-50 p-6 sm:p-10 lg:col-span-3">
          {done ? (
            <div className="py-10 text-center" role="status">
              <CheckCircle2 className="mx-auto text-brand" size={56} />
              <h3 className="mt-4 font-display text-3xl font-semibold">Enquiry Ready to Send</h3>
              <p className="mx-auto mt-3 max-w-md text-neutral-600">Send your details directly to our engineering team via WhatsApp or Email for a quick response.</p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={`${company.whatsapp.link}?text=${whatsappText}`} target="_blank" rel="noopener noreferrer" className="btn-primary">Send via WhatsApp</a>
                <a href={`mailto:${company.email}?subject=${mailSubject}&body=${mailBody}`} className="btn-dark">Send via Email</a>
              </div>
              <button onClick={() => { setV(empty); setDone(false) }} className="mt-6 text-sm underline hover:text-brand">Send another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
              <h3 className="font-display text-2xl font-semibold sm:col-span-2">Send an Enquiry</h3>
              <Field id="name" label="Full Name"><input className={input} autoComplete="name" {...a('name')} /></Field>
              <Field id="phone" label="Phone Number"><input className={input} type="tel" autoComplete="tel" {...a('phone')} /></Field>
              <Field id="email" label="Email"><input className={input} type="email" autoComplete="email" {...a('email')} /></Field>
              <Field id="type" label="Type of Construction">
                <select className={input} {...a('type')}><option value="">Select…</option>{constructionTypes.map((t) => <option key={t}>{t}</option>)}</select>
              </Field>
              <div className="sm:col-span-2"><Field id="location" label="Project Location"><input className={input} {...a('location')} /></Field></div>
              <div className="sm:col-span-2"><Field id="message" label="Message"><textarea rows="4" className={input} {...a('message')} /></Field></div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary !bg-brand hover:!bg-ink">Submit Enquiry</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
