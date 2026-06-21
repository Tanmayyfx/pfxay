# PropFirm Xray — Clean Ranked Directory

Modern white/pink React + Vite + Tailwind website for PropFirm Xray.

## Public pages

- `/` — centered hero + **Top Xrayed Firms** ranked directory
- `/run-xray` — scan/search page
- `/deals` — verified deals page
- `/submit-report` — trader report form

## Hidden admin panel

Open:

```txt
/admin
```

Mock login:

```txt
Email: admin@propfirmxray.com
Password: xrayadmin
```

## Admin can manage

### Front page controls

- Brand name
- Brand tagline
- Brand logo URL
- Hero eyebrow
- Hero title
- Hero subtitle
- Hero CTA labels
- Top Xrayed Firms section title/subtitle
- Table badge
- Table column labels
- Visit button label
- Submit report CTA text

### Firms shown on the homepage

- Add/edit/remove firms
- Firm rank
- Firm name and slug
- Logo mark fallback
- Direct logo URL
- Optional local logo upload converted to a browser localStorage data URL
- Xray score
- Status and risk level
- Profit split
- Drawdown
- Category
- Max allocation
- Discount
- Coupon code
- Visit/affiliate URL
- Payout/plan line
- Market, HQ, founded, platforms, account types
- Rule/payout/complaint scores
- Red flags, pros, cons

### Other admin sections

- Deals
- Deal logos
- Submitted trader reports
- Report status: pending / verified / rejected
- Reset demo data

## Logo handling

Firm logos support two options:

1. Paste a direct hosted image URL into **Logo URL**.
2. Upload an image file in admin. The file is converted to a local browser data URL for demo use.

This static Vercel version stores admin changes in `localStorage`. That means changes are visible in the same browser. To make admin changes public for every visitor, connect Supabase/Firebase later and replace the functions in `src/utils/storage.js` with database queries.

## Run locally

```bash
npm install --no-audit --no-fund --legacy-peer-deps
npm run dev
```

## Build locally

```bash
npm run build
```

## Vercel deployment settings

```txt
Framework Preset: Vite
Root Directory: ./
Install Command: npm install --no-audit --no-fund --legacy-peer-deps
Build Command: npm run build
Output Directory: dist
```

## GitHub upload note

Extract the ZIP first, then upload the project files to GitHub. Do not upload the ZIP itself.

The repository should show this at root:

```txt
package.json
index.html
vercel.json
src/
public/
tailwind.config.js
vite.config.js
postcss.config.js
README.md
```

Do not include `node_modules`, `dist`, or `package-lock.json`.
