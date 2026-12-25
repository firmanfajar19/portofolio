# AGENTS.md

Static personal portfolio for Firman Fajar Kurniawan (QA Engineer). No package.json, no build, no tests, no CI.

## What this repo is

- **Single-page site.** Real content lives only in `index.html` (anchors: `#about`, `#skills`, `#projects`, `#experience`, `#contact`).
- **Redirect stubs.** `experience.html`, `projects.html`, `skills.html`, `contact.html` are meta-refresh + `location.replace` shims to `index.html#…`. Do not put real content in them.
- **Stack.** Vanilla HTML + CSS + JS. No Tailwind, no bundler, no framework. Fonts load from Google Fonts CDN (Archivo / DM Mono).
- **Deploy.** Push to `main` → GitHub Pages (`https://firmanfajar19.github.io/portofolio/`). No workflow file; Pages is configured on the repo.

## Local preview

```bash
python3 -m http.server 8080
# or: npx serve .
```

Open http://localhost:8080. Relative assets need a server (file:// is unreliable for iframes/fonts).

## Design system (do not drift)

Tokens live in `css/style.css` `:root`. Match them; do not invent a second palette or reintroduce Tailwind CDN.

- Concept: a carbon-copy payment receipt. Blue ink (`--ink`) on pink, yellow and white paper; `--stamp` red is for the LUNAS stamp and small details.
- Fonts: `--font` (Archivo, widened with `font-stretch` for headings), `--mono` (DM Mono, receipts and dates only).
- Hero visual is a **printed receipt**, not a photo. `images/profile.jpg` still exists on disk but is intentionally unused — do not re-add a portrait without asking.
- `js/main.js` builds the tool picker from each job's `data-tools`, and adds the Play buttons from `.demo` data attributes. The page must stay readable without JS.
- Job lengths on the hero receipt and `assets/og-cover.png` repeat the dates in `#experience`; update all three together.

## Google Drive video embeds (easy to break)

Demo videos must use the **file preview** URL:

```
https://drive.google.com/file/d/{FILE_ID}/preview
```

- `https://docs.google.com/videos/d/{ID}/preview` and the share “play” link return **404** in an iframe.
- Sharing on Drive must be **Anyone with the link**, or the embed shows a permission wall.
- Keep an “Open demo on Drive” fallback link (`…/file/d/{ID}/view`) under each demo.

Current file IDs are in `index.html` (`#projects`, `data-embed`). Verify with curl (`-w '%{http_code}'`) if embeds regress.

## Content sources

- **LinkedIn** (`https://www.linkedin.com/in/loncing`) is login-walled from most agents. Prefer `assets/Firman-Fajar-Kurniawan-QA-CV.pdf` for roles, skills, dates, and education.
- Current timeline: Monitpay (Present) → Bluesky Tech → Catalyst → Tiket.com → Elevenia; education Universitas Gunadarma.
- Owner contacts: LinkedIn `/in/loncing`, GitHub `/firmanfajar19`, email `firmanfajar19@gmail.com`.

## When editing

- Keep section copy and tools aligned with the CV; do not invent employers or metrics.
- Footer year is set in JS (`#year`); leave a hardcoded fallback in HTML.
- After HTML/CSS/JS edits, smoke-check: pages return 200, no leftover `docs.google.com/videos` embeds, no unexpected `profile.jpg` references.
- Commit/push only when the user asks. Work happens on `main` (no feature-branch convention observed).
