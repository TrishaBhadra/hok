# House of Kunj — PRD

## Vision
A perception studio website for hospitality brands. The site must feel like entering a boutique resort at golden hour — cinematic, editorial, warm Indian luxury, designed for longing, not clicks.

**Tagline:** *Where brands become stories.*

## User personas
- **Boutique hotelier / resort owner** — researching premium agencies for their signature property
- **Café / restaurant founder** — wants their brand to feel editorial, not generic
- **Hospitality marketing lead** — comparing studios that understand atmosphere

## Core requirements
- Single-page editorial scroll experience
- Cinematic hero with layered golden-hour imagery
- Sections: Hero, Services, Process, Work, Pricing, About, Contact, Footer
- WhatsApp + Email primary contact channels
- Light inquiry note form posting to backend (`/api/inquiries`)
- Custom palette (ivory, terracotta, antique gold, deep earth, warm brown)
- Playfair Display headings + Manrope body
- Subtle alpana watermark texture + cinematic film grain overlay
- Slow cinematic motion (custom cubic-bezier eases, IntersectionObserver reveals + framer-motion hero)
- Fully responsive (desktop, tablet, mobile)
- SEO-ready metadata
- Vercel-deployable architecture

## Architecture
- **Frontend:** React 19 + Tailwind + framer-motion + sonner (toast). Single-page scroll with smooth anchor nav.
- **Backend:** FastAPI + MongoDB (motor). Routes:
  - `GET /api/` — health
  - `POST /api/inquiries` — captures studio inquiries
  - `GET /api/inquiries` — list inquiries
  - `GET /api/status`, `POST /api/status` — base status checks
- **Storage:** MongoDB collection `inquiries`

## What's been implemented (2026-02)
- ✅ Full editorial single-page site with 7 narrative sections
- ✅ Hero with layered cinematic imagery + golden-hour timestamp accent
- ✅ Services bento (5 service cards + studio note tile)
- ✅ Editorial Process timeline (4 alternating chapters)
- ✅ Work showcase (3 fictional case studies: The Ofline Co., Aranya House, Café Mehfil)
- ✅ Pricing tiers (Essential / Signature highlighted with gold glow / Bespoke) in ₹
- ✅ About with editorial portrait + numeric editorial stats
- ✅ Contact: WhatsApp CTA + Email CTA + minimal "leave a note" form posting to MongoDB
- ✅ Footer with large "Kunj" wordmark + alpana watermark
- ✅ Custom film grain overlay + alpana SVG motif backgrounds
- ✅ Reveal-on-scroll animations via IntersectionObserver
- ✅ Toast feedback via sonner (warm linen styling)
- ✅ SEO metadata + OG tags in `public/index.html`

## Prioritized backlog
**P1 — Polish & content**
- Replace placeholder WhatsApp number + studio email with real ones
- Add detail/case-study pages for each portfolio piece
- Real testimonials section ("notes from properties")

**P2 — Growth**
- Resend email forwarding for inquiries
- Newsletter / "letters from the studio" CMS-ready section
- Blog / journal section for SEO

**P3 — Future**
- Sanity / Payload CMS for projects & journal
- Multi-language (EN / HI)
- Analytics dashboard
