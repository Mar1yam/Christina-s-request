# Boujee Foods website

React + Vite + TypeScript + Tailwind CSS v4 + React Router + Lucide. Static output, ready for S3 + CloudFront.

## Run

```bash
npm install
npm run dev          # local dev server
npm run typecheck    # tsc --noEmit
SITE_URL=https://your-domain npm run build   # builds dist/ and writes sitemap.xml, robots.txt, canonical URLs
```

`SITE_URL` is required for correct canonical/sitemap/Open Graph URLs. It is unset in the repo because the final domain has not been supplied.

## Deploy (S3 + CloudFront)

Upload `dist/` to the bucket. Because the app uses client-side routing, add CloudFront custom error responses
for 403 and 404 that return `/index.html` with status 200. Long-cache `/assets/*`, `/images/*` and `/video/*`.

## Content rules

- `src/data/site.ts` holds business facts (phone, email, social links, service area, career start year).
- Images live in `public/images` (WebP, multiple widths) and are described in `src/data/images.ts`.
- Hero video is `public/video/hero-loop.mp4`. It starts after page load and is skipped for reduced-motion and data-saver visitors.

## Inquiry form

The form on `/events` does not send anything until you pick a form service.

- Set `VITE_FORM_ENDPOINT` at build time (for example a Formspree endpoint, `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx npm run build`). The form then POSTs JSON and only reports success on a 2xx reply.
- If it is not set, the button reads "Compose Email" and opens the visitor's email app with the message pre-written to the business email. The page says nothing was sent until they press send.
- Test the real endpoint with a live submission before launch.

## Status

All four pages are built: Home, About, Menu, Events & Contact. Menu items marked for client confirmation are visible by adding `?review=1` to `/menu`.
# Christina-s-request
