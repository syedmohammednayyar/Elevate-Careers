# Elevate Careers

Premium career consulting website — resume building, interview prep, placement assistance, LinkedIn optimization, and professional mentoring.

**Tagline:** Transforming Careers. Empowering Futures.

## Tech Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Getting Started

```bash
cd elevate-careers
npm install
npm run dev
```

Or double-click **`start-dev.bat`** on Windows, then open http://localhost:3000

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero, stats, services, roadmap, stories, testimonials, FAQ, CTA |
| `/services` | All career programs |
| `/about` | Mission, vision, values |
| `/contact` | Lead capture form + FAQ |

## Configuration

Edit `src/lib/constants.ts`:

- `whatsapp` — your WhatsApp number (country code, no +)
- `url` — production domain for SEO

## Build

```bash
npm run build
npm start
```

## Features

- Animated upward-arrow logo
- Lead capture form (hero + contact)
- WhatsApp floating button
- FAQ accordion
- SEO metadata, JSON-LD, sitemap, robots.txt
- Mobile responsive
