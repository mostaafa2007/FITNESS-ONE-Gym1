# FITNESS ONE GYM — Bilingual Web Platform & Admin System

A complete bilingual **Arabic (`ar`, default, full RTL)** and **English (`en`, LTR)** website and protected `/#/admin` management dashboard built for **FITNESS ONE GYM** (NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar).

> **Stack & Database Note**: This app runs on **React 19 + Vite 8 + TypeScript + Tailwind CSS v4 + Framer Motion** and persists data using **Firebase Firestore + Google Authentication** (configured in `firebase-applet-config.json` and secured by `firestore.rules`). Cloud SQL Developer Edition was unavailable due to a project-level quota limit, so Firebase was provisioned as the live backend. An equivalent 13-table PostgreSQL/Supabase schema with RLS policies is included at `supabase/migrations/001_initial_schema.sql` as an optional migration reference.

---

## Business Facts & Content Rules

- **Name**: `FITNESS ONE GYM`
- **Location**: NEAR MAJLIS HYPERMARKET, C Ring Road, Doha, Qatar (`NEAR MAJLIS HYPERMARKET، الطريق الدائري الثالث، الدوحة، قطر`)
- **Phone**: `+974 3120 2666`
- **Instagram**: `https://www.instagram.com/fitnessone_qa/`
- **Google Maps**: `https://maps.app.goo.gl/zQouDYrsKZPDocfBA`
- **Photography**: Uses all 10 uploaded photographs and brand graphics stored under `public/assets/aistudio/`.
- **Transformation Record**: Preserves **Coach FAYIS** exactly as supplied (`BEFORE: 72 KG` / `AFTER: 59 KG`).
- **Pending Management Confirmation**:
  - **Opening Hours**: `OPEN 24/7` appears on the original flyer, so `hoursConfirmed` defaults to `false` until confirmed inside `#/admin`.
  - **Membership Prices**: No prices are fabricated; plans default to *"Price Upon Inquiry"* / *"السعر عند الاستفسار"* until edited in `#/admin`.
  - **WhatsApp**: Disabled by default (`whatsappEnabled: false`, `whatsappNumber: ""`) until confirmed and enabled inside `#/admin`.

---

## Project Structure

- `index.html` — Arabic-default (`lang="ar" dir="rtl"`) metadata, `Cairo` / `Barlow Condensed` / `Plus Jakarta Sans` fonts, `hreflang`, and `HealthClub` JSON-LD.
- `public/assets/aistudio/` — All 10 original uploaded gym photographs and promotional graphics.
- `public/sitemap.xml` & `public/robots.txt` — Bilingual SEO sitemap and crawl rules (replace `https://example.com` with your live domain before launch).
- `src/i18n/types.ts` — Hash routing (`#/ar/...`, `#/en/...`, `#/admin`) and bilingual SEO titles/descriptions for all 9 public pages.
- `src/data/defaults.ts` — Verified bilingual fallback defaults for settings, 9 facilities, 9 services, unpriced membership plans, 10 gallery assets, and Coach FAYIS.
- `src/lib/firebase.ts` & `src/lib/firestoreService.ts` — Explicit-database Firestore initialization, Google Sign-In, typed CRUD, reference code generation (`FO-XXXXXX` / `FC-XXXXXX`), audit logging, and formula-safe CSV export.
- `src/pages/` — All 9 bilingual public views (`HomeView`, `AboutView`, `FacilitiesView`, `ServicesView`, `PersonalTrainingView`, `TransformationsView`, `GalleryView`, `MembershipsView`, `ContactView`) plus `AdminDashboard`.
- `src/components/admin/AdminCatalogPanels.tsx` — CRUD panels for membership plans, promotions, services, gallery, and trainers.
- `firestore.rules` & `firebase-blueprint.json` — Deployed Firestore security rules and schema blueprint.
- `supabase/migrations/001_initial_schema.sql` — Optional PostgreSQL/Supabase DDL reference with RLS.

---

## Admin Setup & First Launch

1. In the **Firebase Console** (`cedar-yucca-p3bk6`), go to **Authentication → Sign-in method** and enable **Email/Password**.
2. Under **Authentication → Users**, create the admin account **`mostafahany7002@gmail.com`** with your chosen strong password (never commit or hardcode passwords in code).
3. Open `/#/admin` (Arabic RTL dashboard), sign in with **`mostafahany7002@gmail.com`** and your password, and verify the email address using the in-app verification button if not yet verified.
4. In the **نظرة عامة** tab, click **تهيئة قاعدة البيانات** to populate Firestore collections with the verified defaults.
5. Use **الإيميل وكلمة المرور** inside the dashboard anytime to securely update your password or email via Firebase Auth re-authentication.
6. Visit **الإعدادات والمحتوى** to confirm operating hours (`hoursConfirmed`), add/enable WhatsApp, or update the address/map/SEO copy.

To grant additional staff admin access, add their Firebase Auth `uid` as a document in the Firestore `admins` collection with role metadata from the Firebase Console or super-admin account.

---

## Environment Variables

See `.env.example` for placeholder configuration values. Do **not** commit real secrets or service-account keys to Git.

---

## Local Development & Verification

```bash
npm install
npm run dev        # Starts Vite dev server on port 3000
npm run lint       # TypeScript type-check (tsc --noEmit)
npm run build      # Production build into dist/
```

To lint Firestore rules locally:

```bash
npx eslint firestore.rules
```

---

## Deployment Checklist

1. Replace `https://example.com` in `public/sitemap.xml` and `public/robots.txt` with your verified custom domain.
2. Review and, if needed, further harden `firestore.rules` (especially rate-limiting strategies or App Check for public inquiry/contact forms) before broad public promotion.
3. Run `npm run lint && npm run build` and deploy `dist/` to Firebase Hosting, Vercel, Netlify, or Cloud Run.
4. Confirm Google OAuth authorized domains in the Firebase Console include your production hostname.
5. Submit `https://<your-domain>/sitemap.xml` in Google Search Console.

---

## Verification Status

- ✅ `npx eslint firestore.rules` passes cleanly and rules are deployed to the provisioned Firestore database.
- ✅ TypeScript (`npm run lint`) and Vite production build (`npm run build`) verified inside the workspace.
- ⚠️ Automated Firestore emulator rule tests (`firestore.rules.test.ts`) are included as a test reference and were **not** executed against a local Java emulator inside this container.
- ⚠️ Live custom-domain deployment, Search Console submission, and email/SMS notification delivery are **not** configured yet.
- ⚠️ `OPEN 24/7` hours, membership pricing, and WhatsApp integration await management confirmation in `#/admin`.
