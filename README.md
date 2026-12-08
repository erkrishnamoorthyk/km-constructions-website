# KM Constructions & Designs – Website (Version 1)

React + Vite + Tailwind CSS (frontend only).

## Install, run, build
```bash
npm install        # install dependencies
npm run dev        # dev server (http://localhost:5173)
npm run build      # production build -> dist/
npm run preview    # preview the production build
```

## Where to edit
- All text, services, projects, team, contact details: `src/data/content.js`
- Real project photos: put files in `public/projects/` and set `image: '/projects/name.jpg'` on a project.
- Instagram QR: save the client's ORIGINAL QR as `src/assets/instagram-qr.png` (auto-detected; until then a labelled placeholder shows).
- Team portraits: replace the placeholder block in `src/components/Team.jsx`.

## Status of content
- Logo: uploaded original, unchanged.
- Services: DRAFT categories, flagged on the page.
- Projects and hero image: generated SAMPLE visuals, flagged on the page.
- Building Doctor's offering description: DRAFT, flagged on the page.
- Enquiry form: validates, but is a DEMO – nothing is sent or stored.

## Questions for the client
1. Original Instagram QR image file (not supplied yet).
2. Confirmed list of services (and which to remove or add).
3. Real project photos, with names, locations, categories, status (ongoing/completed).
4. Portrait photos of Er. Krishnamoorthy Karmegam and Er. Harish Kannan.
5. What exactly does "Building Doctor's" cover (inspection, repair advice, structural audit)? Any wording they want or must avoid.
6. Where should enquiries go (email, WhatsApp, CRM)? Who replies and how fast?
7. Is the +65 number for calls from India? Preferred contact hours/numbers per person.
8. Service areas (districts/states) and project types they actually take.
9. Whether they want to share founding year, experience, or certifications (only if verified).
10. Preferred domain name; Google Business listing; any brochure or profile PDF.
11. Do they want a Tamil language version?

## Client feedback checklist (V1)
- [ ] Logo displays correctly and is unaltered
- [ ] Company name, tagline, GSTIN, MSME, email, address correct
- [ ] Names, qualifications, designations, phone numbers correct
- [ ] WhatsApp opens the right number; email opens mail app; Instagram link works
- [ ] Services list approved or amended
- [ ] Building Doctor's wording approved
- [ ] Colours, fonts, overall feel approved
- [ ] Sections to add, remove, or reorder
- [ ] Real photos and QR supplied
- [ ] Happy with the mobile experience

## Suggestions for Version 2
- Backend for enquiries (email delivery, database, spam protection) and an admin view
- Real photo gallery with project detail pages and before/after sliders
- Building Doctor's booking/request flow with image upload
- Tamil/English toggle
- Google Maps embed, Google reviews/testimonials (real ones only)
- Floating WhatsApp button, analytics, sitemap, structured data for local SEO
- Image optimisation pipeline (WebP/AVIF), CMS for projects
- Downloadable company brochure
