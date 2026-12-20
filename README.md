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
