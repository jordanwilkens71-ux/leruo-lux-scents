# Leruo Lux Scents — Luxury Fragrance & Custom Scent Studio

A full-stack luxury e-commerce web application built for **Leruo Lux Scents**, featuring bespoke scent creation (**The Scent Alchemist Studio**), a categorized catalog of UAE & classic fragrances (**Homme**, **Femme**, **Unisex**), customer account registration with marketing opt-in, and **PayFast South Africa** payment gateway integration.

## Repository Structure

```text
leruo-lux-scents/
├── frontend/                 # Next.js 14+ App Router (Deploy this directory to Vercel)
│   ├── src/
│   │   ├── app/              # Pages, layouts, global styles, PayFast return routes
│   │   └── data/             # Full categorized perfume catalog (65 scents)
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # Node.js + Express + Prisma API & PayFast ITN Webhook
│   ├── prisma/               # PostgreSQL schema & database seed script
│   └── src/                  # Auth, Product, and PayFast Checkout/ITN routes
└── API_DOCUMENTATION.md      # REST API contract & PayFast payload specification
```

## Deploying Frontend to Vercel

1. Push this repository to **GitHub**, **GitLab**, or **Bitbucket** (or upload via Vercel CLI).
2. In the **Vercel Dashboard**, click **Add New Project** and select this repository.
3. Under **Configure Project**, set **Root Directory** to `frontend`.
4. Add your Environment Variables in Vercel:
   - `NEXT_PUBLIC_API_URL`: URL of your deployed backend API (e.g. `https://api.leruoluxscents.co.za`)
5. Click **Deploy**. Vercel will automatically detect Next.js, run `npm run build`, and publish your storefront globally.

## Local Development

### 1. Frontend
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

### 2. Backend & Database
```bash
cd backend
cp .env.example .env
npm install
npx prisma db push
npm run seed
npm run dev
```
