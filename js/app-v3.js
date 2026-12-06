/* app */
(function () {
  const grid = document.getElementById("grid");
  const filtersEl = document.getElementById("filters");
  const searchEl = document.getElementById("search");
  const countEl = document.getElementById("count");
  const emptyEl = document.getElementById("empty");
  const toggleEl = document.getElementById("lang-toggle");
  const detailEl = document.getElementById("detail");
  const readEl = document.getElementById("read");
  const homeSections = Array.from(document.querySelectorAll("main > section")).filter(s => s.id !== "detail" && s.id !== "read" && s.id !== "licences");
  const BASE_TITLE = document.title;

  let activeCat = "all";
  let activeLevel = "all";
  let freeOnly = false;
  const LEVELS = [
    { id: "Beginner", ar: "مبتدئ" },
    { id: "Intermediate", ar: "متوسط" },
    { id: "Advanced", ar: "متقدم" }
  ];
  // reading progress: one flag per reference, kept in this browser only
  const PKEY = "periapsis-progress";
  let done = {};
  try { done = JSON.parse(localStorage.getItem(PKEY) || "{}") || {}; } catch (e) { done = {}; }
  const saveDone = () => { try { localStorage.setItem(PKEY, JSON.stringify(done)); } catch (e) {} };
  let mode = "en";
  try { mode = localStorage.getItem("periapsis-lang") || "en"; } catch (e) {}
  if (!LANGUAGES.some(l => l.code === mode)) mode = "en";

  const isBilingual = () => (LANGUAGES.find(l => l.code === mode) || {}).bilingual === true;
  const catOf = id => CATEGORIES.find(c => c.id === id) || {};
  const catLabel = id => catOf(id).label || id;
  const catLabelAr = id => catOf(id).label_ar || "";

  // Publishers behind each source domain. Shown on the reference page.
  const PUBLISHERS = {
    "ocw.mit.edu": "MIT OpenCourseWare",
    "openstax.org": "OpenStax, Rice University",
    "archive.org": "Internet Archive",
    "faa.gov": "Federal Aviation Administration",
    "nasa.gov": "NASA",
    "science.nasa.gov": "NASA Science",
    "www1.grc.nasa.gov": "NASA Glenn Research Center",
    "ntrs.nasa.gov": "NASA Technical Reports Server",
    "images.nasa.gov": "NASA Image and Video Library",
    "ssd.jpl.nasa.gov": "NASA JPL Solar System Dynamics",
    "scixplorer.org": "NASA ADS, now SciX",
    "celestrak.org": "CelesTrak",
    "arxiv.org": "arXiv",
    "aerospaceweb.org": "Aerospaceweb.org",
    "link.springer.com": "Springer",
    "cambridge.org": "Cambridge University Press",
    "shop.elsevier.com": "Elsevier",
    "wiley.com": "Wiley",
    "routledge.com": "Routledge",
    "mheducation.co.uk": "McGraw Hill",
    "dev.mheducation.com": "McGraw Hill",
    "shop.hachettebookgroup.com": "Hachette Book Group",
    "microcosmpress.com": "Microcosm Press",
    "spacepropulsionanalysisanddesign.com": "Space Technology Series",
    "spacetechnologyseries.com": "Space Technology Series",
    "arc.aiaa.org": "AIAA",
    "coursera.org": "Coursera",
    "tsiolkovsky.org": "Tsiolkovsky.org, NASA translation"
  };
  const hostOf = url => { try { return new URL(url).hostname.replace(/^www\./, ""); } catch (e) { return ""; } };
  const publisherOf = url => PUBLISHERS[hostOf(url)] || hostOf(url);

  // Sources that let another site frame their pages: checked against each host's
  // X-Frame-Options and Content-Security-Policy frame-ancestors. A host that sends
  // SAMEORIGIN, DENY or a frame-ancestors list without us gets no frame at all.
  const FRAME_OK = {
    "ocw.mit.edu": 1,
    "openstax.org": 1,
    "celestrak.org": 1,
    "aerospaceweb.org": 1
  };
  function embedUrl(r) {
    if (!r.free) return null;
    return FRAME_OK[hostOf(r.url)] ? r.url : null;
  }

  function slugify(s) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  REFERENCES.forEach(r => { r.slug = slugify(r.title); });
  window.PERIAPSIS_REFS = REFERENCES;
  const bySlug = {};
  REFERENCES.forEach(r => { if (!bySlug[r.slug]) bySlug[r.slug] = r; });

  function buildToggle() {
    toggleEl.innerHTML = "";
    LANGUAGES.forEach(l => {
      const b = document.createElement("button");
      b.textContent = l.label;
      b.dataset.lang = l.code;
      if (l.code === mode) b.classList.add("active");
      b.addEventListener("click", () => {
        mode = l.code;
        try { localStorage.setItem("periapsis-lang", mode); } catch (e) {}
        render();
        route();
      });
      toggleEl.appendChild(b);
    });
  }

  function applyStaticStrings() {
    const bi = isBilingual();
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const s = UI[el.dataset.i18n];
      if (!s) return;
      el.innerHTML = s.en + (bi && s.ar ? '<span class="ar" dir="rtl">' + s.ar + "</span>" : "");
    });
    searchEl.placeholder = bi ? UI.searchPH.en + " / " + UI.searchPH.ar : UI.searchPH.en;
  }

  function buildFilters() {
    const bi = isBilingual();
    const counts = { all: REFERENCES.length, free: REFERENCES.filter(r => r.free).length };
    REFERENCES.forEach(r => { counts[r.cat] = (counts[r.cat] || 0) + 1; });
    const make = (id, label, labelAr) => {
      const b = document.createElement("button");
      b.innerHTML = label + (bi && labelAr ? ' <span class="far">' + labelAr + "</span>" : "") + " · " + counts[id];
      b.dataset.cat = id;
      if (id === activeCat) b.classList.add("active");
      b.addEventListener("click", () => { activeCat = id; render(); });
      filtersEl.appendChild(b);
    };
    filtersEl.innerHTML = "";
    make("all", UI.allFilter.en, UI.allFilter.ar);
    // shelves ordered by how many references they hold, biggest first
    const shelves = CATEGORIES.filter(c => counts[c.id]).slice();
    shelves.sort((x, y) => (counts[y.id] - counts[x.id]) || (CATEGORIES.indexOf(x) - CATEGORIES.indexOf(y)));
    shelves.forEach(c => make(c.id, c.label, c.label_ar));

    // free-only toggle: works with the shelves and the search box, not instead of them
    const fb = document.createElement("button");
    fb.className = "free-toggle" + (freeOnly ? " active" : "");
    fb.setAttribute("aria-pressed", freeOnly ? "true" : "false");
    fb.innerHTML = (bi ? UI.freeOnly.en + ' <span class="far">' + UI.freeOnly.ar + "</span>" : UI.freeOnly.en) + " · " + counts.free;
    fb.addEventListener("click", () => { freeOnly = !freeOnly; render(); });
    filtersEl.appendChild(fb);

    // level filter, on its own row
    const br = document.createElement("span");
    br.className = "filter-break";
    filtersEl.appendChild(br);
    const lvlCounts = {};
    REFERENCES.forEach(r => { lvlCounts[r.level] = (lvlCounts[r.level] || 0) + 1; });
    const mk = (id, en, ar, n) => {
      const b = document.createElement("button");
      b.className = "lvl" + (id === activeLevel ? " active" : "");
      b.innerHTML = en + (bi && ar ? ' <span class="far">' + ar + "</span>" : "") + " · " + n;
      b.dataset.level = id;
      b.addEventListener("click", () => { activeLevel = id; render(); });
      filtersEl.appendChild(b);
    };
    mk("all", UI.levelAll.en, UI.levelAll.ar, REFERENCES.length);
    LEVELS.forEach(l => { if (lvlCounts[l.id]) mk(l.id, l.id, l.ar, lvlCounts[l.id]); });
  }

  function matches(r, q) {
    if (!q) return true;
    const hay = (r.title + " " + r.who + " " + r.desc + " " + (r.desc_ar || "") + " " +
                 catLabel(r.cat) + " " + catLabelAr(r.cat) + " " + r.type).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(w => hay.includes(w));
  }

  function card(r) {
    const bi = isBilingual();
    const el = document.createElement("article");
    el.className = "card";
    el.innerHTML =
      '<div class="tags">' +
        '<span class="tag type">' + r.type + "</span>" +
        '<span class="tag">' + r.level + "</span>" +
        (r.free ? '<span class="tag level free">Free</span>' : "") +
      "</div>" +
      '<h3><a href="#/ref/' + r.slug + '">' + r.title + "</a></h3>" +
      '<p class="who">' + r.who + " · " + catLabel(r.cat) + (bi ? ' <span class="ar" dir="rtl" style="display:inline">' + catLabelAr(r.cat) + "</span>" : "") + "</p>" +
      '<p class="why">' + r.desc + "</p>" +
      (bi && r.desc_ar ? '<p class="why ar" dir="rtl">' + r.desc_ar + "</p>" : "") +
      '<a class="more" href="#/ref/' + r.slug + '">' + UI.openEntry.en +
      (bi ? ' <span class="ar" dir="rtl">' + UI.openEntry.ar + "</span>" : "") + "</a>";
    return el;
  }

  function render() {
    buildToggle();
    applyStaticStrings();
    buildFilters();
    const bi = isBilingual();
    const q = searchEl.value.trim();
    const list = REFERENCES.filter(r =>
      (activeCat === "all" || r.cat === activeCat) && (activeLevel === "all" || r.level === activeLevel) &&
      (!freeOnly || r.free) && matches(r, q));
    grid.innerHTML = "";
    list.forEach(r => grid.appendChild(card(r)));
    let en = list.length + " " + (list.length === 1 ? UI.refWordOne.en : UI.refWord.en) +
      (activeCat !== "all" ? " " + UI.inCat.en + " " + catLabel(activeCat) : "") +
      (activeLevel !== "all" ? " · " + activeLevel : "") +
      (freeOnly ? " · " + UI.freeOnly.en.toLowerCase() : "") +
      (q ? ' ' + UI.matching.en + ' "' + q + '"' : "");
    if (bi) {
      const ar = list.length + " " + UI.refWord.ar +
        (activeCat !== "all" ? " " + UI.inCat.ar + " " + catLabelAr(activeCat) : "") +
        (activeLevel !== "all" ? " · " + ((LEVELS.find(l => l.id === activeLevel) || {}).ar || "") : "") +
        (freeOnly ? " · " + UI.freeOnly.ar : "") +
        (q ? ' ' + UI.matching.ar + ' «' + q + '»' : "");
      en += ' <span class="ar" dir="rtl">' + ar + "</span>";
    }
    countEl.innerHTML = en;
    emptyEl.hidden = list.length > 0;
    renderPaths();
  }

  // ---------- reading paths ----------

  PATHS.forEach(p => { p.steps.forEach(s => { s.r = bySlug[slugify(s.ref)] || null; }); p.steps = p.steps.filter(s => s.r); });
  const pathById = {};
  PATHS.forEach(p => { pathById[p.id] = p; });
  const doneCount = p => p.steps.filter(s => done[s.r.slug]).length;
  const pathsOf = r => PATHS.filter(p => p.steps.some(s => s.r.slug === r.slug));

  function renderPaths() {
    const gridEl = document.getElementById("path-grid");
    if (!gridEl) return;
    const bi = isBilingual();
    gridEl.innerHTML = "";
    PATHS.forEach(p => {
      const d = doneCount(p), n = p.steps.length;
      const el = document.createElement("article");
      el.className = "card path-card";
      el.innerHTML =
        '<div class="tags"><span class="tag type">Path</span><span class="tag">' + p.level + "</span>" +
          '<span class="tag">' + n + " " + UI.stepsWord.en + "</span></div>" +
        '<h3><a href="#/path/' + p.id + '">' + p.title + "</a></h3>" +
        (bi ? '<p class="who ar" dir="rtl">' + p.title_ar + "</p>" : "") +
        '<p class="why">' + p.blurb + "</p>" +
        (bi ? '<p class="why ar" dir="rtl">' + p.blurb_ar + "</p>" : "") +
        '<div class="pbar"><i style="width:' + Math.round(100 * d / n) + '%"></i></div>' +
        '<p class="pcount">' + d + " / " + n + " " + UI.readWord.en +
          (bi ? ' <span class="ar" dir="rtl">' + UI.readWord.ar + "</span>" : "") + "</p>" +
        '<a class="more" href="#/path/' + p.id + '">' + UI.pathOpen.en +
          (bi ? ' <span class="ar" dir="rtl">' + UI.pathOpen.ar + "</span>" : "") + "</a>";
      gridEl.appendChild(el);
    });
  }

  function pathHTML(p) {
    const bi = isBilingual();
    const both = s => s.en + (bi && s.ar ? ' <span class="ar" dir="rtl">' + s.ar + "</span>" : "");
    const d = doneCount(p), n = p.steps.length;
    return "" +
      '<a class="back" href="#paths">&#8592; ' + both(UI.pathBack) + "</a>" +
      '<p class="d-kicker">' + both(UI.pathKicker) + "</p>" +
      '<div class="tags"><span class="tag type">Path</span><span class="tag">' + p.level + "</span>" +
        '<span class="tag">' + n + " " + UI.stepsWord.en + "</span></div>" +
      '<h1 class="d-title">' + p.title + (bi ? ' <span class="ar" dir="rtl" style="font-size:.6em;color:#c8d0dd">' + p.title_ar + "</span>" : "") + "</h1>" +
      '<p class="d-desc">' + p.blurb + "</p>" +
      (bi ? '<p class="d-desc ar" dir="rtl">' + p.blurb_ar + "</p>" : "") +
      '<div class="d-pbar"><i id="p-bar" style="width:' + Math.round(100 * d / n) + '%"></i></div>' +
      '<p class="d-pcount"><span id="p-count">' + d + " / " + n + "</span> " + UI.readWord.en +
        " · " + UI.progressNote.en + (bi ? ' <span class="ar" dir="rtl">' + UI.progressNote.ar + "</span>" : "") + "</p>" +
      '<ol class="steps">' +
        p.steps.map((s, i) => {
          const r = s.r, on = !!done[r.slug];
          return '<li class="step' + (on ? " done" : "") + '" data-slug="' + r.slug + '">' +
            '<span class="n">' + (i + 1) + "</span><div>" +
            '<h3><a href="#/ref/' + r.slug + '">' + r.title + "</a></h3>" +
            '<p class="smeta">' + r.type + " · " + r.who + " · " + r.level + (r.free ? " · " + UI.freeTag.en : "") + "</p>" +
            '<p class="snote">' + s.note + "</p>" +
            (bi ? '<p class="snote ar" dir="rtl">' + s.note_ar + "</p>" : "") +
            '<div class="sact"><button type="button" aria-pressed="' + on + '">' +
              (on ? UI.markUndo.en : UI.markRead.en) +
              (bi ? ' <span class="ar" dir="rtl">' + (on ? UI.markUndo.ar : UI.markRead.ar) + "</span>" : "") + "</button>" +
              '<a href="#/ref/' + r.slug + '">' + UI.entryKicker.en + " &rarr;</a></div>" +
            "</div></li>";
        }).join("") +
      "</ol>" +
      '<a class="back bottom" href="#paths">&#8592; ' + both(UI.pathBack) + "</a>";
  }

  function showPath(p) {
    homeSections.forEach(s => { s.hidden = true; });
    if (readEl) { readEl.hidden = true; readEl.innerHTML = ""; }
    detailEl.hidden = false;
    detailEl.innerHTML = pathHTML(p);
    document.title = p.title + " — Periapsis";
    window.scrollTo(0, 0);
    const bi = isBilingual();
    detailEl.querySelectorAll(".step").forEach(li => {
      const btn = li.querySelector("button");
      btn.addEventListener("click", () => {
        const slug = li.dataset.slug;
        if (done[slug]) delete done[slug]; else done[slug] = 1;
        saveDone();
        const on = !!done[slug];
        li.classList.toggle("done", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        btn.innerHTML = (on ? UI.markUndo.en : UI.markRead.en) +
          (bi ? ' <span class="ar" dir="rtl">' + (on ? UI.markUndo.ar : UI.markRead.ar) + "</span>" : "");
        const d = doneCount(p), n = p.steps.length;
        document.getElementById("p-bar").style.width = Math.round(100 * d / n) + "%";
        document.getElementById("p-count").textContent = d + " / " + n;
      });
    });
  }

  // ---------- one page per reference ----------

  function detailHTML(r) {
    const bi = isBilingual();
    const both = s => s.en + (bi && s.ar ? ' <span class="ar" dir="rtl">' + s.ar + "</span>" : "");
    const frame = embedUrl(r);
    const host = hostOf(r.url);
    const related = REFERENCES.filter(x => x.cat === r.cat && x.slug !== r.slug).slice(0, 3);
    return "" +
      '<a class="back" href="#library">&#8592; ' + both(UI.back) + "</a>" +
      '<p class="d-kicker">' + both(UI.entryKicker) + "</p>" +
      '<div class="tags">' +
        '<span class="tag type">' + r.type + "</span>" +
        '<span class="tag">' + r.level + "</span>" +
        (r.free ? '<span class="tag level free">' + UI.freeTag.en + "</span>" : "") +
        '<span class="tag">' + catLabel(r.cat) + (bi ? " · " + catLabelAr(r.cat) : "") + "</span>" +
      "</div>" +
      '<h1 class="d-title">' + r.title + "</h1>" +
      '<p class="d-by">' + r.who + "</p>" +
      '<dl class="d-meta">' +
        "<div><dt>" + both(UI.publisherLbl) + "</dt><dd>" + publisherOf(r.url) + "</dd></div>" +
        "<div><dt>" + both(UI.shelfLbl) + "</dt><dd>" + catLabel(r.cat) + "</dd></div>" +
        "<div><dt>" + both(UI.levelLbl) + "</dt><dd>" + r.level + "</dd></div>" +
      "</dl>" +
      '<p class="d-desc">' + r.desc + "</p>" +
      (bi && r.desc_ar ? '<p class="d-desc ar" dir="rtl">' + r.desc_ar + "</p>" : "") +
      '<div class="d-actions">' +
        '<a class="btn primary" href="' + r.url + '" target="_blank" rel="noopener">' + both(UI.openSource) + " &#8599;</a>" +
        (frame ? '<a class="btn" href="#reader">' + both(UI.readHere) + "</a>" : "") +
        (r.slug === "astronomy-2e" ? '<a class="btn primary" href="#/read/ga-big-picture">' + (bi ? 'اقرأه بالعربي والإنجليزي <span class="ar" dir="rtl">Read it in Arabic and English</span>' : "Read it in Arabic and English") + "</a>" : "") +
      "</div>" +
      (r.slug === "astronomy-2e" ? (function () {
        const chs = ((window.PERIAPSIS_CATALOG || {}).chapters || []);
        if (!chs.length) return "";
        const groups = {};
        chs.forEach(function (x) {
          const k = String(x.num).split(".")[0];
          (groups[k] = groups[k] || []).push(x);
        });
        const body = Object.keys(groups).map(function (k) {
          const rows = groups[k].map(function (x) {
            const label = x.num + " " + x.title.en;
            return x.status === "live"
              ? '<li><a href="#/read/' + x.id + '">' + label + "</a></li>"
              : '<li class="off">' + label + "</li>";
          }).join("");
          return '<div class="ch-group"><h3>' + (bi ? "الفصل " + k : "Chapter " + k) + "</h3><ul>" + rows + "</ul></div>";
        }).join("");
        const live = chs.filter(function (x) { return x.status === "live"; }).length;
        return '<section class="chapters"><h2>' + (bi ? "الفصول <span class=\"ar\" dir=\"rtl\">Chapters</span>" : "Chapters") +
          "</h2><p class=\"d-desc\">" + (bi
            ? live + " من " + chs.length + " فصلًا مترجمًا ومنشورًا، بالعربية والإنجليزية جنبًا إلى جنب."
            : live + " of " + chs.length + " chapters translated and live, English with Arabic beside it.") +
          "</p>" + body + "</section>";
      })() : "") +
      (frame ?
        '<section class="reader" id="reader">' +
          '<div class="reader-bar"><span>' + both(UI.readerNote) + "</span>" +
            '<a href="' + r.url + '" target="_blank" rel="noopener">' + host + " &#8599;</a></div>" +
          '<iframe src="' + frame + '" title="' + r.title + '" loading="lazy" referrerpolicy="no-referrer"></iframe>' +
        "</section>" : "") +
      (pathsOf(r).length ? '<section class="inpaths"><h2>' + both(UI.inPaths) + "</h2>" +
        pathsOf(r).map(p => '<a href="#/path/' + p.id + '">' + p.title + "</a>").join("") + "</section>" : "") +
      '<section class="related"><h2>' + both(UI.related) + "</h2><div class=\"rel-grid\">" +
        related.map(x => '<a class="rel" href="#/ref/' + x.slug + '"><span class="rel-type">' + x.type +
          "</span><strong>" + x.title + '</strong><span class="rel-who">' + x.who + "</span></a>").join("") +
      "</div></section>" +
      '<a class="back bottom" href="#library">&#8592; ' + both(UI.back) + "</a>";
  }

  function showDetail(r) {
    homeSections.forEach(s => { s.hidden = true; });
    detailEl.hidden = false;
    detailEl.innerHTML = detailHTML(r);
    document.title = r.title + " — Periapsis";
    window.scrollTo(0, 0);
  }

  const licEl = document.getElementById("licences");

  function showLicences() {
    homeSections.forEach(s => { s.hidden = true; });
    if (detailEl) { detailEl.hidden = true; detailEl.innerHTML = ""; }
    if (readEl) { readEl.hidden = true; readEl.innerHTML = ""; }
    if (licEl) licEl.hidden = false;
    document.title = "Licences — Periapsis";
    window.scrollTo(0, 0);
  }

  function showHome() {
    if (licEl) licEl.hidden = true;
    if (!detailEl.hidden) {
      detailEl.hidden = true;
      detailEl.innerHTML = "";
    }
    if (readEl) { readEl.hidden = true; readEl.innerHTML = ""; }
    homeSections.forEach(s => { s.hidden = false; });
    renderPaths();
    document.title = BASE_TITLE;
    const h = location.hash;
    if (h && !h.startsWith("#/")) {
      const el = document.querySelector(h);
      if (el) el.scrollIntoView();
    }
  }

  function showReader(id) {
    homeSections.forEach(s => { s.hidden = true; });
    if (detailEl) { detailEl.hidden = true; detailEl.innerHTML = ""; }
    readEl.hidden = false;
    window.PERIAPSIS_READER.render(readEl, id, isBilingual());
    const ch = (window.PERIAPSIS_CHAPTERS || {})[id];
    document.title = (ch && ch.title ? ch.title.en : "Reader") + " — Periapsis";
    window.scrollTo(0, 0);
  }

  function route() {
    const mr = location.hash.match(/^#\/read\/([^/?#]+)/);
    if (mr && window.PERIAPSIS_READER) { showReader(mr[1]); return; }
    const mp = location.hash.match(/^#\/path\/([^/?#]+)/);
    if (mp && pathById[mp[1]]) { showPath(pathById[mp[1]]); return; }
    if (location.hash === "#/licences") { showLicences(); return; }
    const m = location.hash.match(/^#\/ref\/([^/?#]+)/);
    let r = null;
    if (m) { try { r = bySlug[decodeURIComponent(m[1])]; } catch (e) { r = bySlug[m[1]]; } }
    if (r) showDetail(r); else showHome();
  }

  let t;
  searchEl.addEventListener("input", () => { clearTimeout(t); t = setTimeout(render, 120); });
  window.addEventListener("hashchange", route);
  render();
  route();
})();
