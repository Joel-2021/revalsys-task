# TechBazaar

TechBazaar is a modern mini e-commerce product showcase built with Next.js App Router, TypeScript, Tailwind CSS, and a lightweight Context API cart. It presents a premium dark UI for curated tech gadgets with search, category filtering, product detail pages, cart management, and mock localStorage login.

## Tech Stack

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Context API for cart state
- Static JSON product data
- `next/image` for optimized product imagery

## Getting Started

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production build:

```bash
npm run build
npm run start
```

Lint:

```bash
npm run lint
```

## Project Structure

```text
app/
  about/
  cart/
  contact/
  login/
  products/
components/
data/
hooks/
lib/
store/
types/
```

Key files:

- `data/products.json`: local catalog with 10 sample gadgets.
- `lib/products.ts`: typed product helpers and currency formatting.
- `store/cart-context.tsx`: cart state, localStorage persistence, and toast notification.
- `hooks/useAuth.ts`: mock login and guest user localStorage helpers.
- `components/ProductExplorer.tsx`: client-side search and category filtering.

## SEO Implementation

- Root metadata is defined in `app/layout.tsx` with title templates, description, and Open Graph defaults.
- Each route exports `metadata` with page-specific titles and descriptions.
- Product detail pages use `generateMetadata` for product-specific SEO.
- Pages use semantic landmarks, single primary `h1` headings, and structured section headings.
- Product and hero media use `next/image` with descriptive alt text and responsive `sizes`.

## Performance Considerations

- Pages are Server Components by default.
- Client Components are limited to interactive UI: navbar menu/cart badge, product filters, cart controls, add-to-cart, and login.
- Static product data avoids runtime API latency.
- Dynamic product routes use `generateStaticParams`.
- Loading skeletons are included through App Router `loading.tsx` files.
- Images are served through Next image optimization with a scoped Unsplash remote pattern.

## AI-Assisted Development Notes

This project was generated with AI assistance following the repository instruction to consult the local Next.js 16 documentation before implementation. The implementation uses the current async `params` pattern for dynamic App Router pages and keeps interactivity in small client-side boundaries.
