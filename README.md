# Drafting Tool Fundamentals

**[Open the workshop (GitHub Pages)](https://aggredicus.github.io/Drafting-Tool-Fundamentals/)** — intended public URL; available after Pages is enabled and deployment succeeds.

A Permaculture Works Education project inspired by the Moravian geometry tradition, complementing Schola Geometrica Moraviana. This is a modern reconstruction, not a transcription of original school lessons.

## Learn by making

34 lessons and 295 construction operations cover compass, square and straightedge handling, classical constructions, regular polygons, ratios and areas, triangle centers, surveying, paper nets and applied drafting.

- **Slideshow:** advance, rewind or animate a single construction operation.
- **Practice:** place the instrument, align it or adjust its opening, and trace or sweep through the guided motion.
- **Play All:** watch the full sequence continuously.
- Local progress is stored in the browser where storage is available. No account, analytics, backend or external dependencies.

## Run locally

Open `standalone.html` directly for offline use. For the split, website-compatible edition, serve this directory using a local static server (for example, `python -m http.server 8000`) and open `http://localhost:8000/`.

## Website integration

Link from Permaculture Works Education → Interactive Software to the GitHub Pages URL. Alternatively copy `index.html`, `workshop.css` and `workshop.js` into a dedicated same-origin static asset directory. For same-origin installation the Education return link can be changed to `/education`. Keep the site's existing CSP and check asset MIME types, mobile layout and security headers. The hosted edition uses a restrictive meta CSP and same-origin script; HTTP security headers depend on the host. Do not weaken the parent site's CSP. Progress is origin-specific.

## Verification

Run `node --check workshop.js` and `node tests/check.mjs`. The tests cover lesson counts, finite construction coordinates, positive compass radii and square perpendicularity. Browser gesture and hosted checks are separate release gates. The earlier standalone build was browser-tested, but a new hosted deployment still needs verification.

## Deployment

In Settings → Pages, select GitHub Actions as the source. The Pages workflow checks the static app before publishing the four public app files. No dependency installation or external API is required.

Existing repository license is preserved.
