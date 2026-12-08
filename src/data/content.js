import erKrishnamoorthy from '../assets/team/er-krishnamoorthy.png'
import erAjayKannan from '../assets/team/er-ajay-kannan.jpeg'
import erShreekumar from '../assets/team/er-shreekumar.jpeg'
import erPriyarajan from '../assets/team/er-priyarajan.jpeg'
import erHarishKannan from '../assets/team/er-harish-kannan.jpeg'

// All editable content lives here. Items marked draft:true need client verification.
export const company = {
  name: 'KM Constructions & Designs',
  tagline: 'Sleek | Strong | Sustainable',
  statement: 'From Vision to Foundation – We Deliver Excellence.',
  gstin: '33RKHPK8557G1ZH',
  msme: 'UDYAM-TN-21-0065346',
  email: 'km_constructions_n_designs@outlook.com',
  address: '8/41 Karungapatti, Okkur (Post), Sivaganga – 630557, Tamil Nadu.',
  instagramHandle: '@KM_CONSTRUCTIONS_N_DESIGNS',
  instagramUrl: 'https://www.instagram.com/km_constructions_n_designs/',
  whatsapp: { display: '+91 97876 77471', link: 'https://wa.me/919787677471' },
}

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'building-doctors', label: "Building Doctor's" },
  { id: 'team', label: 'Our Team' },
  { id: 'contact', label: 'Contact' },
]

export const pillars = [
  ['Sleek Design', 'Clean, contemporary lines that make a building feel considered.'],
  ['Strong Foundations', 'A structure-first mindset, from the ground up.'],
  ['Sustainable Thinking', 'Choices made with long-term use in mind.'],
  ['Professional Planning', 'Precision in planning before work begins.'],
  ['Quality-Focused Execution', 'Perfection in execution on site.'],
]

// DRAFT – proposed categories, not confirmed client services.
export const services = [
  { title: 'Residential Building Construction', text: 'Trusted building contractors in Sivagangai (Sivaganga) and Madurai for custom homes built around how you live.', icon: 'Home', draft: true },
  { title: 'Commercial Building Construction', text: 'Functional, durable commercial building constructions for offices, retail, and businesses across Tamil Nadu.', icon: 'Building2', draft: true },
  { title: 'Architectural Planning', text: 'Layouts and concepts that turn a vision into a clear, buildable plan.', icon: 'PencilRuler', draft: true },
  { title: 'Structural Design', text: 'Strong, code-compliant structural planning to support the design intent.', icon: 'Layers', draft: true },
  { title: 'Spatial Design', text: 'Thoughtful use of space, light and flow.', icon: 'Box', draft: true },
  { title: 'Building Consultation', text: 'Expert guidance for your building, under Building Doctor\'s.', icon: 'ClipboardCheck', draft: true },
  { title: 'North Indian Manpower Supply', text: 'Skilled and reliable North Indian construction manpower supply for residential, commercial, and civil projects across Sivagangai, Madurai, and Tamil Nadu.', icon: 'Users', draft: true },
]

export const projects = [
  { id: 1, title: 'Mr. Ranjith Kumar – Karungapatti (Site 1)', category: 'Residential', status: 'Completed', image: '/projects/luxury-house.png', location: 'Karungapatti, Sivagangai' },
  { id: 2, title: 'Mr. Krishnamoorthy Karmegam – Karungapatti (Site 1)', category: 'Residential', status: 'Ongoing', image: '/projects/architecture-hero.jpg', location: 'Karungapatti, Sivagangai' },
  { id: 3, title: 'Mr. Munishwaran – Karungapatti (Site 2)', category: 'Residential', status: 'Ongoing', image: null, location: 'Karungapatti, Sivagangai' },
  { id: 4, title: 'Mr. Sethumadhavan – Devakottai (Site 1)', category: 'Residential', status: 'Ongoing', image: '/projects/company-brochure.jpg', location: 'Devakottai, Sivagangai' },
  { id: 5, title: 'Mr. Logesh – Okkur (Site 1)', category: 'Residential', status: 'Ongoing', image: null, location: 'Okkur, Sivagangai' },
  { id: 6, title: 'Mr. Vasanthkumar – Karungapatti (Site 3)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Karungapatti, Sivagangai' },
  { id: 7, title: 'Mr. Sridhar – Devakottai (Site 2)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Devakottai, Sivagangai' },
  { id: 8, title: 'Mr. Alagarsamy – Okkur (Site 2)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Okkur, Sivagangai' },
  { id: 9, title: 'Mr. Santhosh – Melamangalam (Site 1)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Melamangalam, Sivagangai' },
  { id: 10, title: 'Mr. Deepak – Paganeri (Site 1)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Paganeri, Sivagangai' },
  { id: 11, title: 'Mr. Perumal – Piravalur (Site 1)', category: 'Residential', status: 'Starting Soon', image: null, location: 'Piravalur, Sivagangai' },
]
export const projectFilters = ['All', 'Ongoing', 'Starting Soon', 'Completed']

export const doctorPhrases = ['Plan Smart.', 'Build Strong.', 'Deliver Quality.', 'Create Sustainable.']

export const whyUs = [
  ['Thoughtful Planning', 'Every build starts with a clear plan.'],
  ['Design-Focused Approach', 'Architecture and construction considered together.'],
  ['Quality Commitment', 'Attention to detail through execution.'],
  ['Sustainable Vision', 'Building with the future in mind.'],
  ['Professional Team', 'Qualified civil engineers leading every project.'],
]

export const team = [
  {
    name: 'Er. Krishnamoorthy Karmegam',
    role: 'Managing Director',
    quals: ['B.E. (Civil)', 'ACP', 'Spatial Designer'],
    photo: erKrishnamoorthy,
    phones: [
      { label: 'Phone', display: '+65 8436 5341', href: 'tel:+6584365341' },
      { label: 'WhatsApp', display: '+91 97876 77471', href: 'https://wa.me/919787677471' },
    ],
  },
  {
    name: 'Er. Harish Kannan',
    role: 'Planning & Executive Engineer',
    quals: ['B.E. (Civil)', 'ACP'],
    photo: erHarishKannan,
    phones: [{ label: 'Phone', display: '+91 81108 14112', href: 'tel:+918110814112' }],
  },
  {
    name: 'Er. Ajay Kannan',
    role: 'Engineer',
    quals: ['B.E. (Civil)'],
    photo: erAjayKannan,
    phones: [],
  },
  {
    name: 'Er. Shreekumar',
    role: 'Engineer',
    quals: ['B.E. (Civil)', 'BIM Modeler (C & S)'],
    photo: erShreekumar,
    phones: [],
  },
  {
    name: 'Er. Priyarajan',
    role: 'Engineer',
    quals: ['B.E. (Civil)', 'BIM Modeler (Interior)'],
    photo: erPriyarajan,
    phones: [],
  },
]

export const constructionTypes = ['Residential', 'Commercial', 'Architectural Planning', 'Structural Design', 'Spatial Design', 'Building Consultation', 'North Indian Manpower Supply', 'Other']
