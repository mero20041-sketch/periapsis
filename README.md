# Periapsis

The aerospace reference library: textbooks, free courses, NASA handbooks and classic papers, each explained in two honest lines, in English and Arabic.

Live site: https://mero20041-sketch.github.io/periapsis/

## What the site does

- **53 references on 7 shelves**, every one with a two-line description: what it covers, and why it is worth your time. English with Arabic beside it.
- **Shelf chips ordered by size**, a **Free only** toggle, and a search box. All three work together.
- **One page per reference**, at `#/ref/<slug>`. It carries the title, author, publisher, shelf, level, both descriptions and its tags, plus other references on the same shelf. Every card opens there, not off-site. Each page has a real URL, so a reload or a shared link lands on the entry and the back button works.
- **An in-site reader** for free sources that allow being framed: MIT OpenCourseWare, OpenStax, CelesTrak, Aerospaceweb. Everything else gets the entry page and an "Open at source" button, because a blank frame is worse than no frame. The embeddable list was checked against each host's `X-Frame-Options` and `frame-ancestors` policy, and the frames were checked by eye.
- **No books are hosted here.** Paid books link to the publisher's own page. Nothing is mirrored, and no pirated copies are linked.

## The parallel reader

One free book is read inside the site, in two languages at once, at `#/read/ga-big-picture` (opened from the General Astronomy card in the library).

- **Source: Wikibooks, _General Astronomy_** — https://en.wikibooks.org/wiki/General_Astronomy — licensed **CC BY-SA 4.0** (https://creativecommons.org/licenses/by-sa/4.0/).
- **Why this book:** it is a real, substantial, openly licensed astronomy text (about 100 chapters, roughly 2,000-11,000 words each), so it can be translated and republished in full without asking anyone's permission. OpenStax _Astronomy 2e_ was the first choice but its licence is CC BY-NC-SA and its reuse notice forbids feeding the text to a generative model without written permission, so it is not translated here.
- **What it does:** the English original and an Arabic translation sit side by side, one column each, paragraph by paragraph. **Swap columns** flips which language leads, **Hide Arabic** leaves one language, **A- / A+** changes the text size. On a phone the two columns stack, English first, Arabic under it.
- **What the Arabic is:** a full translation of the English text, published under the same CC BY-SA 4.0 licence. Nothing is summarised or dropped. Section headings are translated too.
- **How it is built:** one data file per chapter in `js/reader/`, one entry per chapter in `js/reader/catalog.js`, and the engine in `js/reader.js`. Adding a chapter means adding its pairs file and flipping its `status` to `"live"`.

### Figures

Every figure in a chapter is hosted here, never hotlinked from Commons, and every one keeps its licence and author next to it on the page.

- A figure earns its place only if the prose needs it. Decorative images are dropped.
- Where the original has text inside it that can be translated, the translation is made and published under the same licence, with a note that only the labels changed. Where the text is baked into a bitmap, the original is shown untouched, the caption is translated, and a short Arabic line says what to look at.
- Figures sit in the column flow and span both columns on wide screens so they never squeeze the two-language text.
- Attribution on every figure: author, Wikimedia Commons file page, licence name and a link to the licence.
- `licences.html` carries the full GFDL 1.2 text and the figure credits, because two of the chapter 1.1 figures are GFDL rather than CC BY-SA.

Figures are committed as SVG files. Photographs are wrapped in an SVG around the original bitmap so the whole repository stays text-only and every file can be edited in place without a binary upload step.

### Licence notice for the reader

The English text of _General Astronomy_ is by the Wikibooks contributors, licensed CC BY-SA 4.0. The Arabic translation on this site is distributed under the same licence. Attribution and the licence link sit at the top of every reader page. Content is not modified beyond translation, and no DRM or paid text is involved.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page shell: header, hero, library grid, flight plan, about |
| `css/style.css` | All styles, including the reference pages and the reader |
| `js/data.js` | Categories, UI strings, and the `REFERENCES` array |
| `js/app.js` | Rendering, filters, hash routing, reference pages, reader |
| `js/reader.js` | The parallel reader engine: two columns, swap, hide, text size |
| `js/reader/catalog.js` | The book catalog: title, licence, chapter list and status |
| `js/reader/ga-big-picture.js` | Chapter 1.1, English/Arabic paragraph pairs and its four figures |
| `js/reader/ga-short-history.js` | Chapter 1.2, English/Arabic paragraph pairs |
| `assets/figures/` | Chapter figures, each with its author and licence recorded in the chapter file |
| `licences.html` | Figure credits and the full GFDL 1.2 text |

## Adding a reference

Copy any block in `REFERENCES` in `js/data.js`:

```js
{ cat: "orbits", type: "Textbook", level: "Intermediate", free: false,
  title: "…", who: "Author",
  desc: "What it covers and why it is worth the time.",
  desc_ar: "الشرح بالعربي.",
  url: "https://publisher.example/page" }
```

The page slug comes from the title, so keep titles unique. A free entry gets the in-site reader automatically when its host is on the embeddable list in `js/app.js`.

Built with plain HTML, CSS and JS. No build step, no framework, no tracking.
