# Divya's Homestay

A lightweight, responsive Vite website.
## Vite setup

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Build for production with `npm run build`. Preview the production output with `npm run preview`.

## Cloudflare Pages

The project is configured for Cloudflare Pages:

- Framework preset: **Vite**
- Build command: `npm run build`
- Build output directory: `dist`
- Node.js: use version 22 or newer

For Git deployments, connect the repository and set those values in the Cloudflare Pages dashboard. Cloudflare will automatically use `wrangler.toml`.

If Cloudflare Pages has a deploy command configured, set it to `npx wrangler pages deploy dist --project-name=home-stay` or leave the deploy command blank and use standard Pages build-and-output deployment. Do not configure `npx wrangler deploy` for a Pages-only project; this repository includes a compatible Workers asset configuration as a fallback, but Pages deployment is preferred.

To deploy directly with Wrangler:

```bash
npx wrangler login
npm run deploy
```

## Booking and enquiries

- The original hidden availability widget had no working backend: its action was `#`, with no method or named inputs. With the owner's approval, the new widget validates dates and opens WhatsApp with dates, adults, children, and the original Laxaries, Deluxe, Signature, and Couple room-type labels. This requests availability; it does not confirm a reservation.
- The contact form preserves the original Jotform embed, form ID `262833319679066`, and provider-controlled action, method, and field names. An external link is available if embedding is blocked. No live enquiry submissions were made during development.
- The Google Maps embed preserves the original site's location. WhatsApp and individual room links use `+91-89210-19914`.
- Guest-book copy is explicitly marked as a placeholder, not a verified testimonial. Replace it with approved guest reviews before representing any text as guest feedback.

## Images and content

All 22 original image assets (including the logo), original substantive copy, contact details, and all ten gallery photographs are retained. Optimized JPEG derivatives are used for the original large landscape and room photographs. The existing site's favicon URL returned 404, so it is not referenced.

The additional Kerala backwater hero is from [Unsplash's image service](https://images.unsplash.com/photo-1602216056096-3b40cc0c9944). It is a Kerala destination image, not a claim that the pictured boat belongs to the homestay. Original property photos are used throughout the story, rooms, gallery, and courtyard sections.

Fonts are loaded from Google Fonts with system fallbacks. All photography is stored locally. Below-the-fold images and embeds are lazy-loaded.

## Accessibility

Includes semantic sections, labelled fields, native date validation, touch-friendly controls, keyboard navigation, a skip link, reduced-motion support, and a native modal gallery with Escape and arrow-key controls.
