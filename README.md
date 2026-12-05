# Periapsis

The aerospace reference library: textbooks, free courses, NASA handbooks and classic papers, each explained in two honest lines, in English and Arabic.

Live site: https://mero20041-sketch.github.io/periapsis/

## What the site does

- **53 references on 7 shelves**, every one with a two-line description: what it covers, and why it is worth your time. English with Arabic beside it.
- **Shelf chips ordered by size**, a **Free only** toggle, and a search box. All three work together.
- **One page per reference**, at `#/ref/<slug>`. It carries the title, author, publisher, shelf, level, both descriptions and its tags, plus other references on the same shelf. Every card opens there, not off-site. Each page has a real URL, so a reload or a shared link lands on the entry and the back button works.
- **An in-site reader** for free sources that allow being framed: MIT OpenCourseWare, OpenStax, CelesTrak, Aerospaceweb. Everything else gets the entry page and an "Open at source" button, because a blank frame is worse than no frame. The embeddable list was checked against each host's `X-Frame-Options` and `frame-ancestors` policy, and the frames were checked by eye.
- **No books are hosted here.** Paid books link to the publisher's own page. Nothing is mirrored, and no pirated copies are linked.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Page shell: header, hero, library grid, flight plan, about |
| `css/style.css` | All styles, including the reference pages and the reader |
| `js/data.js` | Categories, UI strings, and the `REFERENCES` array |
| `js/app.js` | Rendering, filters, hash routing, reference pages, reader |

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
