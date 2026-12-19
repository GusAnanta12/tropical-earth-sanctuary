# Tropical Earth Sanctuary — Editorial Resort Web

A modern, editorial-grade resort website built as a semester-break exploration project using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS v4**. Designed with a strict **Tropical Earth** design system to achieve a calm, architectural, and non-generic visual identity.

> **AI Agent Instruction:** Before creating or modifying any UI component, page, or stylesheet, ALWAYS read and strictly follow [`DESIGN.md`](./DESIGN.md). Do not invent unapproved colors, rounded corners, drop shadows, or generic template layouts.

---

## 1. Project Vision & Purpose

- **Goal:** Build a realistic, high-craft resort showcase website (inspired by boutique tropical eco-sanctuaries in Bali) with fast performance, editorial typography, and intentional motion.
- **Anti-Slop Philosophy:** Rejects generic SaaS gradients, pill-shaped buttons, fuzzy shadows, and repetitive symmetric card grids. Prioritizes warm organic surfaces, generous whitespace, hairline `1px` borders, and asymmetric visual storytelling.
- **Scope:** Frontend-first architecture using structured local TypeScript data (`src/data/`) for easy iteration, designed to be cleanly extensible to a headless CMS or booking database in the future.

---

## 2. Tech Stack

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | Next.js (App Router) | Server/Client component architecture, optimized routing & SEO |
| **Language** | TypeScript | Type-safe data models and component props |
| **Styling** | Tailwind CSS v4 | Design token system (`@theme inline`) in `src/app/globals.css` |
| **Typography** | `next/font/google` | *Cormorant Garamond* (Serif Display) + *Plus Jakarta Sans* (Sans UI) |
| **Motion** | Framer Motion + Lenis *(optional)* | Calm reveal transitions and smooth editorial scrolling |
| **Icons** | Lucide React | Minimalist hairline icons |

---

## 3. Site Architecture & Pages

1. **Home (`/`)**
   - Full-bleed **Hero Section** with editorial serif headline & transparent-to-solid navbar.
   - **Philosophy / Sanctuary Story** (asymmetric text + vertical image layout).
   - **Signature Villas Showcase** (curated preview of accommodations with direct links).
   - **Experiences Preview** (wellness, dining, nature walks).
   - **Editorial Quote / Atmosphere Banner** & **Footer** (`bg-surface-dark`).
2. **Villas Catalog (`/villas`)**
   - Full listing of resort accommodations with calm category filtering (e.g., All, Forest View, Pool Villa, Sanctuary Suite).
3. **Villa Detail (`/villas/[slug]`)**
   - Split editorial layout: large gallery & amenities on the left, sticky booking inquiry summary on the right (`lg:sticky lg:top-28`).
4. **Experiences (`/experiences`)**
   - Curated resort activities (spa rituals, farm-to-table dining, morning yoga, guided forest walks).
5. **Contact & Reservation Inquiry (`/contact`)**
   - Resort location details, check-in/out info, and a minimalist hairline-input inquiry form.

---

## 4. Folder Structure

```text
resort-tropical-earth/
├── public/
│   └── images/
│       ├── hero/            # Full-bleed landscape hero visuals
│       ├── villas/          # Villa exteriors, interiors & pool photos
│       └── experiences/     # Dining, spa & nature photography
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind v4 @theme inline design tokens
│   │   ├── layout.tsx       # Root layout, Google Fonts, Navbar & Footer
│   │   ├── page.tsx         # Home page
│   │   ├── villas/
│   │   │   ├── page.tsx     # Villas catalog
│   │   │   └── [slug]/
│   │   │       └── page.tsx # Dynamic villa detail page
│   │   ├── experiences/
│   │   │   └── page.tsx     # Resort experiences page
│   │   └── contact/
│   │       └── page.tsx     # Contact & inquiry page
│   ├── components/
│   │   ├── layout/          # Navbar.tsx, Footer.tsx
│   │   ├── sections/        # HeroSection.tsx, PhilosophySection.tsx, etc.
│   │   └── ui/              # Button.tsx, Divider.tsx, RevealImage.tsx
│   ├── data/
│   │   ├── villas.ts        # Static typed villa records
│   │   └── experiences.ts   # Static typed experience records
│   └── lib/
│       └── utils.ts         # Class name helpers & formatters (e.g., IDR currency)
├── DESIGN.md                # Mandatory design system rules & guardrails
├── README.md                # Project overview & roadmap
├── next.config.ts
└── package.json
```

---

## 5. Development Workflow (For AI Agents & Contributors)

1. **Read `DESIGN.md` first** before generating any component or CSS.
2. **Build incrementally** — one section or feature per task rather than generating the entire app at once.
3. **Use design tokens strictly** (`bg-surface`, `text-ink`, `bg-accent-green`, `text-accent-clay`, `text-accent-clay-deep` untuk teks kecil, `border-border-sand`). Never use `bg-white`, `text-black`, `shadow-*`, or `rounded-lg`/`rounded-full`.
4. **Prioritize responsiveness** — test mobile (375px), tablet (768px), and desktop (1280px+) layouts.
5. **Use `next/image` with explicit aspect ratios** (`aspect-[4/5]`, `aspect-[3/4]`, `aspect-[16/10]`) to prevent layout shifts.

---

## 6. Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## 7. Roadmap

- [ ] Define design system (`DESIGN.md`) & project architecture (`README.md`)
- [ ] Setup Next.js App Router, Google Fonts & Tailwind v4 `@theme inline` tokens
- [ ] Build global Navbar & Footer
- [ ] Build Home page sections (Hero, Philosophy, Villa Showcase, Experiences)
- [ ] Build `/villas` catalog and `/villas/[slug]` detail page with sticky inquiry panel
- [ ] Build `/experiences` and `/contact` pages
- [ ] Add subtle Framer Motion reveals & Lenis smooth scroll
- [ ] Optimize images, metadata & deploy to Vercel