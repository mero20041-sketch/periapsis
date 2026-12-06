// Parallel reader: two columns, one language each, swap direction, hide Arabic, font size.
// One data file per chapter (js/reader/<id>.js, or the catalog entry's "file" if it sets one)
// plus the book index (js/reader/catalog.js).
(function () {
  const KEY = "periapsis-reader";
  let prefs = { ar: true, swap: false, fs: 18 };
  try { Object.assign(prefs, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) {}
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {} };
  // Chapter files carry the same version as the rest of the site, so a chapter that
  // changes gets a new URL and a cached browser cannot serve the old one. The version
  // is read from the catalog script tag index.html loads, which is the one place it
  // is written; the fallback only matters if that tag ever loses its query string.
  const assetVersion = () => {
    try {
      const s = document.querySelector('script[src*="js/reader/catalog"]');
      const m = s && s.src.match(/[?&]v=([^&#]+)/);
      if (m) return m[1];
    } catch (e) {}
    return (window.PERIAPSIS_CATALOG && window.PERIAPSIS_CATALOG.version) || "9";
  };
  const chOf = id => (window.PERIAPSIS_CHAPTERS || {})[id];
  const cat = () => window.PERIAPSIS_CATALOG || { chapters: [] };
  const lbl = (o, bi) => o ? o.en + (bi && o.ar ? ' <span class="ar" dir="rtl">' + o.ar + "</span>" : "") : "";

  function figHtml(f, bi) {
    const cap = bi
      ? '<p class="figcap-ar" dir="rtl">' + f.caption.ar + '</p><p class="figcap-en">' + f.caption.en + "</p>"
      : '<p class="figcap-en">' + f.caption.en + "</p>";
    const look = (bi && f.look) ? '<p class="figlook" dir="rtl">' + f.look + "</p>" : "";
    const c = f.credit || {};
    const cr = '<p class="figcredit">' + (c.author || "") +
      ' · <a href="' + c.page + '" target="_blank" rel="noopener">Wikimedia Commons</a> · ' +
      (c.licence || "") + (c.licenceUrl ? ' · <a href="' + c.licenceUrl + '" target="_blank" rel="noopener">licence</a>' : "") + "</p>";
    const cls = f.bg === "light" ? "fig fig-light" : "fig";
    return '<figure class="' + cls + '"><img src="' + f.file + '?v=' + assetVersion() + '" alt="' + (f.alt || "") + '" loading="lazy"' +
      (f.w ? ' width="' + f.w + '"' : "") + (f.h ? ' height="' + f.h + '"' : "") + '>' +
      "<figcaption>" + cap + look + cr + "</figcaption></figure>";
  }

  function render(el, id, bi) {
    const ch = chOf(id);
    if (!ch) {
      if (!render.tried) render.tried = {};
      if (!render.tried[id]) {
        render.tried[id] = true;
        const s = document.createElement("script");
        const ent = (cat().chapters || []).filter(function (x) { return x.id === id; })[0];
        const file = (ent && ent.file) || id;
        s.src = "js/reader/" + file + ".js?v=" + assetVersion();
        s.onload = () => { if (chOf(id)) render(el, id, bi); else el.innerHTML = '<p class="empty">This chapter is not loaded yet.</p>'; };
        s.onerror = () => { el.innerHTML = '<p class="empty">This chapter is not loaded yet.</p>'; };
        document.head.appendChild(s);
        el.innerHTML = '<p class="empty">Loading chapter…</p>';
      } else {
        el.innerHTML = '<p class="empty">This chapter is not loaded yet.</p>';
      }
      return;
    }
    const c = cat(), src = ch.source || {};
    const BOOK = {
      "1": { en: "The Modern View of the Cosmos", ar: "\u0627\u0644\u0646\u0638\u0631\u0629 \u0627\u0644\u062d\u062f\u064a\u062b\u0629 \u0625\u0644\u0649 \u0627\u0644\u0643\u0648\u0646" },
      "2": { en: "Observational Astronomy", ar: "\u0639\u0644\u0645 \u0627\u0644\u0641\u0644\u0643 \u0627\u0644\u0631\u0635\u062f\u064a" },
      "3": { en: "Motion and Gravity", ar: "\u0627\u0644\u062d\u0631\u0643\u0629 \u0648\u0627\u0644\u062c\u0630\u0628" },
      "4": { en: "Principles of Light", ar: "\u0645\u0628\u0627\u062f\u0626 \u0627\u0644\u0636\u0648\u0621" },
      "5": { en: "Telescopes", ar: "\u0627\u0644\u062a\u0644\u0633\u0643\u0648\u0628\u0627\u062a" },
      "6": { en: "Planetary science", ar: "\u0639\u0644\u0648\u0645 \u0627\u0644\u0643\u0648\u0627\u0643\u0628" },
      "7": { en: "Earth as a Planet", ar: "\u0627\u0644\u0623\u0631\u0636 \u0643\u0648\u0643\u0628\u064b\u0627" },
      "8": { en: "Space Exploration", ar: "استكشاف الفضاء" },
      "9": { en: "Astrobiology and Extraterrestrial Life", ar: "علم الأحياء الفلكي والحياة خارج الأرض" },
      "10": { en: "The Sun", ar: "الشمس" },
      "11": { en: "Stars", ar: "النجوم" },
      "12": { en: "The Stellar Life Cycle", ar: "دورة حياة النجوم" },
      "13": { en: "Black Holes", ar: "الثقوب السوداء" },
      "14": { en: "Galaxies", ar: "المجرات" },
      "15": { en: "Gamma-Ray Bursts and Cosmic Rays", ar: "انفجارات أشعة جاما والأشعة الكونية" },
      "16": { en: "Cosmology", ar: "علم الكونيات" },
      "17": { en: "References", ar: "المراجع" },
      "18": { en: "Exercises", ar: "تمارين" }
    };
    function bookOf(num) { return String(num).split(".")[0]; }
    const itemHtml = x => {
      const cur = x.id === id ? ' class="cur" aria-current="page"' : "";
      return x.status === "live"
        ? '<a' + cur + ' href="#/read/' + x.id + '">' + x.num + " " + x.title.en + "</a>"
        : '<span class="off" title="queued">' + x.num + " " + x.title.en + "</span>";
    };
    const toc = (c.chapters || []).map(itemHtml).join("");

    const catEntry = (c.chapters || []).filter(function (x) { return x.id === id; })[0];
    const curLabel = catEntry ? (catEntry.num + " " + catEntry.title.en) : ch.title.en;
    const groups = [];
    (c.chapters || []).forEach(function (x) {
      const g = bookOf(x.num);
      let e = groups.filter(function (y) { return y.g === g; })[0];
      if (!e) { e = { g: g, items: [] }; groups.push(e); }
      e.items.push(x);
    });
    const curGroup = catEntry ? bookOf(catEntry.num) : null;
    const tocWide = groups.map(function (g) {
      const open = g.g === curGroup ? " open" : "";
      const bk = BOOK[g.g];
      const lab = "Chapter " + g.g + (bk ? " \u00b7 " + bk.en + (bi ? " \u00b7 " + bk.ar : "") : "");
      return '<details class="toc-grp"' + open + ">" +
        '<summary><span class="tg-lab">' + lab + '</span><span class="tg-n">' + g.items.length + "</span></summary>" +
        '<nav class="read-toc" aria-label="Chapters">' + g.items.map(itemHtml).join("") + "</nav></details>";
    }).join("");

    el.innerHTML =
      '<a class="back" href="#/ref/astronomy-2e">&#8592; ' +
        (bi ? '<span class="t-en">Back to the reference</span><span class="t-ar">رجوع إلى المرجع</span>' : '<span class="t-en">Back to the reference</span>') + "</a>" +
      '<p class="d-kicker">' + (bi ? 'قارئ متوازي <span class="en">Parallel reader</span>' : "Parallel reader") + "</p>" +
      '<h1 class="read-title">' + lbl(ch.title, bi) + "</h1>" +
      '<div class="lic">' +
        "<p>" + (bi ? "المصدر: " : "Source: ") +
          (src.url ? '<a href="' + src.url + '" target="_blank" rel="noopener">' + src.publisher + " — " + src.book + " &#8599;</a>" : src.publisher) +
          (src.license ? ' · <a href="' + src.licenseUrl + '" target="_blank" rel="noopener">' + src.license + "</a>" : "") +
        "</p>" +
        (ch.note ? "<p>" + lbl(ch.note, bi) + "</p>" : "") +
      "</div>" +
      '<div class="read-controls" role="group" aria-label="Reader controls">' +
        '<span class="lead" data-act="lead" aria-live="polite"></span>' +
        '<button data-act="ar" aria-pressed="true"></button>' +
        '<button data-act="swap">' + (bi ? 'اقلب الاتجاه <span class="en">Swap columns</span>' : "Swap columns") + "</button>" +
        '<span class="fs"><button data-act="minus" aria-label="Smaller text">A&minus;</button><button data-act="plus" aria-label="Larger text">A+</button></span>' +
      "</div>" +
      '<details class="read-toc-mini">' +
        '<summary><span class="mini-cur">' + curLabel + '</span>' +
          '<span class="chev" aria-hidden="true">&#9662;</span></summary>' +
        '<nav class="read-toc" aria-label="Chapters">' + toc + "</nav>" +
      "</details>" +
      '<nav class="read-toc-wide" aria-label="Chapters">' + tocWide + "</nav>" +
      (ch.sections || []).map(s =>
        '<section class="sec" id="s-' + s.id + '">' +
          '<h2><span class="num">' + s.num + "</span> " + lbl(s.title, bi) + "</h2>" +
          '<div class="pairs">' + s.paras.map((p, i) =>
            '<div class="pair"><p class="pen" lang="en">' + p.en + '</p><p class="par" lang="ar" dir="rtl">' + p.ar + "</p></div>" +
            (s.figures || []).filter(f => f.after === i).map(f => figHtml(f, bi)).join("")).join("") +
          "</div></section>").join("") +
      (ch.takeaway ? '<div class="takeaway">' +
        (bi ? '<p class="tk-ar" dir="rtl">' + ch.takeaway.ar + '</p><p class="tk-en">' + ch.takeaway.en + '</p>'
            : '<p class="tk-en">' + ch.takeaway.en + '</p>') + "</div>" : "") +
      '<p class="lic-more"><a href="licences.html">Figure credits and licences · نسب الرسومات والتراخيص</a></p>' +
      '<p class="read-foot">' + (bi
        ? 'الترجمة العربية من إعداد Periapsis، منشورة برخصة CC BY-SA 4.0 مثل الأصل. <span class="en">Arabic translation by Periapsis, published under CC BY-SA 4.0 like the original.</span>'
        : "Arabic translation by Periapsis, published under CC BY-SA 4.0 like the original.") + "</p>";

    const apply = () => {
      el.classList.toggle("hide-ar", !prefs.ar);
      el.classList.toggle("ar-first", !!prefs.swap);
      el.style.setProperty("--read-fs", prefs.fs + "px");
      const b1 = el.querySelector('[data-act="ar"]'), lead = el.querySelector('[data-act="lead"]');
      b1.innerHTML = prefs.ar
        ? (bi ? 'إخفاء العربي <span class="en">Hide Arabic</span>' : "Hide Arabic")
        : (bi ? 'إظهار العربي <span class="en">Show Arabic</span>' : "Show Arabic");
      b1.classList.toggle("on", !prefs.ar);
      b1.setAttribute("aria-pressed", prefs.ar ? "false" : "true");
      lead.textContent = prefs.swap
        ? (bi ? "العربية أولًا · Arabic leads" : "Arabic leads")
        : (bi ? "English leads · الإنجليزية أولًا" : "English leads");
    };
    el.querySelectorAll("[data-act]").forEach(b => b.addEventListener("click", () => {
      const a = b.dataset.act;
      if (a === "ar") prefs.ar = !prefs.ar;
      if (a === "swap") prefs.swap = !prefs.swap;
      if (a === "minus") prefs.fs = Math.max(15, prefs.fs - 1);
      if (a === "plus") prefs.fs = Math.min(24, prefs.fs + 1);
      save(); apply();
    }));
    apply();
  }

  window.PERIAPSIS_READER = { render, has: id => !!chOf(id) };
})();
