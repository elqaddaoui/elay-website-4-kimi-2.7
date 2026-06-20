# ELAY DIGITAL

A premium, production-ready digital agency website built with React, Vite, TailwindCSS, and Framer Motion. Inspired by the quality level of Apple, Stripe, Linear, Cuberto, and Awwwards Site of the Day winners.

## Project Overview

- **Name:** ELAY DIGITAL
- **Goal:** Create a world-class digital agency presence that communicates premium creative technology services with cinematic motion and advanced interaction design.
- **Features:**
  - Hero section with animated background and floating gradient shapes
  - Services showcase with seven core offerings
  - Filterable portfolio gallery with 36 realistic projects
  - About section with agency story and values
  - Animated six-step process timeline
  - Animated results and statistics counters
  - Premium testimonials carousel
  - Interactive FAQ accordion
  - Contact section with phone, WhatsApp, and form
  - Premium footer with navigation and social links

## URLs

- **Production:** https://elaydigital.com/
- **Repository:** Local development at `/home/user/webapp`

## Tech Stack

- **Framework:** React 18 + Vite 5
- **Styling:** TailwindCSS 3 + custom glassmorphism utilities
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **SEO:** React Helmet Async + structured data + sitemap
- **Deployment:** Cloudflare Pages (via Wrangler)

## Project Structure

```
webapp/
├── index.html                  # SEO-optimized HTML shell
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── tsconfig.json
├── public/
│   ├── sitemap.xml
│   └── robots.txt
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── AnimatedText.jsx
    │   ├── CursorGlow.jsx
    │   ├── FloatingShape.jsx
    │   ├── GradientBackground.jsx
    │   ├── MagneticButton.jsx
    │   ├── Navigation.jsx
    │   ├── RevealOnScroll.jsx
    │   ├── SEO.jsx
    │   └── SectionHeader.jsx
    ├── pages/
    │   ├── Hero.jsx
    │   ├── Services.jsx
    │   ├── Portfolio.jsx
    │   ├── About.jsx
    │   ├── Process.jsx
    │   ├── Results.jsx
    │   ├── Testimonials.jsx
    │   ├── FAQ.jsx
    │   ├── Contact.jsx
    │   └── Footer.jsx
    ├── data/
    │   ├── portfolio.js
    │   ├── testimonials.js
    │   └── faqs.js
    ├── hooks/
    │   ├── useMediaQuery.js
    │   └── useScrollProgress.js
    ├── animations/
    │   └── variants.js
    └── utils/
        └── formatters.js
```

## Available Scripts

```bash
npm run dev          # Start Vite development server
npm run build        # Build production assets
npm run preview      # Preview production build
npm run deploy       # Build and deploy to Cloudflare Pages
npm run format       # Format code with Prettier
```

## Local Development

```bash
cd /home/user/webapp
npm install
npm run dev
```

Open http://localhost:3000 to view the site.

## Deployment

Build the project first:

```bash
npm run build
```

Then deploy with Wrangler:

```bash
npx wrangler pages deploy dist
```

## SEO & Accessibility

- Semantic HTML structure and ARIA labels
- Open Graph and Twitter Card meta tags
- JSON-LD structured data for Organization and WebSite
- Sitemap.xml and robots.txt
- Reduced motion support for accessibility
- Mobile-first responsive design
- Lighthouse-optimized performance configuration

## Contact

- **Phone:** (+212) 0626900460
- **WhatsApp:** (+212) 0708014480
- **Email:** hello@elaydigital.com
- **Location:** Morocco — Serving Global Brands

---

Built with passion by ELAY DIGITAL.
