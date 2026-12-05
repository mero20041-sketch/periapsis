[1] README.md — raw.githubusercontent.com
https://raw.githubusercontent.com/mero20041-sketch/periapsis/main/README.md

# Periapsis — The Aerospace Reference Library

A curated library of the best aerospace and astronautics references — textbooks,
free courses, NASA handbooks, classic papers and archives — each explained in
two honest lines: what it covers, and why it is worth your time.

**Live site:** https://mero20041-sketch.github.io/periapsis/

## Features

- 30 references across 7 subjects: foundations, orbital mechanics, rocket
 propulsion, spacecraft design, history, free courses, and databases.
- Live search and category filters.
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

`cat` is one of: foundations, orbits, propulsion, spacecraft, history,
courses, databases. Commit and GitHub Pages redeploys automatically.

Curated by Abdulrahman Rashwan.
