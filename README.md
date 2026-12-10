# Drafting Tool Fundamentals

**Learn the art of geometric construction with a virtual compass, try square and straightedge.**

## [▶ Launch Drafting Tool Fundamentals](https://aggredicus.github.io/Drafting-Tool-Fundamentals/)

A free browser-based workshop from [Permaculture Works Education](https://permaculture-works-website.dillonmichaellee.workers.dev/education). The link above is the public GitHub Pages address; the workshop becomes available there after publication.

**67 interactive lessons · 34 fundamentals + 33 sacred geometry examples · 3 drafting instruments · No installation required**

## About the project

Geometry is more than a collection of shapes and formulas. It is a practical language for creating precise relationships in space. Drafting Tool Fundamentals teaches that language through the motions of the instruments themselves: placing a compass needle, preserving its opening, aligning a straightedge, and establishing a right angle with a square.

Inspired by the Moravian educational tradition, the workshop complements Schola Geometrica Moraviana by developing the skills needed to construct geometric objects rather than simply observe them. It connects classical mathematics to landscape planning, architecture, paper engineering, decorative geometry and musical proportions.

The lessons are a modern educational reconstruction, not a transcription of historical Moravian school exercises. Some applied exercises use predefined survey distances or guide points; the try square is an additional physical drafting instrument, not one of the two classical Euclidean construction tools.

## How to learn

1. Choose a lesson from the searchable curriculum (or the lesson selector on a small screen).
2. Start in **Demonstration** mode. Use **Previous** and **Next** to examine each construction slide, or **Play step** to animate the placement and movement of its tool.
3. Select **Play All** to watch the entire construction from the beginning at full speed. Select **Stop** to interrupt playback.
4. Switch to **Hands-on game** and perform each operation yourself. Select the instrument by tapping its button or dock icon. Tap its anchor, then tap the alignment or radius point (dragging is still supported). Swipe along the edge or sweep the compass to complete the stroke.
5. Read **Why it works** for the mathematical explanation and **Transfer your skill** for a practical application.
6. Complete every operation in practice mode to earn mastery for the lesson. Use **Show hint** when needed, and **Next lesson** to continue.

### Reading the drafting board

| Visual cue | Meaning |
| --- | --- |
| Gold | Completed construction geometry |
| Dashed blue | Auxiliary construction geometry |
| Mint | Active targets and instrument handles |

A mouse, trackpad or touchscreen can be used for guided gestures. Landscape orientation is recommended on phones. In demonstration mode, the left/right arrow keys navigate slides when focus is outside the controls; Escape stops playback.

### Three instruments

| Instrument | Core skills |
| --- | --- |
| Straightedge | Join two points, align an edge, trace straight lines and extend construction directions without measuring from graduations. |
| Compass | Anchor the needle, set an opening, transfer a fixed length and sweep a circle. |
| Try square | Align the stock against a baseline and trace the perpendicular blade to establish a right angle. |

The guided exercises validate the motion within a tolerance and then snap successful operations to their exact calculated geometry. This is guided drafting practice. For unrestricted geometric drawing, switch to the Sandbox workspace.

## Free drafting sandbox

Choose **Sandbox** at the top of the page to use the instruments without lesson targets. Select an instrument, tap its anchor, then tap a second point to define its direction or compass opening. Swipe along the straightedge or perpendicular square blade, or sweep the compass to create a circle or arc.

- Snap to existing endpoints, centers, and line/full-circle intersections; optional 25-unit grid snapping.
- Undo, redo, cancel an instrument placement, or clear the canvas after confirmation.
- Export the drawing as a clean, scalable SVG, suitable for vector design tools. The exported coordinate system is 900 × 560 drawing units, not calibrated physical units.
- Designs stay in the current tab while switching between lessons and sandbox. Export before refreshing or closing the page; there is no automatic sandbox persistence.

## Sacred geometry pattern library

Thirty-three additional guided examples share the same drafting engine and can be loaded as editable finished vectors into the Sandbox. Learn the construction, watch **Play All**, or load a finished design and add your own strokes.

- **Circle families:** vesica piscis, three-circle rosette, Seed of Life, 19-circle Flower of Life, 37-circle extension, Fruit of Life, Metatron’s Cube, and four-, eight- and twelvefold rosettes.
- **Star polygons:** pentagram, hexagram, double square, octagram, double pentagon, decagram, triple square, dodecagram, sixteen- and twenty-four-point stars, and four compass roses.
- **Proportional and architectural patterns:** nested midpoint squares and hexagons, golden rectangle, recursive pentagram, isometric cube, triangular lattice medallion, 5 × 8 grid, and 3–4–5 triangle plan.

The named circle patterns use the triangular-lattice definitions discussed in [MathWorld: Flower of Life](https://mathworld.wolfram.com/FlowerofLife.html). The historical and spiritual interpretations of these figures vary; the workshop teaches their geometry, not unverifiable origin claims or spiritual effects. Guided architectural examples explicitly use supplied unit grid marks. The library exports the final result strokes, omitting auxiliary construction circles and lines.

### Sri Yantra (Śrī Cakra)

The nine-triangle core is based on Alessandro Chiodo, [On the construction of the Śrī Yantra](https://doi.org/10.5802/crmath.163) (2021). We solved the paper's 12 symmetry-side concurrency equations numerically at the four base parameters quoted in section 2.2.2, then independently reconstructed the planar graph from the actual lesson strokes. Regression tests verify five downward and four upward triangles, 24 symmetric side concurrency conditions, seven apex-to-base coincidences, the shared circumcircle of T3 and T7, and 43 odd-coverage triangular chambers (14 + 10 + 10 + 8 + 1).

The guided exercise supplies the solved base and half-width marks; it teaches drafting the triangle arrangement, not deriving those marks through the full classical Apollonius construction. The pattern includes its reference circle and bindu; outer lotus rings and gated bhūpura are not yet included. The sandbox represents the bindu with a small circle. The diagram belongs to the Hindu Śrīvidyā tradition; this is a mathematical learning exercise, not a ritual manual.

## Curriculum

| School | Topics |
| --- | --- |
| 01 — Tool fluency | Straightedge alignment, circle drawing, compass length transfer and right angles |
| 02 — Classical constructions | Perpendicular bisectors, perpendiculars, parallels, angle bisection and copying, triangle constructions |
| 03 — Regular polygons | Inscribed triangles and squares, pentagons, hexagons, octagons, decagons and dodecagons |
| 04 — Ratios and areas | Circle-area duplication, geometric mean, golden section and equal segment division |
| 05 — Triangle centers | Centroid, circumcenter, incenter and orthocenter |
| 07–09 — Sacred geometry | Circle lattices, star polygons, proportional and architectural patterns |
| 06 — Applied drafting | Rosettes, survey offsets, scale drawings, paper nets, Moravian star panels and monochord divisions |

### From mathematics to design

- **Garden planning:** construct parallel planting rows, perpendicular offsets and radial patterns, then check them against measured site conditions.
- **Polyhedral construction:** master equal edge lengths, equilateral triangles, regular polygons and paper nets.
- **Proportion:** explore similar triangles, the Pythagorean theorem, area equivalence and the golden ratio.
- **Musical geometry:** relate string lengths to pitch ratios, including the octave and perfect fifth for an ideal string.

For example, constructing a perpendicular bisector with equal-radius circles illustrates why their intersections are equidistant from the original endpoints. Joining those intersections reveals the midpoint and the perpendicular direction without relying on ruler graduations.

## Run locally or offline

For a completely offline workshop, download [standalone.html](standalone.html) and open the file in a modern browser.

For the split web edition, clone or download the repository and serve it locally:

```sh
git clone https://github.com/Aggredicus/Drafting-Tool-Fundamentals.git
cd Drafting-Tool-Fundamentals
python -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). No package installation, account, API key or backend is required.

## Implementation and privacy

The application uses HTML, CSS, vanilla JavaScript and SVG. Construction definitions specify initial geometry, instrument operations, mathematical explanations and practical contexts. The renderer fits each lesson to the board and animates placement, alignment and tracing. Pointer gestures are checked against the intended construction, and mastery is stored locally in the browser where local storage is available.

There are no external runtime dependencies, analytics or remote progress services. Progress is specific to the browser and site origin; moving between the offline and hosted editions may not preserve it.

| File | Responsibility |
| --- | --- |
| `index.html` | Hosted interface and restrictive meta Content Security Policy |
| `workshop.css` | Responsive layout and Permaculture Works visual identity |
| `workshop.js` | Curriculum, geometry, SVG rendering, animations and gesture validation |
| `standalone.html` | Self-contained offline edition |
| `tests/check.mjs` | Mathematical regression checks |
| `.github/workflows/pages.yml` | Verification and GitHub Pages deployment |

When changing the application, keep the standalone edition synchronized with the split files.

## Quality and verification

Run with Node.js:

```sh
node --check workshop.js
node tests/check.mjs
node tests/sandbox.mjs
node tests/browser.mjs # requires Google Chrome or CHROME_BIN
```

The regression tests preserve the original 34-lesson and 295-operation counts, verify 33 additional examples, finite operation endpoints, positive compass radii and perpendicular square operations. Sandbox regression checks cover projection, intersections and vector serialization; the Chrome smoke test exercises representative guided gestures and sandbox exports. These tests do not prove every construction or validate every physical gesture. Responsive layout, actual touchscreen behavior, complete gesture coverage and hosted security checks should be verified separately. Report mathematical inaccuracies with the lesson name and operation number.

## Publishing and website integration

The GitHub Actions workflow verifies the program and publishes its static files on the main branch. In repository **Settings → Pages**, select **GitHub Actions** as the publishing source for this workflow. Confirm the public URL loads the actual workshop after deployment.

The simplest integration with Permaculture Works is a link from Education → Interactive Software to the hosted workshop. For a same-origin installation, copy the split application files into a dedicated static asset directory, adjust the Education return link if necessary, and verify the site's existing CSP and security headers. Do not relax the parent application's script policy.

## Historical context and further reading

- [J. A. Comenius: geometry and geodesy — Karel Mačák's historical study](https://www.dml.cz/handle/10338.dmlcz/401236)
- [Orbis Sensualium Pictus — Comenius, Project Gutenberg](https://www.gutenberg.org/ebooks/28299)

## License

See [LICENSE](LICENSE) for the repository's existing license terms.

---

*Observe · Measure · Construct · Understand · Create*
