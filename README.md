# Rio Breeze Website

A responsive marketing website for Rio Breeze, a Nairobi family destination combining a restaurant, swimming pools, Lunar Park, and event space.

## Features

- Editorial, mobile-first landing page with custom CSS illustrations
- Restaurant, pool, playground, and visitor information sections
- Interactive guest review carousel
- Availability modal with date, arrival time, group size, and visit type
- Responsive navigation and accessible reduced-motion support
- SEO metadata configured for the Rio Breeze venue

## Technology

- TanStack Start
- React 19
- TanStack Router
- TypeScript
- Tailwind CSS 4 and custom CSS
- Lucide icons
- Netlify deployment integration

## Run Locally

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

The Vite development server runs on port `3000` by default. For local Netlify emulation, use:

```bash
netlify dev --port 8889
```

## Production

Netlify runs `npm run build` and publishes the generated TanStack Start output according to `netlify.toml`.
