# Might Chem Website

A full website for Might Chem, a cleaning, hygiene and safety products supplier in Linbro Park,
Johannesburg. Built from the company's own product catalogue and product photography.

## Tech stack

- **React 19 + TypeScript** — component-based UI
- **Vite** — build tool and dev server
- **React Router** — client-side routing (Home, About, Products, category pages, Gallery, Contact)
- **Tailwind CSS v4** — styling, using a custom Might Chem colour theme matched to the catalogue's
  brand colours and category colours

## Project structure

```
mightchem-site/
├── public/
│   ├── images/
│   │   ├── brand/        # Logo, icon and favicons (extracted from the catalogue)
│   │   ├── hero/         # Category banner background photos (from the catalogue's section pages)
│   │   └── products/     # Real product photography supplied by Might Chem
│   ├── _redirects        # Netlify SPA routing rule
├── src/
│   ├── components/       # Navbar, Footer, ProductCard, CategoryCard, PageHero, etc.
│   ├── data/
│   │   ├── categories.ts     # All product categories & products (editable content)
│   │   ├── categoryStyles.ts # Tailwind colour classes per category
│   │   └── site.ts           # Company name, address, phone, email
│   ├── pages/            # Home, About, Products, CategoryPage, Gallery, Contact, NotFound
│   ├── App.tsx            # Routes
│   └── index.css          # Tailwind import + theme tokens
├── vercel.json            # Vercel SPA rewrite rule
└── package.json
```

## Editing content

Almost everything you'll want to change lives in **`src/data/`**:

- **`site.ts`** — company name, address, phone number, email. Update this if contact details change.
- **`categories.ts`** — every category, product name, product code, description and photo. Add a
  new product by adding an object to the relevant category's `products` array. To add a photo,
  drop the image into `public/images/products/` and reference it as `/images/products/your-file.jpg`.

No code knowledge is required for simple text or photo swaps — just edit the relevant line in
`categories.ts` or `site.ts`.

## Running locally

```bash
npm install
npm run dev
```

Visit the URL shown in the terminal (usually `http://localhost:5173`).

## Building for production

```bash
npm run build
```

This outputs a static site to the `dist/` folder, ready to upload to any static host.

To preview the production build locally:

```bash
npm run preview
```

## Deploying

The site is a static single-page app, so it can be hosted anywhere that serves static files
(Netlify, Vercel, cPanel, GitHub Pages, etc.). Because it uses client-side routing, the host must
be configured to serve `index.html` for all routes:

- **Netlify** — the included `public/_redirects` file handles this automatically.
- **Vercel** — the included `vercel.json` handles this automatically.
- **Other static hosts (e.g. shared cPanel hosting)** — add a rewrite rule so that any unknown path
  serves `/index.html` (commonly an `.htaccess` rule for Apache).

## Things that need your input before going live

- **Contact form**: the form on the Contact page opens the visitor's email app with their message
  pre-filled (via a `mailto:` link) — this works without any backend, but messages aren't logged
  anywhere. If you'd like form submissions collected automatically (e.g. emailed to you without the
  visitor needing an email client, or saved somewhere), connect a form service such as
  [Formspree](https://formspree.io) or [EmailJS](https://www.emailjs.com) — both have free tiers and
  only need a small change to `src/pages/Contact.tsx`.
- **Domain & hosting**: the site isn't live anywhere yet — it needs a domain (e.g. mightchem.co.za)
  pointed at whichever host you choose.
- **Full catalogue / pricing**: the Products pages show a representative selection from each
  category using your real product photos. For the full line of ~200 SKUs with pricing, the current
  approach is to keep pointing customers to a downloadable PDF catalogue or a "contact us for a
  quote" flow (already in place) — let us know if you'd rather have every single SKU listed on the
  site itself.
- **Analytics**: no analytics (e.g. Google Analytics / Plausible) is installed. Let us know if
  you'd like visitor tracking added.
