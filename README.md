# Spark — Sito marketing

Sito multipagina per Spark, piattaforma SaaS italiana per l'automazione del calcolo delle provvigioni di vendita (reti agenti assicurative, dealer telco/energia, distribuzione).

## Stack

- [Astro 4](https://astro.build) in modalità `hybrid` (pagine statiche + endpoint API serverless)
- [Tailwind CSS 3](https://tailwindcss.com) con design token custom in `tailwind.config.mjs`
- Adapter [Vercel](https://vercel.com) per il deploy
- Sitemap generata automaticamente da `@astrojs/sitemap`, `robots.txt` in `public/`
- Zero librerie JS client: micro-interazioni in vanilla JS (navbar, fade-in con Intersection Observer, validazione form)

## Comandi

```bash
npm install      # installa le dipendenze
npm run dev      # dev server su http://localhost:4321
npm run build    # build di produzione in dist/
npm run preview  # anteprima della build
```

## Struttura

- `src/layouts/BaseLayout.astro` — layout condiviso con SEO, Open Graph, font e fade-in on scroll
- `src/components/` — Navbar, Footer, Hero, FeatureSection, CTASection, FAQ, PricingCard, LogoBar, TestimonialCard, SolutionTemplate
- `src/components/mockups/` — mockup di prodotto in puro HTML/CSS (dashboard, motore di calcolo, portale agente, ciclo di chiusura, estratti conto verticali)
- `src/pages/` — homepage, prodotto, soluzioni (assicurazioni, dealer, distribuzione), prezzi, risorse, richiedi-demo, privacy, cookie-policy
- `src/pages/api/lead.ts` — endpoint di raccolta lead del form demo (placeholder: vedi TODO nel file per collegare Supabase/Klaviyo)

## Deploy su Vercel

Il progetto è già configurato con l'adapter Vercel: basta importare il repository su Vercel e fare il deploy. Aggiornare `site` in `astro.config.mjs` con il dominio definitivo.
