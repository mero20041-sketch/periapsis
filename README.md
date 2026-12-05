# Periapsis — The Aerospace Reference Library

A curated library of the best aerospace and astronautics references — textbooks,
free courses, NASA handbooks, classic papers and archives — each explained in
two honest lines: what it covers, and why it is worth your time.

**Live site:** https://mero20041-sketch.github.io/periapsis/

## Features

- 53 references across 7 shelves: foundations, orbital mechanics, rocket
  propulsion, spacecraft design, space science, history, and tools & archives.
  Shelves are ordered by size, biggest first.
- Free courses sit on the subject shelf they belong to, tagged as a course,
  not in a separate bucket.
- 33 of the references are free to read legally: open textbooks, MIT
  OpenCourseWare, NASA and FAA handbooks, public archives and preprints.
- Live search and category filters.
- A "Free only" toggle (مجاني بس) narrows the library to the free and
  open-access references, and works together with the shelves and the search.
- Bilingual: every English text can show its Arabic translation beside it
  (toggle in the header). Built to accept more languages.
- One single `index.html` file — plain HTML, CSS and JS, no build step.

## Adding a reference

Open `index.html`, find the `REFERENCES` array, and copy any block:

```js
{ cat: "orbits", type: "Textbook", level: "Intermediate", free: false,
  title: "...", who: "...",
  desc: "Two honest lines: what it covers, and why it is worth your time.",
  desc_ar: "نفس المعنى بالعربي.",
  url: "https://..." },
```

`cat` is one of: foundations, orbits, propulsion, spacecraft, sci, history,
tools. Commit and GitHub Pages redeploys automatically.

Curated by Abdulrahman Rashwan.
