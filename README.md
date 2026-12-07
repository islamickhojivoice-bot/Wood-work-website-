# Prime Woodworks — Website Source & Deployment Guide

Official website for **Prime Woodworks** — Custom Woodworking, Furniture, Kitchens, Wardrobes, and Interior Design serving **Rawalpindi, Islamabad, Murree, and nearby areas**.

- **WhatsApp:** `+92 320 9839180` (`https://wa.me/923209839180`)
- **Email:** `syawan484@gmail.com`

## Pages Included

1. `/` — Home
2. `/kitchen-cabinets` — Kitchen Cabinets
3. `/wardrobes-almari` — Wardrobes & Almari
4. `/wooden-doors` — Wooden Doors
5. `/custom-furniture` — Custom Furniture
6. `/wallpaper-pvc` — Wallpaper & PVC
7. `/ceiling-wall-panels` — Ceiling & Wall Panels
8. `/wood-polish-painting` — Wood Polish & Painting
9. `/home-interiors` — Home Interiors
10. `/about` — About Us
11. `/contact` — Contact Us
12. `/privacy-policy` — Privacy Policy

## Local Development

```bash
npm install
npm run dev
```

Build production static assets into `dist/`:

```bash
npm run build
```

## Customer WhatsApp Order System

The inquiry form validates customer details locally and formats a complete structured brief that opens `https://wa.me/923209839180?text=...`. No form submission is stored in a backend database; if a customer selects project photos, the form clearly guides them to tap the attachment icon inside the opened WhatsApp chat to transmit image files.

## SEO, Analytics & Search Indexing Setup

1. **Custom Domain:** Replace `https://primewoodworks.pk` in `index.html`, `public/sitemap.xml`, `public/robots.txt`, and `src/data/business.ts` with your live domain.
2. **Google Search Console:** Replace `REPLACE_WITH_GOOGLE_SEARCH_CONSOLE_TOKEN` in `index.html` (or set `VITE_GSC_VERIFICATION` in environment variables during build).
3. **Google Analytics 4 (Optional):** Set `VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX` in your build environment.
4. **IndexNow:** After deploying live, verify `https://yourdomain.com/primewoodworks-indexnow-key.txt` resolves, then run:
   ```bash
   SITE_HOST=yourdomain.com INDEXNOW_KEY=primewoodworks-indexnow-key node scripts/submit-indexnow.mjs
   ```

## Deployment Options

### Option A: Cloudflare Pages (Recommended)
1. Push this repository to GitHub.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Set Build command: `npm run build`
4. Set Build output directory: `dist`
5. `public/_redirects` automatically routes all 12 SPA paths cleanly.

### Option B: GitHub Pages
1. Push to the `main` branch on GitHub.
2. In **Repository Settings → Pages**, set **Source** to **GitHub Actions**.
3. The included `.github/workflows/deploy-pages.yml` builds and publishes `dist/`.
4. `public/404.html` and the redirect decoder in `index.html` ensure direct navigation to service URLs works cleanly. Note: If deploying to a project subpath (`https://<user>.github.io/<repo>/`) instead of a custom domain, set `base: '/<repo>/'` in `vite.config.ts` and update `pathSegmentsToKeep = 1` in `public/404.html`.
