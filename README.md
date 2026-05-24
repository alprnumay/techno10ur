# TECHNO10UR

Modern multilingual product showcase and WhatsApp order request site for TECHNO10UR in Manavgat / Antalya.

## Stack

- React + Vite + TypeScript
- Tailwind CSS
- Firebase Auth for admin login
- Firestore for products and lightweight counters
- Cloudinary unsigned uploads for product images
- Browser-side image compression before upload

## Setup

1. Copy `.env.example` to `.env`.
2. Fill Cloudinary values and confirm Firebase, `VITE_ADMIN_EMAIL`, and `VITE_WHATSAPP_NUMBER`.
3. In Cloudinary, create a restricted unsigned upload preset for `techno10ur/products`.
4. In Firebase Auth, create the admin user with the same email as `VITE_ADMIN_EMAIL`.
5. Deploy `firestore.rules` after confirming the admin email is correct.

```bash
npm install
npm run dev
```

## Image Optimization

Admin uploads are optimized before Cloudinary upload:

- Max dimension: 1200x1200
- Target max size: about 400 KB
- Quality: about 0.8
- Output format: WebP
- Original large phone photos are not uploaded directly

Public product cards use Cloudinary transformations around 500x500 with `f_auto,q_auto`. Admin previews and future large views can use larger optimized transformations without serving original images.

## Mobile And Turkish Text

The public site is mobile-first: compact header, large tap targets, sticky product search, horizontal category chips, one-hand cart access, and a floating cart button on phones.

Turkish text is stored directly as UTF-8 strings, so labels like `Ürünler`, `Sepete Ekle`, `Stokta Var`, and WhatsApp messages preserve Turkish characters.

## Build

```bash
npm run lint
npm run build
```
