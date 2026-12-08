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
  { title: 'Residential Construction', text: 'Homes planned and built around how you live.', icon: 'Home', draft: true },
  { title: 'Commercial Construction', text: 'Functional, professional spaces for business.', icon: 'Building2', draft: true },
  { title: 'Architectural Planning', text: 'Layouts and concepts that turn a vision into a plan.', icon: 'PencilRuler', draft: true },
  { title: 'Structural Design', text: 'Structural planning to support the design intent.', icon: 'Layers', draft: true },
  { title: 'Spatial Design', text: 'Thoughtful use of space, light and flow.', icon: 'Box', draft: true },
  { title: 'Building Consultation', text: 'Expert guidance for your building, under Building Doctor\'s.', icon: 'ClipboardCheck', draft: true },
]

// SAMPLE visuals only – replace `image` with a real photo path (e.g. '/projects/p1.jpg') when available.
export const projects = [
  { id: 1, title: 'Sample Residence A', category: 'Residential', status: 'Completed', image: null, variant: 0 },
  { id: 2, title: 'Sample Residence B', category: 'Residential', status: 'Ongoing', image: null, variant: 1 },
  { id: 3, title: 'Sample Commercial Block', category: 'Commercial', status: 'Completed', image: null, variant: 2 },
  { id: 4, title: 'Sample Retail Space', category: 'Commercial', status: 'Ongoing', image: null, variant: 3 },
  { id: 5, title: 'Sample Facade Concept', category: 'Architectural Designs', status: 'Completed', image: null, variant: 4 },
  { id: 6, title: 'Sample Villa Concept', category: 'Architectural Designs', status: 'Ongoing', image: null, variant: 5 },
]
export const projectFilters = ['All', 'Residential', 'Commercial', 'Architectural Designs', 'Ongoing', 'Completed']

export const doctorPhrases = ['Plan Smart.', 'Build Strong.', 'Deliver Quality.', 'Create Sustainable.']

export const whyUs = [
  ['Thoughtful Planning', 'Every build starts with a clear plan.'],
  ['Design-Focused Approach', 'Architecture and construction considered together.'],
  ['Quality Commitment', 'Attention to detail through execution.'],
  ['Sustainable Vision', 'Building with the future in mind.'],
  ['Professional Team', 'Qualified civil engineers leading every project.'],
]

export const team = [
  { name: 'Er. Krishnamoorthy Karmegam', role: 'Managing Director', quals: ['B.E. (Civil)', 'ACP', 'Spatial Designer'],
    phones: [{ label: 'Phone', display: '+65 8436 5341', href: 'tel:+6584365341' }, { label: 'WhatsApp', display: '+91 97876 77471', href: 'https://wa.me/919787677471' }] },
  { name: 'Er. Harish Kannan', role: 'Planning & Executive Engineer', quals: ['B.E. (Civil)', 'ACP'],
    phones: [{ label: 'Phone', display: '+91 81108 14112', href: 'tel:+918110814112' }] },
]

export const constructionTypes = ['Residential', 'Commercial', 'Architectural Planning', 'Structural Design', 'Spatial Design', 'Building Consultation', 'Other']
