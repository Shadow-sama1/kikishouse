# Kiki's House

A production-ready Astro single-page fashion storefront with a minimal server endpoint for contact messages.

## Stack

- Astro with server output and the Vercel adapter
- TypeScript and scoped/global CSS
- Local, self-hosted Inter and Unbounded fonts
- Astro image optimization
- Vercel server endpoint with validation, honeypot protection, and basic rate limiting

## Local setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:4321`.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `PUBLIC_WHATSAPP_NUMBER` | International WhatsApp number without `+`, for example `2348012345678`. |
| `PUBLIC_SITE_URL` | Canonical production URL, for example `https://kikishouse.vercel.app`. |
| `FEEDBACK_WEBHOOK_URL` | Secure webhook that receives contact-form submissions. Keep this server-only. |

The contact endpoint returns `503` until `FEEDBACK_WEBHOOK_URL` is configured. Use a private webhook or form relay that accepts JSON.

## Customize

- **Logo:** replace `src/assets/logo.svg`. The component automatically keeps the wordmark fallback.
- **Preloader:** replace `src/assets/preloader.png` with your 320×320 (or larger square) PNG.
- **WhatsApp number:** set `PUBLIC_WHATSAPP_NUMBER`; all order links are centralized in `src/utils/whatsapp.ts`.
- **Products:** edit `src/data/products.ts`. Add local images in `src/assets/products/` and import them there.
- **Lookbook:** replace the four SVGs in `src/assets/lookbook/`.
- **Social links:** update the links in `Contact.astro` and `Footer.astro`.
- **Real testimonials:** replace the placeholder quotes in `Testimonials.astro` only with permission and accurate attribution.
- **Contact delivery:** point `FEEDBACK_WEBHOOK_URL` to your secure webhook. Never expose webhook secrets in `PUBLIC_` variables.

## Commands

```bash
npm run dev
npm run build
```

`npm run build` runs Astro's type and content checks before producing the server build.

## Deploy to Vercel

1. Push the project to a Git repository.
2. Import it into Vercel.
3. Add `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_SITE_URL`, and `FEEDBACK_WEBHOOK_URL` in Project Settings → Environment Variables.
4. Deploy. Vercel detects Astro and uses `@astrojs/vercel`.
5. Replace the example sitemap domain in `public/robots.txt` with the production URL.

## Asset TODOs

- Replace the placeholder preloader PNG and logo with final brand assets.
- Replace the illustrative product and lookbook SVGs with licensed photography.
- Replace placeholder social URLs and testimonial attribution.
