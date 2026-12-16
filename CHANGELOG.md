# Changelog

All notable changes to this project are documented here.

## Final pass

- Added shared SEO metadata, canonical URLs, Open Graph/Twitter tags, JSON-LD, `sitemap.xml`, `robots.txt`, SPA fallback files and legacy `.php` redirects.
- Split all routes with `React.lazy` and added a branded route fallback.
- Dynamically imported GSAP, ScrollTrigger and Lenis; pinned animations now refresh after route changes, image loads and font loads.
- Replaced per-frame React state updates with direct DOM updates for counters and cached pointer bounds for cursor effects.
- Removed expensive/flickering effects: global lag smoothing, filter blur, blur shimmer and SVG path-length animation.
- Added keyboard focus trapping for the mobile menu, a skip link, stronger focus rings, accessible team cards, larger carousel targets, form error summary and live regions.
- Raised low-contrast text and reduced placeholder language across the site.
- Replaced unsupported stats, fake milestone years, named-team placeholders and generic social links with client-safe copy.
- Added responsive image `srcset`/`sizes`, explicit dimensions, lazy loading, async decoding and hero image preload.
- Moved the hero image and Inter/Space Grotesk fonts to local WebP/WOFF2 assets to remove third-party render blocking.
- Added handover docs, environment example and Prettier configuration.
- Final local QA: lint clean, production build clean, CDP route/form/interaction checks pass at 375/768/1280/1536px with no console errors, Lighthouse home 84/100/100/100 (performance/accessibility/best practices/SEO).

## Client confirmations before launch

These items use safe generic copy in the UI and should be replaced with approved details when available:

- Real names, portraits and role notes for the four team cards in `src/data/about.js`. Current images are Unsplash placeholders with neutral labels.
- Approved social profile URLs for `site.contact.social` in `src/data/site.js`. The array is intentionally empty until approved links are supplied.
- Actual business reply-time commitment if it differs from “We reply within one working day”.
- Real project imagery/case-study details for `src/data/home.js` if the current Unsplash work tiles should not represent client work.
- Final production domain in `site.url`, `index.html`, `public/sitemap.xml` and JSON-LD if it changes from `https://e2ecybersolutions.com`.
- Live form delivery: set `VITE_FORM_ENDPOINT` (and EmailJS variables where used). Without it forms remain in demo mode.
- Optional: analytics, conversion tracking and an approved OG image if the generated `public/og-image.svg` should be replaced.
