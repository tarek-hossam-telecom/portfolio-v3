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
    document.dispatchEvent(new CustomEvent("langchange", { detail: { lang: lang } }));
  }

  /* language button */
  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("langBtn");
    if (btn) btn.addEventListener("click", function () { applyLang(lang === "ar" ? "en" : "ar"); });

    applyLang(lang);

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
