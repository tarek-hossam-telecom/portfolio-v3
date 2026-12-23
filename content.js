/* ============================================================
   TAREK HOSSAM — PORTFOLIO v3 — CONTENT FILE
   ------------------------------------------------------------
   This is the only file you edit to change words, prices,
   links and projects. Nothing here is built into the HTML,
   so editing this file changes the site.

   Every text has two versions:  en (English) and ar (Arabic).
   Change both. If you leave one out, the other is used.

   To add a project later: copy one object inside work.items
   and edit its fields. Nothing else needs to change.
   ============================================================ */

window.SITE = {

  /* ---------- who you are (header) ---------- */
  brand: {
    name: { en: "Tarek Hossam", ar: "طارق حسام" }
  },

  /* ---------- the links in the top bar ---------- */
  nav: [
    { label: { en: "Work",    ar: "الشغل" },        href: "#work" },
    { label: { en: "Studio",  ar: "عنّي" },         href: "#studio" },
    { label: { en: "Prices",  ar: "الأسعار" },      href: "#services" },
    { label: { en: "Process", ar: "طريقة الشغل" },  href: "#process" }
  ],

  navCta: { en: "Say hi", ar: "كلّمني" },

  /* the button that flips the language (it shows the OTHER language) */
  langLabel: { en: "ع", ar: "EN" },

  /* ---------- first screen ---------- */
  hero: {
    eyebrow: { en: "Websites & shops — Alexandria, Egypt", ar: "مواقع ومتاجر — الإسكندرية، مصر" },
    first:   { en: "Tarek", ar: "طارق" },
    last:    { en: "Hossam", ar: "حسام" },
    place:   { en: "Alexandria, Egypt", ar: "الإسكندرية، مصر" },
    status:  { en: "Open for projects", ar: "متاح لمشاريع" },
    scroll:  { en: "Scroll", ar: "انزل" }
  },

  /* ---------- the work archive ----------
     One object per project. Copy one and edit it to add a project.
     img = file name of the screenshot, link = where the button goes. */
  work: {
    eyebrow: { en: "01 — Selected work", ar: "٠١ — شغل مختار" },
    title:   { en: "Built, shipped,", ar: "اتعمل، ونزل،" },
    titleEm: { en: "live.", ar: "وشغّال." },
    hint:    { en: "Drag the row sideways", ar: "اسحب الصف بالعرض" },
    open:    { en: "Open the live site", ar: "افتح الموقع" },
    close:   { en: "Close", ar: "اقفل" },
    items: [
      {
        id: "market", n: "01", img: "shot-market.png",
        name: { en: "Market Online", ar: "ماركت أونلاين" },
        meta: { en: "Delivery marketplace · client work", ar: "ماركت توصيل · شغل عميل" },
        blurb: {
          en: "A local delivery business that ran on a Facebook page and WhatsApp. I built the shop, the ordering system, the market panels and the admin, and delivered it in six hours.",
          ar: "شغل توصيل محلي كان ماشي على صفحة فيسبوك وواتساب. عملت المتجر ونظام الطلبات وبانل الماركتات والإدارة، وسلّمته في ٦ ساعات."
        },
        tags: {
          en: ["Cart & orders", "Market panels", "Cash on delivery", "Arabic"],
          ar: ["سلة وأوردرات", "بانل للماركتات", "دفع عند الاستلام", "عربي"]
        },
        link: "https://amazo-p5ip.onrender.com"
      },
      {
        id: "zlevel", n: "02", img: "shot-zlevel.png",
        name: { en: "Z-Level", ar: "Z-Level" },
        meta: { en: "Product · engineering learning platform", ar: "منتج · منصة تعلّم هندسة" },
        blurb: {
          en: "A learning platform for telecom and networking: 28 interactive tools, 13 working virtual labs, an AI study assistant and a points system. Entered in the Genovate hackathon and reached the preliminary presentation stage.",
          ar: "منصة تعلّم للاتصالات والشبكات: ٢٨ أداة تفاعلية، و١٣ معمل افتراضي شغّال، ومساعد مذاكرة بالذكاء الاصطناعي، ونظام نقاط. دخلت هاكاثون Genovate ووصلت لمرحلة العرض التمهيدي."
        },
        tags: {
          en: ["28 tools", "13 labs", "AI assistant", "AR + EN"],
          ar: ["٢٨ أداة", "١٣ معمل", "مساعد AI", "عربي وإنجليزي"]
        },
        link: "https://tarek-hossam-telecom.github.io/"
      },
      {
        id: "fatak", n: "03", img: "shot-fatak.png",
        name: { en: "Fatak", ar: "فتّاك" },
        meta: { en: "Menu site · sample", ar: "موقع منيو · نموذج" },
        blurb: {
          en: "A burger place on the Corniche. Every item with its price, categories that scroll fast, and an order that lands in WhatsApp already written.",
          ar: "مطعم برجر على الكورنيش. كل صنف بسعره، وأقسام بتتقلب بسرعة، وأوردر بيوصل واتساب مكتوب جاهز."
        },
        tags: { en: ["Menu", "WhatsApp order", "Installable"], ar: ["منيو", "طلب واتساب", "يتثبت على الشاشة"] },
        link: "https://tarek-hossam-telecom.github.io/fatak/"
      },
      {
        id: "reghef", n: "04", img: "shot-reghef.png",
        name: { en: "Fe Reghef", ar: "في رغيف" },
        meta: { en: "Menu site · sample", ar: "موقع منيو · نموذج" },
        blurb: {
          en: "68 items in 9 sections, taken off a printed menu and put on a phone screen with the prices intact.",
          ar: "٦٨ صنف في ٩ أقسام، اتاخدوا من منيو مطبوع واتحطوا على شاشة موبايل بأسعارهم."
        },
        tags: { en: ["68 items", "9 sections", "Arabic"], ar: ["٦٨ صنف", "٩ أقسام", "عربي"] },
        link: "https://tarek-hossam-telecom.github.io/fe-reghef/"
      },
      {
        id: "donuts", n: "05", img: "shot-donuts.png",
        name: { en: "OH! Donuts", ar: "أوه دونتس" },
        meta: { en: "Menu site · sample", ar: "موقع منيو · نموذج" },
        blurb: {
          en: "Two branches, a full doughnut and croissant menu, and a page that installs to the home screen like an app.",
          ar: "فرعين، ومنيو دوناتس وكرواسون كامل، وصفحة بتتثبت على الشاشة زي أي أبليكيشن."
        },
        tags: { en: ["2 branches", "Installable", "24h"], ar: ["فرعين", "يتثبت", "٢٤ ساعة"] },
        link: "https://tarek-hossam-telecom.github.io/oh-donuts/"
      },
      {
        id: "burger", n: "06", img: "shot-burger.png",
        name: { en: "Za Burger", ar: "ذا برجر" },
        meta: { en: "Menu site · sample", ar: "موقع منيو · نموذج" },
        blurb: {
          en: "59 items and four boxes, rebuilt from Facebook photos into a menu people can actually read and order from.",
          ar: "٥٩ صنف وأربع بوكسات، اتعملوا من صور فيسبوك لمنيو الناس تقدر تقراه وتطلب منه."
        },
        tags: { en: ["59 items", "4 boxes", "WhatsApp order"], ar: ["٥٩ صنف", "٤ بوكسات", "طلب واتساب"] },
        link: "https://tarek-hossam-telecom.github.io/za-burger/"
      }
    ]
  },

  /* ---------- your contact links (used all over the page) ---------- */
  links: {
    whatsapp: "https://wa.me/201555380638",
    email: "mailto:tarekhossamb@gmail.com",
    linkedin: "https://www.linkedin.com/in/tarek-hossam-telecom",
    zlevel: "https://tarek-hossam-telecom.github.io/",
    market: "https://amazo-p5ip.onrender.com"
  }

};
