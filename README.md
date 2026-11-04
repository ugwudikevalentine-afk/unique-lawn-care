# Oakline Outdoor Co. — Marketing Website

A professional, conversion-focused 5-page marketing website for a fictional residential landscaping company in the Raleigh-Durham, NC area.


## Tech Stack

- Framework: Next.js 16 (App Router, Turbopack)
- Language: TypeScript 5
- Styling: Tailwind CSS 3
- Animation: Framer Motion
- Forms: React Hook Form 7 + Zod 3
- Icons: Lucide React
- Fonts: Plus Jakarta Sans + Inter (via next/font)
- Images: Unsplash (via next/image)


## Getting Started

Prerequisites: Node.js 18.18+ and npm 9+.

Installation:

    cd oakline-outdoor
    npm install

Development server:

    npm run dev

Open http://localhost:3000 in your browser.

Production build:

    npm run build
    npm start


## Project Structure

    src/
      app/
        layout.tsx          — Root layout, fonts, metadata
        page.tsx            — Home page
        globals.css         — Tailwind directives + custom utilities
        sitemap.ts          — Dynamic sitemap generation
        robots.ts           — Robots.txt configuration
        _not-found/page.tsx — Custom 404 page
        services/page.tsx   — Services overview
        projects/page.tsx   — Project gallery + detail modal
        about/page.tsx      — About / story / process
        contact/page.tsx    — Contact form + info
      components/
        layout/
          Header.tsx        — Sticky nav + mobile menu
          Footer.tsx        — Site footer + social links
          MobileActionBar.tsx — Fixed bottom CTA bar
        sections/
          Hero.tsx, FeaturedServices.tsx, FeaturedProjects.tsx,
          Testimonials.tsx, CtaBanner.tsx, ServiceDetail.tsx,
          ProcessSteps.tsx, and more
        ui/
          AnimateOnScroll.tsx, StaggerChildren.tsx,
          ComparisonSlider.tsx, ProjectDetailModal.tsx,
          FaqAccordion.tsx, EstimateForm.tsx
      config/
        business.ts   — Company info, hours, SEO
        services.ts   — Service definitions
        projects.ts   — Project portfolio data
        navigation.ts — Nav links
        faq.ts        — FAQ entries
      lib/
        utils.ts      — cn() helper


## Configuration

### Business Information

Edit src/config/business.ts to update company name, phone, email, address, service areas, business hours, social media URLs, and SEO defaults.

### Services and Projects

Edit src/config/services.ts to add, remove, or reorder services. Edit src/config/projects.ts to manage the portfolio gallery.

### Form Backend (Formspree)

1. Create a free account at formspree.io
2. Create a new form and copy the endpoint URL
3. Create a .env.local file in the project root with this single line:

    NEXT_PUBLIC_FORM_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID

Without this variable, form submissions log to the browser console for development purposes.


## Deployment

### Vercel (Recommended)

1. Push the project to a GitHub repository
2. Import it at vercel.com/new
3. Add NEXT_PUBLIC_FORM_ENDPOINT as an environment variable in the Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

### Other Platforms

The project produces a standard Next.js build and can be deployed to Netlify (with the Next.js runtime plugin), AWS Amplify (native Next.js support), or any self-hosted Node server using npm run build followed by npm start.


## Customization Guide

### Colors and Design Tokens

Edit tailwind.config.ts to change the color palette. Key tokens and their defaults:

- primary (#2D6A4F) — Buttons, links, accents
- primary-dark (#1B4332) — Hover states, headings
- primary-light (#95D5B2) — Subtle backgrounds
- neutral-900 (#1A1A2E) — Headings, dark text
- accent-warm (#E8DCC8) — Warm accent elements

### Images

Replace Unsplash URLs in src/config/projects.ts and individual component files with your own images. For local images, place them in the public/images/ directory and reference them as src="/images/filename.jpg".

### Fonts

Edit the next/font/google imports in src/app/layout.tsx to swap typefaces.


## Accessibility

- Skip-to-content link (press Tab on page load to reveal)
- Semantic HTML landmarks (header, main, footer, nav)
- ARIA labels on all icon-only buttons
- Focus-visible rings on every interactive element
- Focus trap in modals and mobile menu
- prefers-reduced-motion respected (animations disabled when OS setting is on)
- Keyboard-navigable comparison slider and accordion
- Sufficient color contrast ratios meeting WCAG AA


## Performance Notes

- All images use next/image with automatic WebP/AVIF conversion, lazy loading, and responsive sizing
- Fonts use display swap to prevent invisible text during load
- Framer Motion components are client-side only
- Server Components used wherever possible for minimal JavaScript
- Turbopack enabled for fast development builds


## License

This is a fictional demo project for portfolio and educational purposes.