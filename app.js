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
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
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
