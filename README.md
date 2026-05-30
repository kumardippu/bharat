# 🇮🇳 Bharat at Work — India Jobs & AI Exposure Visualizer

An interactive treemap of **~600 million Indian jobs** across **43 representative occupations**.
Each tile's **area = number of workers**; recolour the map by AI exposure, median wage, growth
outlook, education, informality, or gender. Built to make India's very different labour market —
where ~85% of work is informal and agriculture still employs the largest share — explorable at a glance.

> **A thinking tool, not an economic forecast.** AI-exposure scores are model estimates of how much
> today's AI could *reshape* a role (automation + augmentation) — not predictions of job loss.

---

## ✨ Features

- **Treemap** sized by employment, grouped by sector (Agriculture, Construction, Manufacturing,
  Trade & Retail, Transport, Personal Services, Healthcare, Education, IT & Professional).
- **6 colour metrics** — AI exposure, median wage, growth outlook, education, informality, female share.
- **🔮 "What-if AI adoption" slider** — projects how exposed jobs shrink as adoption rises (capped to
  reflect that AI reshapes work more than it deletes it).
- **Sector filter** and **live occupation search**.
- **Hover tooltip** with full stats, and a **click-through detail drawer** per occupation.
- **Live KPIs** — workers mapped, % informal, % in agriculture, weighted average AI exposure, gig workers.
- Fully **responsive**, dark-themed, single self-contained file (only D3.js loaded from CDN).

---

## 📁 Project structure

| File | Purpose |
|------|---------|
| `bharat.html` | **Production / deploy file** — obfuscated JS. This is what you publish. |
| `bharat.source.html` | **Editable master** — readable source. Edit this, never `bharat.html` directly. |
| `build.js` | Build step: obfuscates the inline JS from the master into the deploy file. |
| `LICENSE` | © Dippu Kumar — All Rights Reserved. |
| `README.md` | This file. |
| `node_modules/` | Build dependency (`javascript-obfuscator`). Not deployed. |

---

## ▶️ Running it locally

It's a static file — no server required. Either:

```bash
# Option 1: just open it
open bharat.html

# Option 2: serve it (cleaner for testing relative paths)
python3 -m http.server 4173
# then visit http://localhost:4173/bharat.html
```

> Requires an internet connection on first load (D3.js is fetched from a CDN).

---

## 🛠️ Editing & rebuilding

1. Edit the readable master: **`bharat.source.html`** (data lives in the `DATA` array near the bottom).
2. Regenerate the obfuscated deploy file:

```bash
npm install            # first time only (installs javascript-obfuscator)
node build.js          # writes the obfuscated bharat.html
```

`build.js` extracts the inline `<script>` block, obfuscates it (string-array encoding, name mangling,
control-flow flattening, self-defending), and writes `bharat.html`.

---

## 🚀 Publishing

Any static host works (no backend needed):

- **Netlify Drop** — drag `bharat.html` onto [app.netlify.com/drop](https://app.netlify.com/drop).
- **GitHub Pages** — push the repo, enable Pages.
- **Cloudflare Pages / Vercel** — connect repo or drag-drop.

> For a clean root URL (`yoursite.com/` instead of `yoursite.com/bharat.html`), rename the deploy file
> to `index.html` before uploading. **Do not upload** `bharat.source.html`, `build.js`, or `node_modules/`.

---

## 📊 Data model

Each occupation in the `DATA` array carries:

| Field | Meaning |
|-------|---------|
| `n` | Occupation name |
| `s` | Sector |
| `emp` | Workers (in millions) |
| `salary` | Indicative median gross ₹/month |
| `edu` | Education: 1 primary → 5 professional/PG |
| `growth` | Outlook: −2 declining fast → +2 booming |
| `ai` | AI exposure score (0–100) |
| `informal` | % in informal/unorganised work |
| `female` | % female workers |
| `gig` | Platform/gig-based (true/false) |

**Sources & method:** Employment is calibrated to the macro sector shares in India's *Periodic Labour
Force Survey (PLFS 2023-24)* — agriculture ~45%, services ~29%, construction ~13%, manufacturing ~11% —
then distributed across 43 representative occupations. Wages and AI-exposure scores are indicative
estimates, not official statistics. Figures are illustrative.

---

## 📜 License

© 2026 **Dippu Kumar**. All rights reserved. See [`LICENSE`](./LICENSE).
Viewing in a browser is permitted; copying, re-hosting, or redistributing the work or its dataset
requires written permission.
