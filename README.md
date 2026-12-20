# Krishna Dor

A mobile-first storefront starter for Krishna Dor, a handmade and crochet brand.

## Stack
- React 18
- Vite
- Tailwind CSS 3
- React Router
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
npm run preview
```

## Product content

Initial sample products live in `src/data/products.js`. Replace the sample content and image URLs with real product photography, prices, availability and descriptions before publishing.

## WhatsApp ordering

Set `VITE_WHATSAPP_NUMBER` in a local `.env` file to the business WhatsApp number in international format, without the leading + or spaces. Example:

```env
VITE_WHATSAPP_NUMBER=919876543210
```

Do not commit private credentials or customer data.

## Deployment

The app is a static Vite site and can be deployed to a static hosting provider. Connect this repository to your chosen host and use `npm run build` with `dist` as the output directory.

**Commercial hosting note:** Check the current terms of your chosen hosting provider's free plan before deploying a live business store.


## Product catalogue and local dashboard

The storefront loads product data at runtime from `public/products.json`. Product images remain ordinary files in `public/images/`; add or replace those files in GitHub and reference them with root-relative paths such as `/images/products/example.webp`.

### Edit products

1. Run the project locally with `npm install` and `npm run dev`.
2. Open `http://localhost:5173/admin`.
3. Add, edit, search, filter, mark unavailable, or delete products.
4. Select **Download JSON** to export the validated `products.json` file.
5. Replace `public/products.json` with the downloaded file and commit/push it to GitHub.
6. The next deployment serves the updated catalogue.

You can also import an existing `products.json` into the dashboard before editing. The dashboard runs entirely in the browser: edits are not persisted to GitHub automatically, and its `/admin` route has no authentication. Use it locally on a trusted computer; do not treat the deployed route as a private or secure admin panel. Never add a GitHub token or other secret to frontend code.

Product records support `id`, `name`, `category`, `description`, `images`, `tag`, optional numeric `price`, `available`, and `tags`. The `tags` array currently accepts `recommended` and `festival`; either or both can be selected in the dashboard. These labels are displayed on storefront product cards.
