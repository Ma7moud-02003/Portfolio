# Mahmoud Amr — Portfolio

Full Stack Developer portfolio. Static site (HTML / CSS / vanilla JS with ES
modules) — no framework, no build step required.

## Live site

https://portfolio-fixit3.vercel.app/

## Run locally

Because `js/main.js` uses native ES module imports, you must serve the files
over HTTP — opening `index.html` directly (`file://`) will fail silently in
most browsers.

```bash
npm install
npm start
```

Then open `http://localhost:8080`.

Any static server works equally well, e.g. `npx serve .` or the VS Code
"Live Server" extension.

## How the site is put together

| File | What it holds |
| --- | --- |
| `index.html` | All page markup, including the MoCourse case-study section |
| `src/tailwind.css` | The Tailwind entry file. `css/tailwind.css` is built from it — do not edit that file by hand |
| `css/style.css` | The theme: design tokens, type, depth, components |
| `js/data.js` | The project list. Add or edit a project here, not in the HTML |
| `js/ui.js` | Renders the project grid, the featured card and the detail overlay |
| `js/main.js` | Navigation, mobile menu, scroll effects, contact form |

Project cards and the detail overlay are generated from `js/data.js`. A project
entry with `featured: true` renders as the full-width card at the top of the
Projects section; `caseStudy: '#mocourse'` adds a link to the hand-written
section further down the page. Set `github: null` when a repo is private and the
GitHub button is left out.

## MoCourse case study

The featured project (MoCourse, an Arabic-language e-learning platform) has a
dedicated section with id `mocourse`, reachable from the nav, the featured card
and the project overlay. Its screenshots live in `images/work/MoCourse/` as WebP.

## CSS build

Tailwind is compiled ahead of time into `css/tailwind.css`, which the page loads
as a normal stylesheet. Nothing compiles in the browser.

```bash
npm install
npm run build:css     # or: npm run watch:css while editing
```

Run `npm run build:css` after changing any class in `index.html` or `js/`, or
the new utility will not exist in the built file. Commit the rebuilt
`css/tailwind.css` along with the markup.

## Images

`images/` is optimised for the web (PNG quantised, hero portrait resized to
900x900). If you add a screenshot, compress it before committing — the folder
was 27 MB before optimisation and is ~5 MB now.

## Social preview

`og:image`, `twitter:image` and the JSON-LD image are absolute URLs
(`https://portfolio-fixit3.vercel.app/images/...`). Relative paths break link
previews on WhatsApp, LinkedIn and X, so keep them absolute if the domain
changes.

## Deploying

Vercel deploys `main` automatically — pushing is the whole deploy. There is no
build step, so nothing runs on the server.
