import type { SiteConfig } from "../types/site";

const siteUrl = "https://fulopmanufaktura.hu";
const contactEmail = "zoltan.fulop21@gmail.com";
const contactPhone = "+36 20 477 3152";
const addressLines = [
  "Kökényesi utca 17.",
  "9225 Dunakiliti",
  "Győr-Moson-Sopron vármegye",
  "Magyarország",
];

export const siteConfig = {
  lang: "hu",
  seo: {
    title: "Egyedi háromkerekűek | Fülöp Manufaktúra",
    description:
      "Egyedi fejlesztésű és saját műhelyben készülő háromkerekűek kommunális, szállítási és egyéni felhasználásra. Fülöp Manufaktúra, Dunakiliti.",
    siteUrl,
    canonical: siteUrl,
    image: "/images/fulop/hero-cargo.jpg",
    imageAlt: "Fülöp Manufaktúra cargo háromkerekű kommunális feladatokra",
    type: "website",
    twitterCard: "summary_large_image",
  },
  brand: {
    name: "Fülöp Manufaktúra",
    role: "Egyedi háromkerekűek",
    initials: "FM",
    description:
      "Saját fejlesztésű és saját műhelyben készülő háromkerekű megoldások kommunális, ipari, szállítási és egyéni felhasználásra.",
  },
  theme: {
    colorScheme: "light",
    variables: {
      "--color-ink": "#171b1f",
      "--color-muted": "#65717a",
      "--color-bg": "#f4f6f5",
      "--color-surface": "#ffffff",
      "--color-surface-strong": "#e9eeee",
      "--color-line": "#d3dcdd",
      "--color-accent": "#c65a2e",
      "--color-accent-strong": "#9f3f22",
      "--color-sage": "#66766d",
      "--color-blue": "#2f6070",
      "--color-white": "#ffffff",
      "--color-text-soft": "#4b5961",
      "--color-document-text": "#425058",
      "--color-field-line": "#c6d0d1",
      "--color-button-primary-bg": "#b54c24",
      "--color-button-primary-hover": "#8f371a",
      "--color-button-primary-text": "#ffffff",
      "--color-header-border": "rgba(211, 220, 221, 0.86)",
      "--color-header-bg": "rgba(244, 246, 245, 0.9)",
      "--color-brand-mark-bg": "#e4ebea",
      "--color-nav-hover-bg": "rgba(47, 96, 112, 0.12)",
      "--color-selection": "rgba(198, 90, 46, 0.22)",
      "--color-focus-ring": "rgba(198, 90, 46, 0.52)",
      "--color-button-secondary-border": "rgba(23, 27, 31, 0.2)",
      "--color-button-secondary-border-hover": "rgba(23, 27, 31, 0.4)",
      "--color-button-secondary-bg": "rgba(255, 255, 255, 0.78)",
      "--color-hero-bg": "#ecefed",
      "--color-hero-stat-line": "rgba(198, 90, 46, 0.48)",
      "--color-contact-link-line": "rgba(198, 90, 46, 0.42)",
      "--color-contact-field-focus": "rgba(198, 90, 46, 0.78)",
      "--shadow-contact-field-focus": "0 0 0 4px rgba(198, 90, 46, 0.13)",
      "--color-dark-section-eyebrow": "#f0a078",
      "--color-dark-section-text": "rgba(255, 255, 255, 0.76)",
      "--color-dark-section-text-strong": "rgba(255, 255, 255, 0.82)",
      "--color-dark-section-text-muted": "rgba(255, 255, 255, 0.68)",
      "--color-dark-section-line": "rgba(255, 255, 255, 0.13)",
      "--color-dark-section-line-strong": "rgba(255, 255, 255, 0.18)",
      "--color-dark-section-surface": "rgba(255, 255, 255, 0.06)",
      "--color-dark-section-surface-strong": "rgba(23, 27, 31, 0.62)",
      "--color-legal-accent-bg": "rgba(47, 96, 112, 0.12)",
      "--color-cta-accent-bg": "rgba(47, 96, 112, 0.14)",
      "--shadow-soft": "0 18px 44px rgba(17, 24, 28, 0.1)",
      "--container": "1180px",
      "--radius": "7px",
    },
  },
  assets: {
    faviconSvg: "/favicon.svg",
    faviconIco: "/favicon.ico",
    preloadImages: ["/images/fulop/hero-cargo.jpg"],
  },
  header: {
    cta: {
      label: "Ajánlatkérés",
      href: "#contact",
      ariaLabel: "Ajánlatkérés indítása",
    },
  },
  navigation: [
    { label: "Háromkerekűek", href: "#products" },
    { label: "Előnyök", href: "#benefits" },
    { label: "Rólunk", href: "#about" },
    { label: "Galéria", href: "#gallery" },
    { label: "Kapcsolat", href: "#contact" },
  ],
  landing: {
    sections: [
      { id: "hero", enabled: true },
      { id: "benefits", enabled: true },
      { id: "products", enabled: true },
      { id: "about", enabled: true },
      { id: "process", enabled: true },
      { id: "gallery", enabled: true },
      { id: "trust", enabled: true },
      { id: "faq", enabled: true },
      { id: "cta", enabled: true },
      { id: "contact", enabled: true },
    ],
  },
  hero: {
    eyebrow: "Fülöp Manufaktúra",
    title: "Egyedi háromkerekűek, valódi igényekre tervezve.",
    lead: "A Fülöp Manufaktúra saját fejlesztésű és saját műhelyben készülő háromkerekű megoldásokat kínál kommunális, ipari, szállítási és egyéni felhasználásra.",
    image: {
      src: "/images/fulop/hero-cargo.jpg",
      alt: "Piros cargo háromkerekű a Fülöp Manufaktúrától",
      width: 1024,
      height: 768,
    },
    primaryAction: { label: "Háromkerekűek megtekintése", href: "#products" },
    secondaryAction: { label: "Kapcsolatfelvétel", href: "#contact" },
    stats: [
      { value: "Saját fejlesztés", label: "a konstrukció az igényekhez igazítható" },
      { value: "Saját műhely", label: "közvetlen gyártási háttérrel" },
      { value: "Egyedi kialakítás", label: "kommunális, ipari és egyéni feladatokra" },
    ],
  },
  benefitsIntro: {
    eyebrow: "Miért Fülöp Manufaktúra?",
    title: "Műszaki háttér egyedi feladatokra.",
    lead: "A háromkerekűek nem webshopos késztermékként jelennek meg, hanem felhasználási célhoz igazítható műszaki megoldásként.",
  },
  benefits: [
    {
      icon: "drafting",
      title: "Egyedi kialakítás",
      text: "A konstrukció és felszereltség a felhasználási igényekhez igazítható.",
    },
    {
      icon: "factory",
      title: "Saját fejlesztés és gyártás",
      text: "A tervezés és a gyártás közvetlen kontroll alatt történik.",
    },
    {
      icon: "cnc",
      title: "Modern gyártási technológia",
      text: "A gyártás során modern megoldások, többek között számítógépes tervezés, CNC-technológia és porfestés alkalmazható.",
    },
    {
      icon: "route",
      title: "Sokoldalú felhasználás",
      text: "A kialakítás kommunális, ipari, szállítási és egyéni felhasználási területeket is lefedhet.",
    },
  ],
  products: {
    intro: {
      eyebrow: "Háromkerekűek és megoldások",
      title: "Háromkerekűek különböző feladatokra",
      lead: "A Fülöp Manufaktúra különböző felhasználási célokra fejleszt háromkerekű megoldásokat, a kommunális és fenntartási feladatoktól a cargo jellegű szállításig.",
    },
    items: [
      {
        title: "FM 20 26 Kommunális",
        text: "Kommunális és fenntartási feladatokra kialakított háromkerekű, amely 240 literes hulladékgyűjtő és takarítóeszközök szállítására alkalmas.",
        image: {
          src: "/images/fulop/fm-2026-kommunalis.jpg",
          alt: "FM 20 26 Kommunális háromkerekű hulladékgyűjtővel és takarítóeszközökkel",
          width: 960,
          height: 720,
        },
        usageExamples: [
          "települések",
          "közterek",
          "parkok",
          "sétálóutcák",
          "ipari létesítmények",
          "udvar- és területfenntartás",
        ],
        action: {
          label: "Részletek",
          href: "https://fulopmanufaktura.hu/index.php/hu/haromkerekuek/fm-20206-kommunalis-haromkereku",
          target: "_blank",
          rel: "noreferrer",
        },
      },
      {
        title: "FM 26020 Cargo",
        text: "Különböző szállítási és fenntartási feladatokra kialakított cargo háromkerekű.",
        image: {
          src: "/images/fulop/fm-26020-cargo.jpg",
          alt: "FM 26020 Cargo piros háromkerekű rakfelülettel",
          width: 960,
          height: 720,
        },
        bullets: [
          "rakfelület",
          "3 sebességes agyváltó",
          "tolatási lehetőség",
          "rögzítőfék",
          "könnyített profillemez oldalfal",
        ],
        action: {
          label: "Részletek",
          href: "https://fulopmanufaktura.hu/index.php/hu/haromkerekuek/fm-26020-cargo",
          target: "_blank",
          rel: "noreferrer",
        },
      },
      {
        title: "FM City 20",
        text: "Kompaktabb, ergonomikus kialakítású háromkerekű egyéni és városi felhasználási igényekhez.",
        image: {
          src: "/images/fulop/fm-city-20.jpg",
          alt: "FM City 20 kompakt fehér háromkerekű kosárral",
          width: 800,
          height: 600,
        },
        bullets: [
          "ergonomikus váz",
          "3 sebességes agyváltó",
          "tolatási lehetőség",
          "rögzítőfék",
          "csomagtartó kosár",
        ],
        action: {
          label: "Részletek",
          href: "https://fulopmanufaktura.hu/index.php/hu/haromkerekuek/fm-city-20",
          target: "_blank",
          rel: "noreferrer",
        },
      },
    ],
    metalwork: {
      title: "Egyedi fémipari megoldások",
      text: "A háromkerekűek mellett a vállalkozás egyedi fémipari konstrukciókkal is foglalkozik.",
      itemTitle: "FM kommunális kézikocsi",
      itemText: "Szállítási és fenntartási feladatokra kialakított konstrukció.",
      image: {
        src: "/images/fulop/fm-kommunalis-kezikocsi.jpg",
        alt: "FM kommunális kézikocsi szállítási és fenntartási feladatokra",
        width: 960,
        height: 720,
      },
      action: {
        label: "Részletek",
        href: "https://fulopmanufaktura.hu/index.php/hu/femmunkak",
        target: "_blank",
        rel: "noreferrer",
      },
    },
  },
  about: {
    eyebrow: "Rólunk",
    title: "Saját fejlesztés. Saját műhely. Egyedi megoldások.",
    lead: "A Fülöp Manufaktúra háromkerekű közlekedési és munkavégzést segítő eszközök fejlesztésével és gyártásával foglalkozik.",
    body: [
      "A cél olyan megoldások létrehozása, amelyek különböző felhasználási igényekhez alkalmazkodnak az egyéni használattól egészen az ipari és kommunális feladatokig.",
      "A saját műhelyben történő gyártás lehetőséget ad arra, hogy az egyedi igényeket már a tervezés és kialakítás során figyelembe lehessen venni.",
    ],
    highlights: [
      "innovatív szemlélet",
      "folyamatos fejlesztés",
      "számítógépes tervezés",
      "CNC-technológia",
      "porfestés",
      "saját műhely",
      "egyedi igények",
    ],
    image: {
      src: "/images/fulop/gallery-kommunalis-flotta.jpg",
      alt: "Fülöp Manufaktúra kommunális háromkerekűek munkakörnyezetben",
      width: 960,
      height: 720,
    },
  },
  process: {
    intro: {
      eyebrow: "Folyamat",
      title: "Hogyan készül az egyedi megoldás?",
      lead: "Az egyeztetés a felhasználási céllal indul, majd a konstrukció és felszereltség közösen pontosodik.",
    },
    steps: [
      {
        title: "Kapcsolatfelvétel",
        text: "A megrendelő ismerteti, milyen célra szeretné használni a háromkerekűt vagy egyedi konstrukciót.",
      },
      {
        title: "Igények egyeztetése",
        text: "Felhasználási mód, kialakítás és szükséges funkciók egyeztetése.",
      },
      {
        title: "Műszaki megoldás",
        text: "A megfelelő konstrukció és felszereltség meghatározása.",
      },
      {
        title: "Ajánlat és gyártás",
        text: "Az egyeztetett megoldás alapján ajánlat és gyártás.",
      },
      {
        title: "Átadás",
        text: "Az elkészült termék átadása a megrendelő számára.",
      },
    ],
  },
  gallery: {
    intro: {
      eyebrow: "Munkáink",
      title: "Háromkerekűek és egyedi megoldások a Fülöp Manufaktúra műhelyéből.",
      lead: "Válogatás a kommunális, cargo, city és egyedi kialakítású megoldásokból.",
    },
    items: [
      {
        title: "Kommunális flotta",
        category: "Kommunális",
        image: {
          src: "/images/fulop/gallery-kommunalis-sor.jpg",
          alt: "Több kommunális háromkerekű hulladékgyűjtőkkel",
          width: 960,
          height: 720,
        },
      },
      {
        title: "FM 20 26 Kommunális",
        category: "Kommunális",
        image: {
          src: "/images/fulop/gallery-kommunalis-flotta.jpg",
          alt: "Kommunális háromkerekűek sorban közterületi feladatra",
          width: 960,
          height: 720,
        },
      },
      {
        title: "FM 26020 Cargo",
        category: "Cargo",
        image: {
          src: "/images/fulop/fm-26020-cargo.jpg",
          alt: "FM 26020 Cargo szállítási feladatokra",
          width: 960,
          height: 720,
        },
      },
      {
        title: "FM City 20",
        category: "City",
        image: {
          src: "/images/fulop/fm-city-20.jpg",
          alt: "FM City 20 ergonomikus háromkerekű",
          width: 800,
          height: 600,
        },
      },
      {
        title: "Egyedi háromkerekű",
        category: "Egyedi háromkerekűek",
        image: {
          src: "/images/fulop/gallery-egyedi-piros.jpg",
          alt: "Piros egyedi háromkerekű kosárral",
          width: 960,
          height: 720,
        },
      },
      {
        title: "Kommunális kézikocsi",
        category: "Műhely / gyártás",
        image: {
          src: "/images/fulop/fm-kommunalis-kezikocsi.jpg",
          alt: "FM kommunális kézikocsi fémipari konstrukció",
          width: 960,
          height: 720,
        },
      },
    ],
  },
  trust: {
    intro: {
      eyebrow: "Bizalmi elemek",
      title: "Tényekre épített szakmai háttér.",
      lead: "A bizalmi elemeknél nem használunk kitalált statisztikákat vagy ügyfélvéleményeket.",
    },
    items: [
      {
        value: "Saját műhely",
        label: "A gyártás közvetlenül a Fülöp Manufaktúránál történik.",
      },
      {
        value: "Egyedi igények",
        label: "A kialakítás a felhasználási célhoz igazítható.",
      },
      {
        value: "Modern gyártás",
        label: "Számítógépes tervezés és korszerű gyártási technológiák.",
      },
      {
        value: "Folyamatos fejlesztés",
        label: "A termékek kialakításánál hangsúlyos a fejlesztés és a speciális műszaki megoldások keresése.",
      },
    ],
  },
  faq: {
    intro: {
      eyebrow: "FAQ",
      title: "Gyakori kérdések",
      lead: "Rövid válaszok az ajánlatkérés és az egyedi kialakítás legfontosabb kérdéseire.",
    },
    items: [
      {
        question: "Készülhet háromkerekű egyedi igények alapján?",
        answer:
          "Igen. A saját tervezés és gyártás lehetőséget biztosít arra, hogy a kialakításnál az adott felhasználási igényeket is figyelembe lehessen venni.",
      },
      {
        question: "Milyen célokra készülnek háromkerekűek?",
        answer:
          "A kínálatban kommunális, szállítási és egyéni felhasználásra kialakított megoldások is szerepelnek.",
      },
      {
        question: "Hol készülnek a termékek?",
        answer: "A gyártás saját műhelyben történik.",
      },
      {
        question: "Hogyan kérhetek ajánlatot?",
        answer: "Telefonon vagy elektronikus kapcsolatfelvétellel lehet egyeztetést kezdeményezni.",
      },
      {
        question: "Mennyi egy háromkerekű ára?",
        answer:
          "Az ár a modelltől, kialakítástól és az egyedi igényektől függhet. Konkrét ajánlatért kapcsolatfelvétel szükséges.",
      },
      {
        question: "Mennyi idő alatt készül el?",
        answer:
          "A gyártási idő a választott konstrukciótól és az aktuális igényektől függ. A várható határidő egyeztetéskor határozható meg.",
      },
    ],
  },
  cta: {
    eyebrow: "Ajánlatkérés",
    title: "Egyeztessünk a megfelelő háromkerekű vagy fémipari megoldásról.",
    text: "Írja le röviden a felhasználási célt, a szükséges kialakítást és a környezetet, ahol a megoldás dolgozni fog.",
    primaryAction: { label: "Kapcsolatfelvétel", href: "#contact" },
    secondaryAction: { label: "Termékek megtekintése", href: "#products" },
  },
  contact: {
    eyebrow: "Kapcsolat",
    title: "Egyedi háromkerekűre vagy műszaki megoldásra van szüksége?",
    lead: "Vegye fel velünk a kapcsolatot, és egyeztessük az igényeket.",
    company: "Fülöp Manufaktúra",
    address: addressLines,
    email: contactEmail,
    phone: contactPhone,
    city: "Dunakiliti",
    emailActionLabel: "E-mail küldése",
  },
  legal: {
    title: "Impresszum",
    description: "A Fülöp Manufaktúra weboldal szolgáltatói és kapcsolatfelvételi adatai.",
    lead: "Ezen az oldalon a Fülöp Manufaktúra weboldal üzemeltetésével és a szolgáltatóval kapcsolatos alapadatok találhatók.",
    operatorName: "Fülöp Manufaktúra",
    brandName: "Fülöp Manufaktúra",
    address: addressLines.join(", "),
    email: contactEmail,
    phone: contactPhone,
    taxNumber: "Kiegészítendő: adószám, ha releváns",
    registrationAuthority: "Kiegészítendő: nyilvántartó hatóság, ha releváns",
    registrationNumber: "Kiegészítendő: nyilvántartási szám, ha releváns",
    hostingProvider: "Kiegészítendő: tárhelyszolgáltató neve",
    hostingProviderAddress: "Kiegészítendő: tárhelyszolgáltató címe",
    hostingProviderEmail: "Kiegészítendő: tárhelyszolgáltató kapcsolattartási e-mail címe",
    activity:
      "Háromkerekű közlekedési és munkavégzést segítő eszközök fejlesztése, gyártása, valamint egyedi fémipari konstrukciók készítése.",
    updatedAt: "2026. augusztus 27.",
  },
  footer: {
    description:
      "Saját fejlesztésű, saját műhelyben készülő háromkerekű megoldások kommunális, ipari, szállítási és egyéni felhasználásra.",
    phone: contactPhone,
    email: contactEmail,
    facebook: {
      label: "Facebook",
      href: "https://www.facebook.com/fulopmanufaktura/",
      target: "_blank",
      rel: "noreferrer",
    },
    copyright: "Minden jog fenntartva.",
    links: [
      { label: "Háromkerekűek", href: "#products" },
      { label: "Előnyök", href: "#benefits" },
      { label: "Rólunk", href: "#about" },
      { label: "Galéria", href: "#gallery" },
      { label: "Kapcsolat", href: "#contact" },
      { label: "Impresszum", href: "/impresszum/" },
      { label: "Adatkezelés", href: "/adatkezeles/" },
    ],
  },
  schema: {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Fülöp Manufaktúra",
    url: siteUrl,
    image: `${siteUrl}/images/fulop/hero-cargo.jpg`,
    telephone: contactPhone,
    email: contactEmail,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Kökényesi utca 17.",
      postalCode: "9225",
      addressLocality: "Dunakiliti",
      addressRegion: "Győr-Moson-Sopron vármegye",
      addressCountry: "HU",
    },
    sameAs: ["https://www.facebook.com/fulopmanufaktura/"],
  },
} satisfies SiteConfig;
