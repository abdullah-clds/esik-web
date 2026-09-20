/**
 * EŞİK LAB reconciliation registry (REV-005, docs/DECISIONS.md ADR-017).
 *
 * Every 3D/interactive project discovered locally (via
 * ~/Desktop/3D-Themes/Tum-siteler/launcher.js) is listed here — none are hidden.
 * None are "integrated" as EŞİK's own hosted work: every one of the 17 is either an
 * explicit clone/remake of a named real site, or a downloaded tutorial/template repo
 * with confirmed third-party authorship (a GitHub user/org, a real studio) and zero
 * evidence of modification (no .git history, "-master"/"-main" zip-download folder
 * names). Republishing them under EŞİK's own brand — even behind a "practice" label —
 * would misattribute someone else's credited work. Where the original author
 * publishes their own live demo, `referenceUrl` links out to *that* — EŞİK never
 * rehosts the code itself. See docs/project-inventory/REV-005_PROJECT_INVENTORY.md
 * for the full discovery trail.
 */
export type LabExperiment = {
  slug: string;
  name: string;
  category: string;
  stack: string;
  origin: string;
  referenceUrl?: string;
  exclusionReason: string;
  /** Set only when the original repo carries a genuinely permissive license
   * (MIT/ISC with a named holder) — still not deployed by EŞİK this revision,
   * see docs/project-inventory/REV-006_3D_AUTHORSHIP_AUDIT.md backlog note. */
  licenseNote?: string;
};

export const labExperiments: LabExperiment[] = [
  {
    slug: "webgl-portfolio",
    name: "WebGL Portfolio",
    category: "Three.js / WebGL",
    stack: "Static HTML/CSS/JS · Three.js, Locomotive.js, GSAP",
    origin: "Clone of chiaraluzzana.com",
    referenceUrl: "https://www.chiaraluzzana.com/",
    exclusionReason: "Kendi README'sinde \"clone\" olarak tanımlanmış — orijinal tasarım gerçek bir tasarımcıya ait.",
  },
  {
    slug: "webgl-buddha",
    name: "WebGL Buddha Demo",
    category: "Three.js / WebGL",
    stack: "Static HTML/JS · WebGL",
    origin: "keaukraine (kendi lisanslı, yayınlanmış deposu)",
    referenceUrl: "https://keaukraine.github.io/webgl-buddha/index.html",
    exclusionReason: "Üçüncü tarafın kendi LICENSE'lı, kendi GitHub Pages'i olan yayınlanmış deposu.",
    licenseNote: "MIT-benzeri lisans (Oleksandr & Dmytro Popov)",
  },
  {
    slug: "gentlerain",
    name: "Gentlerain.ai Clone",
    category: "Awwwards Clone",
    stack: "Static HTML/CSS/JS",
    origin: "Kendi README'sinde \"UI clone... for learning purposes\" olarak tanımlanmış",
    referenceUrl: "https://gentlerain.ai/",
    exclusionReason: "Açıkça öğrenme amaçlı bir klon — orijinal tasarım gerçek bir ajansa ait.",
  },
  {
    slug: "3dwebfest",
    name: "3D Web Fest",
    category: "HTML Site",
    stack: "Static HTML",
    origin: "3D Web Fest etkinliğinin kendi site içeriği",
    referenceUrl: "http://www.3dwebfest.com/",
    exclusionReason: "Başka bir organizasyonun kendi etkinlik sitesi içeriği.",
  },
  {
    slug: "home3",
    name: "Home Template v3",
    category: "HTML Site",
    stack: "Static HTML/Template",
    origin: "Bilinmiyor — README yok, genel indirilmiş şablon",
    exclusionReason: "Atıfsız, indirilmiş genel şablon; hiçbir değişiklik kanıtı yok.",
  },
  {
    slug: "gsap-awwwards-website",
    name: "GSAP Awwwards Website (×3 kopya)",
    category: "Awwwards Clone",
    stack: "React + Vite · GSAP, Tailwind",
    origin: "FullStackEmpire (github.com/FullStackEmpire/gsap-awwwards-website)",
    exclusionReason: "İsimli üçüncü taraf tutorial deposu; aynı deponun 3 kopyası masaüstünde duruyor.",
  },
  {
    slug: "rm-agency",
    name: "RM Agency Website",
    category: "Agency",
    stack: "React + Vite",
    origin: "Rohanxmalik (github.com/Rohanxmalik/RM-agency-website)",
    exclusionReason: "İsimli üçüncü taraf deposu.",
  },
  {
    slug: "award-winning",
    name: "Award Winning Website",
    category: "Awwwards Clone",
    stack: "React + Vite",
    origin: "Tutorial deseni (YouTube tanıtım videosu) — yazar adı dosyalarda doğrulanamadı",
    exclusionReason: "Atıfsız tutorial deseni; EŞİK'in kendi işi olduğuna dair kanıt yok.",
  },
  {
    slug: "awwwards-portfolio",
    name: "Awwwards Portfolio",
    category: "Portfolio",
    stack: "React + Vite · GSAP, React Three Fiber, Drei",
    origin: "Ali Sanati (github.com/Ali-Sanati/awwwards-portfolio)",
    exclusionReason: "İsimli üçüncü taraf deposu.",
  },
  {
    slug: "react-3d",
    name: "React 3D Website",
    category: "Three.js / WebGL",
    stack: "React + Vite · @react-three/fiber, drei",
    origin: "Bilinmiyor — README yok, ekran görüntüleri adsız bir GitHub kullanıcısına ait",
    exclusionReason: "Atıfsız; EŞİK'in kendi işi olduğuna dair kanıt yok.",
  },
  {
    slug: "capsule",
    name: "Capsule Frontend",
    category: "Creative",
    stack: "React + Vite",
    origin: "showravkormokar (github.com/showravkormokar/capsule)",
    referenceUrl: "https://capsule.moyra.co",
    exclusionReason: "İsimli üçüncü taraf deposu; README hâlâ Vite'ın varsayılan şablon metni (özelleştirilmemiş).",
  },
  {
    slug: "furrow",
    name: "Awwwards Furrow Rebuild",
    category: "Awwwards Clone",
    stack: "Next.js",
    origin: "rodrigogama (github.com/rodrigogama)",
    exclusionReason: "İsimli üçüncü taraf deposu (yıldız/fork/issue rozetleriyle).",
    licenseNote: "MIT lisans (Rodrigo Gama Baptista)",
  },
  {
    slug: "creative-agency",
    name: "Creative Agency Landing (VORTEX)",
    category: "Agency",
    stack: "Next.js · GSAP, Lenis",
    origin: "Bilinmiyor — pazarlama diliyle yazılmış README, doğrulanmış köken yok",
    exclusionReason: "Atıfsız, kökeni doğrulanamadı.",
  },
  {
    slug: "digitalwerk",
    name: "DIGITALWERK Awwwards Remake",
    category: "Awwwards Clone",
    stack: "Create React App",
    origin: "\"crafted by @chaniru.lk\" (README'de açık atıf)",
    exclusionReason: "İsimli üçüncü taraf yazarı.",
  },
  {
    slug: "threejs-sphere",
    name: "Three.js Organic Sphere",
    category: "Three.js / WebGL",
    stack: "Webpack · Three.js",
    origin: "Karo Studio (gerçek dijital ajans, karo.studio)",
    referenceUrl: "https://karo.studio/lab/organic-sphere/",
    exclusionReason: "Gerçek bir ajansın kendi markalı işi.",
    licenseNote: "package.json: ISC lisans",
  },
];
