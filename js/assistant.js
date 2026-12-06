// Periapsis assistant: a small panel that answers from this library.
// The key lives in the Worker, never here. Endpoint: periapsis-assistant.mero20041.workers.dev
(function () {
  const ENDPOINT = "https://periapsis-assistant.mero20041.workers.dev/";
  const HINT = "يجيب من مكتبة بيرياسيس فقط، وليس روبوت محادثة عامًا. · Answers from this library only, not a general chatbot.";

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function currentContext() {
    const h = (location.hash || "").replace(/^#/, "");
    const ctx = { page: h || "library", shelf: "", reference: "" };
    const mRef = h.match(/^\/ref\/(.+)$/);
    const mRead = h.match(/^\/read\/(.+)$/);
    if (mRef) {
      ctx.reference = mRef[1];
      try {
        const r = (window.PERIAPSIS_REFS || window.REFERENCES || []).find(function (x) { return x.slug === mRef[1]; });
        if (r) { ctx.shelf = r.cat || ""; ctx.reference = r.title || ctx.reference; }
      } catch (e) {}
    } else if (mRead) {
      ctx.reference = mRead[1];
      ctx.shelf = "reader";
    }
    return ctx;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Turn reference titles mentioned in an answer into links to their entry pages.
  function linkify(text) {
    let out = escapeHtml(text);
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    const refs = (window.PERIAPSIS_REFS || window.REFERENCES || []).filter(function (r) { return r.slug && r.title && r.title.length >= 8; });
    refs.sort(function (a, b) { return b.title.length - a.title.length; });
    refs.forEach(function (r) {
      const safe = escapeHtml(r.title);
      if (out.indexOf(safe) === -1) return;
      out = out.split(safe).join('<a href="#/ref/' + r.slug + '">' + safe + "</a>");
    });
    // A linked title should read as the title alone: drop the quotes and the bold
    // that wrapped it, so no stray marks sit around the link.
    out = out.replace(/<strong>\s*((?:&quot;|[\u201c\u201d\u2018\u2019\u00ab\u00bb])*)\s*(<a [^>]*>[\s\S]*?<\/a>)\s*((?:&quot;|[\u201c\u201d\u2018\u2019\u00ab\u00bb])*)\s*<\/strong>/g, "$2");
    out = out.replace(/(?:&quot;|[\u201c\u201d\u2018\u2019\u00ab\u00bb])(<a [^>]*>[\s\S]*?<\/a>)(?:&quot;|[\u201c\u201d\u2018\u2019\u00ab\u00bb])/g, "$1");
    out = out.replace(/<strong>\s*(<a [^>]*>[\s\S]*?<\/a>)\s*<\/strong>/g, "$1");
    // Never let raw emphasis markers reach the reader.
    out = out.replace(/\*\*/g, "");
    return out;
  }

  function build() {
    if (document.getElementById("ask-btn")) return;

    const btn = el("button", "ask-btn");
    btn.id = "ask-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "اسأل عن المكتبة · Ask the library");
    btn.innerHTML = '<span class="ask-ico" aria-hidden="true">?</span><span class="ask-lbl">اسأل · Ask</span>';

    const panel = el("section", "ask-panel");
    panel.id = "ask-panel";
    panel.hidden = true;
    panel.setAttribute("aria-label", "Periapsis assistant");
    panel.innerHTML =
      '<header class="ask-head"><div><strong>مساعد بيرياسيس · Periapsis assistant</strong>' +
      '<p class="ask-hint">' + HINT + "</p></div>" +
      '<button type="button" class="ask-close" aria-label="Close">×</button></header>' +
      '<div class="ask-log" role="log" aria-live="polite"></div>' +
      '<form class="ask-form"><input type="text" name="q" autocomplete="off" ' +
      'placeholder="اسأل عن مرجع أو موضوع · Ask about a reference or topic" aria-label="Your question" maxlength="500">' +
      '<button type="submit">إرسال · Send</button></form>';

    document.body.appendChild(btn);
    document.body.appendChild(panel);

    const log = panel.querySelector(".ask-log");
    const form = panel.querySelector(".ask-form");
    const input = form.querySelector("input");

    function open() {
      panel.hidden = false;
      btn.classList.add("open");
      setTimeout(function () { input.focus(); }, 30);
    }
    function close(refocus) {
      panel.hidden = true;
      btn.classList.remove("open");
      if (refocus !== false) btn.focus();
    }
    btn.addEventListener("click", function () { panel.hidden ? open() : close(); });
    panel.querySelector(".ask-close").addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !panel.hidden) close();
    });
    // Tapping anywhere outside the panel puts it away, without stealing focus back to the button.
    document.addEventListener("pointerdown", function (e) {
      if (panel.hidden) return;
      if (panel.contains(e.target) || btn.contains(e.target)) return;
      close(false);
    }, true);

    function say(kind, html) {
      const row = el("div", "ask-msg ask-" + kind);
      row.innerHTML = html;
      log.appendChild(row);
      log.scrollTop = log.scrollHeight;
      return row;
    }

    let busy = false;
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      const q = input.value.trim();
      if (!q || busy) return;
      busy = true;
      input.value = "";
      say("q", escapeHtml(q));
      const thinking = say("thinking", '<span class="ask-dots" aria-hidden="true"></span> أفكر… · Thinking…');
      const ctx = currentContext();
      let timer = setTimeout(function () {
        if (thinking.parentNode) {
          thinking.className = "ask-msg ask-err";
          thinking.innerHTML = "لم يصل ردّ في الوقت المناسب. جرّب مرة أخرى. · No reply in time. Please try again.";
        }
      }, 45000);

      try {
        if (navigator.onLine === false) throw new Error("offline");
        const ctrl = new AbortController();
        const abort = setTimeout(function () { ctrl.abort(); }, 40000);
        const res = await fetch(ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, context: ctx }),
          signal: ctrl.signal
        });
        clearTimeout(abort);
        clearTimeout(timer);

        if (res.status === 429) {
          thinking.className = "ask-msg ask-err";
          thinking.innerHTML = "وصلنا حد الأسئلة الآن (١٥ سؤالًا كل عشر دقائق). جرّب بعد قليل. · Question limit reached for now. Try again in a few minutes.";
        } else if (!res.ok) {
          thinking.className = "ask-msg ask-err";
          thinking.innerHTML = "حدث خطأ في الخدمة. جرّب مرة أخرى. · The service returned an error. Please try again.";
        } else {
          const data = await res.json();
          const answer = (data && data.answer) ? String(data.answer) : "";
          if (!answer) {
            thinking.className = "ask-msg ask-err";
            thinking.innerHTML = "وصل ردّ فارغ. جرّب صياغة أخرى. · The reply came back empty. Try rephrasing.";
          } else {
            thinking.className = "ask-msg ask-a";
            thinking.innerHTML = linkify(answer);
          }
        }
      } catch (err) {
        clearTimeout(timer);
        thinking.className = "ask-msg ask-err";
        thinking.innerHTML = (err && err.name === "AbortError")
          ? "انتهى وقت الانتظار. جرّب مرة أخرى. · The request timed out. Please try again."
          : "لا يوجد اتصال بالشبكة الآن. · No network connection right now.";
      } finally {
        busy = false;
        input.focus();
      }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
