/* ============================================================
   PORTFOLIO v3 — behaviour
   You should not need to edit this file. Edit content.js.
   ============================================================ */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var STORE = "v3-lang";
  var lang = "en";

  try { lang = localStorage.getItem(STORE) || "en"; } catch (e) {}

  /* pick the right language out of a {en, ar} object */
  function t(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] != null ? v[lang] : (v.en || "");
  }

  /* get a value by dotted path, e.g. get("hero.first") */
  function get(path) {
    return path.split(".").reduce(function (o, k) {
      return o && o[k] != null ? o[k] : null;
    }, SITE);
  }

  function fillText() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = get(el.getAttribute("data-i18n"));
      if (v != null) el.textContent = t(v);
    });
    document.title = t(SITE.brand ? SITE.brand.name : "Tarek Hossam") + " — " + (lang === "ar" ? "مواقع ومتاجر" : "Websites & shops");
  }

  function renderNav() {
    var box = document.getElementById("navLinks");
    if (!box) return;
    box.innerHTML = "";
    (SITE.nav || []).forEach(function (item) {
      var a = document.createElement("a");
      a.href = item.href;
      a.textContent = t(item.label);
      box.appendChild(a);
    });
  }

  function applyLang(next) {
    lang = next === "ar" ? "ar" : "en";
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var lbl = document.getElementById("langLabel");
    if (lbl && SITE.langLabel) lbl.textContent = t(SITE.langLabel);
    fillText();
    renderNav();
    renderWork();
    renderIntro(); renderNumbers(); renderKit(); renderProc(); renderStory(); renderPrices(); renderContact();
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }



  /* ---------- intro tiles ---------- */
  function renderIntro() {
    var box = document.getElementById("introTiles");
    if (!box || !SITE.intro) return;
    box.innerHTML = "";
    (SITE.intro.tiles || []).forEach(function (x) {
      var d = document.createElement("div");
      d.className = "tile";
      d.innerHTML = '<span class="tile__mark"></span><span class="tile__name"></span><span class="tile__note"></span>';
      d.querySelector(".tile__mark").textContent = x.mark;
      d.querySelector(".tile__name").textContent = t(x.name);
      d.querySelector(".tile__note").textContent = t(x.note);
      box.appendChild(d);
    });
  }

  /* ---------- by the numbers ---------- */
  function renderNumbers() {
    var row = document.getElementById("numRow");
    if (!row || !SITE.numbers) return;
    row.innerHTML = "";
    (SITE.numbers.items || []).forEach(function (x) {
      var d = document.createElement("div");
      d.className = "num";
      d.innerHTML = '<span class="num__n"></span><span class="num__cap"></span>';
      d.querySelector(".num__n").textContent = x.n;
      d.querySelector(".num__cap").textContent = t(x.cap);
      row.appendChild(d);
    });
  }

  /* ---------- the kit ---------- */
  function renderKit() {
    var grid = document.getElementById("kitGrid");
    if (!grid || !SITE.kit) return;
    var logos = window.LOGOS || {};
    grid.innerHTML = "";
    (SITE.kit.items || []).forEach(function (x) {
      var d = document.createElement("div");
      d.className = "tool";
      d.innerHTML = '<span class="tool__ico"></span><span class="tool__name"></span>';
      d.querySelector(".tool__ico").innerHTML = logos[x.logo] || "";
      d.querySelector(".tool__name").textContent = x.name;
      grid.appendChild(d);
    });
  }

  /* ---------- process ---------- */
  var procIdx = 0;
  function renderProc() {
    var chips = document.getElementById("procChips");
    if (!chips || !SITE.process) return;
    chips.innerHTML = "";
    (SITE.process.steps || []).forEach(function (st, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip" + (i === procIdx ? " chip--on" : "");
      b.innerHTML = '<span class="chip__n"></span><span class="chip__t"></span>';
      b.querySelector(".chip__n").textContent = st.n;
      b.querySelector(".chip__t").textContent = t(st.t);
      b.addEventListener("click", function () { procIdx = i; renderProc(); });
      chips.appendChild(b);
    });
    showProc();
  }
  function showProc() {
    var st = (SITE.process.steps || [])[procIdx] || {};
    var n = document.getElementById("procN"), ti = document.getElementById("procT"), d = document.getElementById("procD");
    if (n) n.textContent = st.n || "";
    if (ti) ti.textContent = t(st.t);
    if (d) d.textContent = t(st.d);
  }

  /* ---------- story ---------- */
  var storyIdx = 0;
  function renderStory() {
    var tabs = document.getElementById("storyTabs");
    if (!tabs || !SITE.studio) return;
    tabs.innerHTML = "";
    (SITE.studio.pages || []).forEach(function (pg, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "tab" + (i === storyIdx ? " tab--on" : "");
      b.setAttribute("role", "tab");
      b.textContent = t(pg.tab);
      b.addEventListener("click", function () { storyIdx = i; renderStory(); });
      tabs.appendChild(b);
    });
    showStory();
  }
  function showStory() {
    var pg = (SITE.studio.pages || [])[storyIdx] || {};
    var img = document.getElementById("storyImg");
    var head = document.getElementById("storyHead");
    var body = document.getElementById("storyBody");
    if (img && pg.img) { img.src = pg.img; img.alt = t(pg.head); }
    if (head) head.textContent = t(pg.head);
    if (body) body.textContent = t(pg.body);
  }
  function wireStoryNav() {
    var prev = document.getElementById("storyPrev"), next = document.getElementById("storyNext");
    var n = (SITE.studio && SITE.studio.pages || []).length || 1;
    if (prev) prev.addEventListener("click", function () { storyIdx = (storyIdx - 1 + n) % n; renderStory(); });
    if (next) next.addEventListener("click", function () { storyIdx = (storyIdx + 1) % n; renderStory(); });
  }

  /* ---------- prices ---------- */
  function renderPrices() {
    var grid = document.getElementById("priceGrid");
    if (!grid || !SITE.services) return;
    grid.innerHTML = "";
    (SITE.services.items || []).forEach(function (x, i) {
      var d = document.createElement("article");
      d.className = "price" + (i === 0 ? " price--feat" : "");
      d.innerHTML =
        '<p class="price__t"></p><p class="price__d"></p>' +
        '<p class="price__row"><span class="price__v"></span><span class="price__c"></span></p>' +
        '<p class="price__time"></p>';
      d.querySelector(".price__t").textContent = t(x.t);
      d.querySelector(".price__d").textContent = t(x.d);
      d.querySelector(".price__v").textContent = t(x.price);
      d.querySelector(".price__c").textContent = t(x.cur);
      d.querySelector(".price__time").textContent = t(x.time);
      grid.appendChild(d);
    });
  }

  /* ---------- contact ---------- */
  function renderContact() {
    var cards = document.getElementById("contactCards");
    if (cards && SITE.contact) {
      cards.innerHTML = "";
      (SITE.contact.cards || []).forEach(function (c) {
        var a = document.createElement("a");
        a.className = "ccard";
        a.href = c.href;
        a.target = "_blank"; a.rel = "noopener";
        a.innerHTML = '<span class="ccard__l"></span><span class="ccard__v"></span>';
        a.querySelector(".ccard__l").textContent = t(c.label);
        a.querySelector(".ccard__v").textContent = t(c.value);
        cards.appendChild(a);
      });
    }
    var qr = document.getElementById("qrRow");
    if (qr && SITE.contact) {
      qr.innerHTML = "";
      (SITE.contact.qr || []).forEach(function (q) {
        var f = document.createElement("figure");
        f.className = "qrcard";
        f.innerHTML = '<img alt="" loading="lazy"><figcaption></figcaption>';
        f.querySelector("img").src = q.img;
        f.querySelector("figcaption").textContent = t(q.caption);
        qr.appendChild(f);
      });
    }
  }

  /* ---------- the work archive ---------- */
  function renderWork() {
    var rail = document.getElementById("workRail");
    if (!rail || !SITE.work) return;
    rail.innerHTML = "";
    (SITE.work.items || []).forEach(function (p) {
      var card = document.createElement("button");
      card.className = "card";
      card.type = "button";
      card.setAttribute("data-id", p.id);
      card.innerHTML =
        '<span class="card__frame"><span class="card__n">' + p.n + '</span>' +
        '<img loading="lazy" src="' + p.img + '" alt=""></span>' +
        '<span class="card__name"></span><span class="card__meta"></span>';
      card.querySelector(".card__name").textContent = t(p.name);
      card.querySelector(".card__meta").textContent = t(p.meta);
      card.addEventListener("click", function () { openSheet(p.id); });
      rail.appendChild(card);
    });
  }

  function openSheet(id) {
    var p = (SITE.work.items || []).filter(function (x) { return x.id === id; })[0];
    var sheet = document.getElementById("sheet");
    if (!p || !sheet) return;
    sheet.querySelector(".sheet__n").textContent = p.n;
    sheet.querySelector(".sheet__name").textContent = t(p.name);
    sheet.querySelector(".sheet__meta").textContent = t(p.meta);
    sheet.querySelector(".sheet__blurb").textContent = t(p.blurb);
    var tags = sheet.querySelector(".sheet__tags");
    tags.innerHTML = "";
    (t(p.tags) || []).forEach(function (tag) {
      var li = document.createElement("li"); li.textContent = tag; tags.appendChild(li);
    });
    var link = sheet.querySelector(".sheet__link");
    link.href = p.link; link.textContent = t(SITE.work.open);
    sheet.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeSheet() {
    var sheet = document.getElementById("sheet");
    if (!sheet) return;
    sheet.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function wireSheet() {
    var sheet = document.getElementById("sheet");
    if (!sheet) return;
    sheet.addEventListener("click", function (e) {
      if (e.target.hasAttribute("data-close") || e.target.classList.contains("sheet__scrim")) closeSheet();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
  }

  /* drag the row sideways, and let it drift slowly when nobody is touching it */
  function wireRail() {
    var rail = document.getElementById("workRail");
    if (!rail) return;
    var down = false, startX = 0, startLeft = 0, moved = false, idle = 0;
    rail.addEventListener("pointerdown", function (e) {
      down = true; moved = false; startX = e.clientX; startLeft = rail.scrollLeft;
      rail.classList.add("is-drag");
    });
    rail.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      rail.scrollLeft = startLeft - dx;
    });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) {
      rail.addEventListener(ev, function () { down = false; rail.classList.remove("is-drag"); });
    });
    rail.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);

    var dir = 1;
    function drift() {
      if (!down && !document.hidden && window.scrollY > 80) {
        idle++;
        if (idle > 90) {
          rail.scrollLeft += dir * 0.45;
          var max = rail.scrollWidth - rail.clientWidth;
          if (rail.scrollLeft >= max - 1) dir = -1;
          if (rail.scrollLeft <= 0) dir = 1;
        }
      } else { idle = 0; }
      requestAnimationFrame(drift);
    }
    requestAnimationFrame(drift);
  }

  /* language button */
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("langBtn");
    if (btn) btn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

    applyLang(lang);
    wireSheet();
    wireRail();
    wireStoryNav();

    /* nav gets a solid background once you scroll */
    var nav = document.getElementById("nav");
    var onScroll = function () {
      if (!nav) return;
      nav.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    /* fade sections in as they come up */
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
  });
})();
