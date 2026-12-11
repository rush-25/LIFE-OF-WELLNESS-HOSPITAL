# Life of Wellness Hospital — Official Web Application

Official website for **Life of Wellness Hospital** (`No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka`), operating under the trust of the **CGC Foundation** and **Christ's Gospel Church Sri Lanka** with the mission **"Your Health, Our Mission."**

---

## Key Features

- **Responsive Editorial Experience**: Mobile-first design with dedicated desktop mega-menus (`About Us`, `Services`, `Doctors`, `Facilities`, `News & Insights`) and a right-side slide-over mobile accordion drawer.
- **Clinical Services & Department Galleries**: Dedicated pages for **Outpatient Department (OPD)**, **Kidney Dialysis**, **Cardiology & Bypass Heart Surgery** (with auto-playing Bypass Surgery mission video and sound toggle), **Dental Department**, **Diagnostic Services**, **Emergency Care / EDU (24/7)**, and **Counselling & Support**, each featuring department-specific `.webp` photo galleries.
- **Interactive Lightbox Viewer**: Full-viewport React Portal modal with keyboard navigation (`Esc`, `←`, `→`) and locked background scrolling.
- **Interactive Location Map**: Embedded Google Maps view for Seeduwa (`LK · Map View` / `Satellite` toggle, direct Google Maps & Directions links) on both the Home and Contact pages.
- **Accessible Brand System**: Built around the hospital's official palette (`#FFFFF0` Ivory White, `#1B80F3` Primary Blue, `#EC1C25` Emergency Red, `#FFCA02` Yellow Accent, `#17324D` Deep Navy, `#64748B` Slate Grey).

---

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@import 'tailwindcss'`) + CSS custom properties (`src/styles/variables.css`)
- **Icons**: `@phosphor-icons/react`
- **Fonts**: `Plus Jakarta Sans` & `Inter`

---

## Project Structure

```text
LIFE-OF-WELLNESS-HOSPITAL/
├── public/
│   ├── images/
│   │   ├── logo.webp
│   │   ├── favicon.webp
│   │   ├── hospital/
│   │   │   ├── campus/
│   │   │   ├── departments/
│   │   │   ├── facilities/
│   │   │   ├── doctors/
│   │   │   └── patient-care/
│   │   └── services/
│   └── videos/
│       └── bypass-surgery.mp4
├── src/
│   ├── components/
│   │   ├── common/          # Button, SectionTitle, PageLoader, Breadcrumb, BackToTop
│   │   ├── layout/          # Header, Navbar, MobileMenu, Footer, Layout
│   │   └── ui/              # Card, Modal, Accordion
│   ├── data/                # hospitalData, servicesData, doctorsData, facilitiesData, newsData
│   ├── features/            # Feature-scoped pages (home, about, services, doctors, facilities, etc.)
│   ├── hooks/               # useNavigation, useScrollToTop
│   ├── routes/              # AppRoutes, routeConfig
│   ├── styles/              # variables.css
│   ├── types/               # hospital, doctor, service, navigation
│   ├── utils/               # constants, helpers, formatters
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── MEDIA_SUGGESTIONS.md
└── package.json
```

---

## Getting Started

```bash
# Install dependencies (pnpm recommended)
pnpm install

# Start local development server
pnpm dev

# Type-check & build for production
npx tsc --noEmit
pnpm build
```

---

## Contact & Location

- **Address**: No. 385, Colombo Road, Mukalangamuwa, Seeduwa, Sri Lanka
- **24/7 Hotline**: `0112 260 369`
- **Email**: `info@cgchospital.com`
