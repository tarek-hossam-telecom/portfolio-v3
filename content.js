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
    { label: { en: "Kit",     ar: "العدة" },        href: "#kit" },
    { label: { en: "Process", ar: "طريقة الشغل" },  href: "#process" },
    { label: { en: "Story",   ar: "الحكاية" },      href: "#studio" },
    { label: { en: "Prices",  ar: "الأسعار" },      href: "#services" }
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
      },
      {
        id: "amessa", n: "07", img: "shot-amessa.png",
        name: { en: "Am Essa", ar: "عم عيسى" },
        meta: { en: "Menu site · charcoal grill", ar: "موقع منيو · مشويات على الفحم" },
        blurb: {
          en: "A charcoal-grill restaurant with two branches. 80 dishes across 12 sections, rebuilt for a phone: weights and portions on the grill platters, prices kept as they are on the printed menu, and an order that arrives in WhatsApp already written.",
          ar: "مطعم مشويات على الفحم بفرعين. ٨٠ صنف في ١٢ قسم، اتعملوا من جديد للموبايل: الأوزان والتقطيع على أطباق المشويات، والأسعار زي المنيو المطبوع، وأوردر بيوصل واتساب مكتوب جاهز."
        },
        tags: { en: ["80 dishes", "12 sections", "2 branches", "Arabic"], ar: ["٨٠ صنف", "١٢ قسم", "فرعين", "عربي"] },
        link: "https://tarek-hossam-telecom.github.io/am-essa/"
      },
      {
        id: "marroosh", n: "08", img: "shot-marroosh.png",
        name: { en: "Marroosh", ar: "مروش" },
        meta: { en: "Café menu · live", ar: "منيو كافيه · لايف" },
        blurb: {
          en: "A café in the first residential district of Borg El Arab. 61 items across 6 sections — coffee, milkshakes, frappé, iced coffee and desserts — on a black and silver menu built to be read one-handed.",
          ar: "كافيه في الحي السكني الأول ببرج العرب. ٦١ صنف في ٦ أقسام — قهوة وميلك شيك وفرابيه وآيس كوفي وحلويات — على منيو أسود وسيلفر بيتقري بإيد واحدة."
        },
        tags: { en: ["61 items", "6 sections", "Café", "Arabic"], ar: ["٦١ صنف", "٦ أقسام", "كافيه", "عربي"] },
        link: "https://tarek-hossam-telecom.github.io/marroosh/"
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
  },

  /* ---------- intro band (right under the hero) ---------- */
  intro: {
    say: {
      en: "I build websites, online shops and menu pages for small businesses in Egypt. Arabic-first, fast on a phone, and an order button that actually works.",
      ar: "ببني مواقع ومتاجر وصفحات منيو للمشاريع الصغيرة في مصر. بالعربي الأول، سريعة على الموبايل، وزرار طلب بيشتغل فعلًا."
    },
    btn1: { en: "Start a project", ar: "ابدأ مشروع" },
    btn2: { en: "See the prices", ar: "شوف الأسعار" },
    tiles: [
      { mark: "MO", name: { en: "Market Online", ar: "ماركت أونلاين" },
        note: { en: "Shop, orders, delivery panels", ar: "متجر وطلبات وبانل توصيل" } },
      { mark: "ZL", name: { en: "Z-Level", ar: "Z-Level" },
        note: { en: "28 tools, 13 labs, AI assistant", ar: "٢٨ أداة و١٣ معمل ومساعد AI" } }
    ]
  },

  /* ---------- by the numbers ---------- */
  numbers: {
    eyebrow: { en: "By the numbers", ar: "بالأرقام" },
    items: [
      { n: "08", cap: { en: "Sites built and live right now", ar: "موقع اتعمل ونزل وشغّال دلوقتي" } },
      { n: "01", cap: { en: "Paying client — Market Online, built and delivered in six hours", ar: "عميل دفع — ماركت أونلاين، اتعمل واتسلّم في ٦ ساعات" } },
      { n: "80", cap: { en: "Dishes on the Am Essa menu — the biggest one I have built", ar: "صنف في منيو عم عيسى — أكبر منيو عملته" } }
    ]
  },

  /* ---------- the kit ---------- */
  kit: {
    eyebrow: { en: "The kit", ar: "العدة" },
    title: { en: "What I build with", ar: "ببني بإيه" },
    titleEm: { en: "every day.", ar: "كل يوم." },
    note: {
      en: "No page builder left in the handover. Each logo is the real tool, in its own colour.",
      ar: "مفيش بانل بيلدر بيفضل في التسليم. كل لوجو هو الأداة الحقيقية، بلونها."
    },
    items: [
      { name: "ChatGPT",      logo: "openai" },
      { name: "Claude",       logo: "claude" },
      { name: "Gemini",       logo: "googlegemini" },
      { name: "GitHub",       logo: "github" },
      { name: "Vercel",       logo: "vercel" },
      { name: "Netlify",      logo: "netlify" },
      { name: "Supabase",     logo: "supabase" },
      { name: "Google Sheets",logo: "googlesheets" },
      { name: "WhatsApp",     logo: "whatsapp" },
      { name: "Google Maps",  logo: "googlemaps" }
    ]
  },

  /* ---------- process ---------- */
  process: {
    eyebrow: { en: "Process", ar: "طريقة الشغل" },
    title: { en: "Four steps,", ar: "أربع خطوات،" },
    titleEm: { en: "no guessing.", ar: "من غير تخمين." },
    shot: "shot-market.png",
    shotAlt: { en: "Market Online storefront", ar: "واجهة متجر ماركت أونلاين" },
    shotCap: { en: "Market Online — the first paying build", ar: "ماركت أونلاين — أول شغل مدفوع" },
    steps: [
      { n: "01", t: { en: "You tell me the business", ar: "تحكيلي عن الشغل" },
        d: { en: "One WhatsApp message: what you sell, who buys it, and what you want people to do on the page.", ar: "رسالة واتساب واحدة: بتبيع إيه، مين بيشتري، وعايز الناس تعمل إيه على الصفحة." } },
      { n: "02", t: { en: "I send a free sample", ar: "أبعتلك نموذج مجاني" },
        d: { en: "A real first page for your business, before any payment.", ar: "أول صفحة حقيقية لشغلك، قبل أي دفع." } },
      { n: "03", t: { en: "Half, and I start", ar: "النص، وأبدأ" },
        d: { en: "If you like it: half up front, with the price and the date written down.", ar: "لو عجبك: نص مقدم، والسعر والميعاد مكتوبين." } },
      { n: "04", t: { en: "You get it, on time", ar: "تستلمه في الميعاد" },
        d: { en: "Two review rounds, then it goes live on your domain, with support after.", ar: "مراجعتين، وبعدها ينزل على دومينك، ومعاه دعم بعد كده." } }
    ]
  },

  /* ---------- story ---------- */
  studio: {
    eyebrow: { en: "Story", ar: "الحكاية" },
    title: { en: "Networks first,", ar: "شبكات الأول،" },
    titleEm: { en: "then the screen.", ar: "وبعدين الشاشة." },
    next: { en: "Next", ar: "التالي" },
    prev: { en: "Back", ar: "رجوع" },
    pages: [
      { tab: { en: "Start", ar: "البداية" },
        head: { en: "Cables before pixels", ar: "كابلات قبل بيكسلات" },
        body: { en: "I started in networks and cabling before I moved to the screen, and that order still shows. I care about what happens behind the page as much as the page itself.", ar: "بدأت من الشبكات والكابلات قبل ما أدخل على الشاشة، والترتيب ده لسه باين. بيهمني اللي بيحصل ورا الصفحة زي الصفحة نفسها." },
        img: "shot-zlevel.png" },
      { tab: { en: "Craft", ar: "الشغل" },
        head: { en: "Designed on a phone", ar: "متصمم على موبايل" },
        body: { en: "Shops, restaurants, delivery services, clinics. Most of them Arabic-first, and most visits come from a phone — so the phone is the screen I design on, not the laptop.", ar: "محلات ومطاعم وخدمات توصيل وعيادات. أغلبها بالعربي، وأغلب الزيارات من موبايل — فالموبايل هو الشاشة اللي ببصمم عليها، مش اللابتوب." },
        img: "shot-reghef.png" },
      { tab: { en: "Handover", ar: "التسليم" },
        head: { en: "You talk to me, not a studio", ar: "بتكلمني أنا، مش استوديو" },
        body: { en: "One person from the first line of code to the handover: domain, hosting, Google Maps, and the WhatsApp button. Nothing gets lost in between, and support stays after it goes live.", ar: "شخص واحد من أول سطر كود لحد التسليم: الدومين والاستضافة وخرائط جوجل وزرار واتساب. مفيش حاجة بتضيع في النص، والدعم بيفضل بعد ما ينزل." },
        img: "shot-fatak.png" }
    ]
  },

  /* ---------- prices ---------- */
  services: {
    eyebrow: { en: "Prices", ar: "الأسعار" },
    title: { en: "Clear work.", ar: "شغل واضح." },
    titleEm: { en: "Clear prices.", ar: "وأسعار واضحة." },
    note: { en: "The final price is fixed after a short WhatsApp call and written down before I start. Domain and hosting are separate, about 2,500 EGP a year.", ar: "السعر النهائي بيتحدد بعد مكالمة واتساب قصيرة وبيتكتب قبل ما أبدأ. الدومين والاستضافة لوحدهم، حوالي ٢,٥٠٠ ج في السنة." },
    items: [
      { t: { en: "One-page website", ar: "موقع صفحة واحدة" },
        d: { en: "A phone-first Arabic page: your business, services, photos, prices, hours, map, WhatsApp and call buttons.", ar: "صفحة عربية للموبايل: شغلك وخدماتك وصورك وأسعارك ومواعيدك وخريطة وزرار واتساب واتصال." },
        price: { en: "5,500", ar: "٥٬٥٠٠" }, cur: { en: "EGP", ar: "ج" }, time: { en: "4–5 days", ar: "٤–٥ أيام" } },
      { t: { en: "Business website", ar: "موقع شركة أو نشاط" },
        d: { en: "Several pages — home, services, prices, about, contact — with domain and Google Maps set up.", ar: "أكثر من صفحة: رئيسية وخدمات وأسعار وعننا وتواصل، مع الدومين وخرائط جوجل." },
        price: { en: "12,000", ar: "١٢٬٠٠٠" }, cur: { en: "EGP", ar: "ج" }, time: { en: "7–10 days", ar: "٧–١٠ أيام" } },
      { t: { en: "Online shop", ar: "متجر أونلاين" },
        d: { en: "Products, cart, orders, cash on delivery, order tracking and an admin panel.", ar: "منتجات وسلة وأوردرات ودفع عند الاستلام وتتبع الطلب ولوحة إدارة." },
        price: { en: "20,000", ar: "٢٠٬٠٠٠" }, cur: { en: "EGP", ar: "ج" }, time: { en: "2–3 weeks", ar: "٢–٣ أسابيع" } },
      { t: { en: "Monthly care", ar: "متابعة شهرية" },
        d: { en: "Two edits every month plus WhatsApp support. Cancel anytime.", ar: "تعديلين كل شهر ودعم على واتساب، وتوقف في أي وقت." },
        price: { en: "1,500", ar: "١٬٥٠٠" }, cur: { en: "EGP / mo", ar: "ج / شهر" }, time: { en: "Optional", ar: "اختياري" } }
    ],
    excl: { en: "Not included: payment gateways, mobile apps, copywriting, product photography, ad management.", ar: "مش داخل: بوابات الدفع، تطبيق موبايل، كتابة المحتوى، تصوير المنتجات، إدارة الإعلانات." }
  },

  /* ---------- contact ---------- */
  contact: {
    eyebrow: { en: "Contact", ar: "تواصل" },
    title: { en: "Tell me what", ar: "قولي" },
    titleEm: { en: "you sell.", ar: "بتبيع إيه." },
    sub: { en: "I'll build you a real page for it and send it over before you pay anything. If you don't like it, you keep nothing and owe nothing.", ar: "هعملك صفحة حقيقية ليه وأبعتهالك قبل ما تدفع أي حاجة. لو معجبكش، مفيش حاجة عليك ومفيش حاجة تدفعها." },
    btn1: { en: "WhatsApp me", ar: "كلّمني على واتساب" },
    btn2: { en: "Send an email", ar: "ابعت إيميل" },
    cards: [
      { label: "WhatsApp", value: "01555380638", href: "https://wa.me/201555380638" },
      { label: { en: "Email", ar: "إيميل" }, value: "tarekhossamb@gmail.com", href: "mailto:tarekhossamb@gmail.com" },
      { label: "LinkedIn", value: "tarek-hossam-telecom", href: "https://www.linkedin.com/in/tarek-hossam-telecom" }
    ],
    qrTitle: { en: "Pay by QR", ar: "دفع بالكود" },
    qr: [
      { img: "instapay-qr.png", caption: { en: "InstaPay", ar: "إنستاباي" } },
      { img: "vodafone-qr.png", caption: { en: "Vodafone Cash", ar: "فودافون كاش" } }
    ]
  },

  /* ---------- footer ---------- */
  footer: {
    tag: { en: "Websites for small businesses", ar: "مواقع للمشاريع الصغيرة" },
    place: { en: "Alexandria, Egypt — working everywhere", ar: "الإسكندرية، مصر — وبشتغل مع أي مكان" },
    sig: { en: "Designed & developed by", ar: "تصميم وتطوير" },
    name: { en: "Tarek Hossam", ar: "طارق حسام" },
    rights: { en: "© 2026", ar: "© ٢٠٢٦" }
  },

};
