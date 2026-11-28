# TACT website — hand-off brief

## What this is
Marketing site for TACT, an operational-growth partner for small companies in Egypt and the Gulf.
Bilingual (Arabic RTL default, English LTR), built as a working Next.js app with a small self-hosted admin.

- Repository: https://github.com/eslamtiger/tact-website (public)
- Branch to work on: `design/v2` (this branch holds the current design v2 **and** admin v1)
- Do not merge into `main` and do not deploy without the owner's explicit word.

## Stack
- Next.js 15 (App Router) + React 19 + TypeScript
- next-intl for `ar` / `en` routing (`/ar`, `/en`); Arabic is the default locale
- Plain CSS in `app/globals.css` (design tokens in `:root`, no Tailwind)
- SQLite via Node's built-in `node:sqlite` (no native dependency, no external service)
- Fonts: IBM Plex Sans Arabic, Inter, Noto Color Emoji (Google Fonts)

## Run locally
```bash
npm install
cp .env.example .env.local      # then edit values
npm run dev                     # http://localhost:3000/ar
```
Required env:
```
ADMIN_PASSWORD=<any password>   # admin login
ENABLE_ADMIN=true               # admin routes return "closed" otherwise
DATABASE_PATH=./data/tact.db    # optional, this is the default
```
`npm run build` passes as of commit 061795c.

## Layout
```
app/[locale]/page.tsx            home (hero, proof strip, services, method, funnel, work, why, CTA)
app/[locale]/services/page.tsx   services detail
app/[locale]/admin/page.tsx      admin UI (login gate + dashboard)
app/[locale]/admin/actions.ts    server actions (all writes)
app/api/upload/route.ts          image upload, admin-only, jpg/png/webp/avif, max 5 MB
components/                      Header, Footer, ServiceGrid, Collage, Funnel
lib/db.ts                        SQLite open + schema + seed
lib/content.ts                   read helpers (settings, projects, posts, links, videos)
lib/auth.ts                      password login, HMAC cookie session (12h)
lib/services.ts                  the six service definitions (static, not in DB yet)
i18n/ar.json, i18n/en.json       UI strings
docs/                            design system, decisions, content rules
```

## Content model (SQLite)
- `settings` key/value: `whatsapp`, `contact_email`, `instagram`, `linkedin`, `site_title_ar`, `site_title_en`
- `projects`: id, title/summary in ar+en, status, image, visible, sort (seeded with the four current projects)
- `posts`: slug, title/body in ar+en, cover, published (blog)
- `links`: label ar/en, href, placement, sort
- `videos`: title, url, placement, sort

Home page reads projects and settings from the DB; the six services are still static in `lib/services.ts`.

## What works today
- Design v2: colour palette, per-service coloured cards, hero collage with inline SVG glyphs, funnel chart, emoji kickers, dark CTA band with shapes, WhatsApp + pill buttons; Arabic, English, services page, mobile layout.
- Admin: password login, project add / delete / hide / reorder, site settings (WhatsApp number and contact email feed the live buttons), blog post add/delete (draft or published), nav links, video links, image upload.
- Verified: `next build` clean, `/ar/admin` returns 200, login and dashboard exercised locally.

## What is missing / next
1. Edit an existing project (only add/delete/hide today).
2. Public blog routes: `/blog` and `/blog/[slug]` reading from `posts`.
3. Render uploaded images and videos on the site (fields are stored, not displayed yet).
4. Drag-to-reorder for projects/links; delete confirmation.
5. DB backup/export button, and a decision on where the DB file lives in production.
6. Contact form (currently mailto only) and a real WhatsApp number (placeholder until the owner confirms).
7. Move the six services into the DB if the owner wants to edit them too.
8. Accessibility and performance pass; Lighthouse; meta/OG images.

## Rules that must hold
- No invented numbers, testimonials, or client logos. Projects are labelled "in progress" until the owner says otherwise.
- Any image showing women must be veiled (owner's explicit instruction).
- Arabic is written natively, not translated word-for-word from English.
- Publishing client names (Maarej, Math Quest, Rawnaq, El-Deeb Pharmacies) needs the owner's approval.
- No purchases, no deploys, no merge to `main` without the owner's explicit word.

## Provisional decisions
- SQLite + blog were the assistant's recommendation, accepted provisionally by the owner's assistant. Keep the data layer swappable (all access goes through `lib/content.ts`).
