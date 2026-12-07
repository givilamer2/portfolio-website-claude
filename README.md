<img src="public/favicon.svg" width="48" height="48" alt="">

# Jiaqi Zhao's portfolio

My personal site plus a standard CV, both built from **one data file**.

- **Site** (`index.html`): pixel-art hero, a "my journey so far" timeline (work / education / projects / travel / awards), an interactive travel map, the Quality Builds shop window, games, awards and an about section.
- **CV** (`cv.html`): a single-column A4 CV that ATS systems can read, exported to **PDF** and **JSON Resume** (`resume.json`, [jsonresume.org](https://jsonresume.org/schema)).

## Run it

```bash
npm install
npm run dev          # http://localhost:5173  (CV at /cv.html)
npm run build        # builds dist/ and exports the CV PDF + resume.json
npm run preview      # serve the built site
```

`npm run build` uses your installed Chrome/Chromium to print the PDF. Set `CHROME_PATH=/path/to/chrome` if it can't find one. If no browser is found, the PDF step is skipped and the build still succeeds. You can always click **Save as PDF** on `/cv.html` instead.

Outputs: `dist/Jiaqi_Zhao_CV.pdf`, `dist/resume.json`, with copies in `exports/`.

## Editing content

Everything lives in **[`src/data/profile.ts`](src/data/profile.ts)**:

| What | Where in `profile.ts` |
| --- | --- |
| Name, contact, hero text, CV summary | `profile` |
| Degrees | `education` |
| Jobs / business | `work` |
| Projects (timeline + CV) | `projects` |
| Game cards | `games` (set `image: '/img/games/x.png'` to use a real screenshot) |
| Trips (map + timeline + CV) | `trips` (multi-stop trips draw a route in order) |
| Awards (wins only) | `awards` (`cert` links a scan in `public/img/certs`) |
| Skills, languages, interests | `skills`, `languages`, `interests` |
| Shop listings | `shop.products` (images in `public/img/shop`) |

Dates are `'YYYY-MM'` (or `'YYYY'` when the month isn't known). Use `'now'` for anything ongoing. Add `cv: false` to keep an item off the CV.

CV options go in the URL: `/cv.html?photo=0` hides the photo, `?phone=0` hides the phone number.

### Things still to fill in (marked `TODO` in profile.ts)

- Real names and screenshots for the two games in progress.
- Exact towns for the Vietnam (YEP) and Indonesia (FACT 2023) trips. Those pins are approximate right now.
- `profile.website` once the site is deployed, plus a LinkedIn link if you want one in `profile.links`.

## Project layout

```
src/
  data/profile.ts      ← all content
  sections/            ← one file per site section
  cv/cv.ts             ← CV page
  cv/jsonresume.ts     ← JSON Resume mapping
  lib/pixelart.ts      ← procedural pixel art (hero + game thumbnails)
  lib/icons.ts         ← 8×8 pixel icons (draw your own as text grids)
  styles/              ← main.css (site), cv.css (CV + print)
scripts/export-cv.mjs  ← headless-Chrome PDF export
```

## Deploying

`dist/` is plain static files, so it works on Netlify, Vercel, GitHub Pages or Cloudflare Pages. Build command `npm run build`, output folder `dist`. On hosts without Chrome the PDF step is skipped. In that case, export locally and commit `exports/Jiaqi_Zhao_CV.pdf` to `public/`.

The map uses Esri World Topo tiles, which need no API key. Swap them in `src/sections/travels.ts` (`TILES`) if you prefer another provider.
