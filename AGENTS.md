# Rio Breeze Project Guide

## Overview

This project is a single-page marketing website for Rio Breeze, a family restaurant, swimming pool, playground, and event venue in Nairobi. It is built with TanStack Start and deployed on Netlify.

## Architecture

- `src/routes/__root.tsx` defines the HTML shell and site metadata.
- `src/routes/index.tsx` contains the complete landing page, content data, and client-side interactions.
- `src/styles.css` contains the visual system, responsive layouts, illustrations, and motion.
- `src/router.tsx` configures TanStack Router with generated file-based routes.
- `public/` contains static files served from the site root.
- `netlify.toml` contains Netlify build and development settings.

## Conventions

- Use TypeScript and React function components.
- Keep route components in `src/routes/` and follow TanStack file-based routing conventions.
- Use `lucide-react` for interface icons rather than emoji or custom icon fonts.
- Keep reusable brand colors and design tokens as CSS variables in `src/styles.css`.
- Preserve responsive behavior at the existing `980px` and `640px` breakpoints.
- Animate only opacity and transforms, and respect `prefers-reduced-motion`.
- Use semantic landmarks, descriptive labels, and visible focus states for interactive controls.

## Design Decisions

The site uses CSS-built editorial illustrations instead of remote image dependencies. This keeps the experience reliable while giving Rio Breeze a distinctive visual identity based on warm earth tones, pool blue, and Kenyan hospitality. Availability checking is currently a client-side demonstration that directs guests to the reservation phone number for confirmation.

## Common Commands

```bash
npm run dev
npm run build
```
