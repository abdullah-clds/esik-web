/**
 * Portfolio authenticity rule (REV-003/REV-004, docs/DECISIONS.md):
 * every entry must be a verified, real project or an honestly labelled
 * placeholder. Never invent a client relationship, metric, or testimonial.
 * `image`/`gallery` are omitted for anything without a real, verified visual —
 * those render as typographic placeholder cards instead. `repoUrl` is only
 * ever set for a repository that is actually public.
 */
export type WorkStatus = "live" | "in-development" | "concept" | "archived";
export type WorkOwnership = "internal" | "client" | "owned" | "academic";

export type GalleryImage = {
  src: string;
  alt: string;
  kind?: "desktop" | "mobile" | "detail";
};

/**
 * embedMode (REV-005, docs/DECISIONS.md ADR-016): only meaningful when `liveUrl` is
 * set. "iframe" means the live URL was actually tested (curl -I) and does not send
 * X-Frame-Options/CSP frame-ancestors that block embedding — the case study renders
 * a lazy, click-to-load embedded preview. "external" means embedding is blocked
 * (tested and confirmed) or untested/not yet deployed — the case study shows a
 * prominent "Canlı Uygulamayı Aç" CTA instead. Never assumed without a header check.
 */
export type EmbedMode = "iframe" | "external";

export type WorkItem = {
  slug: string;
  title: string;
  category: string;
  ownership: WorkOwnership;
  ownershipLabel: string;
  status: WorkStatus;
  statusLabel: string;
  year: string;
  description: string;
  challenge?: string;
  approach?: string;
  stack?: string[];
  image?: string;
  gallery?: GalleryImage[];
  liveUrl?: string;
  embedMode?: EmbedMode;
  repoUrl?: string;
};

export function hasCaseStudy(item: WorkItem): boolean {
  return Boolean(item.challenge || item.approach || (item.gallery && item.gallery.length));
}

export const work: WorkItem[] = [
  {
    slug: "grohe-stok",
    title: "Grohe Stok — Kayseri Yetkili Servisi Stok Yönetimi",
    category: "Web / Veri",
    ownership: "client",
    ownershipLabel: "Client",
    status: "live",
    statusLabel: "Live",
    year: "2026",
    description:
      "GROHE Kayseri Yetkili Servisi için stok ve envanter yönetim sistemi. Ürün, stok " +
      "hareketi ve tedarik takibini tek panelde toplayan bir iç sistem.",
    challenge:
      "Yetkili bir servisin ürün stokunu, fiyatlarını ve tedarik akışını dağınık " +
      "tablolar yerine tek, güncel bir sistemde tutması gerekiyordu.",
    approach:
      "Next.js üzerinde tek bir yönetim paneli kuruldu: kimlik doğrulama, ürün/stok " +
      "kayıtları ve otomatik döviz kuru güncellemesi (haftaiçi günlük cron ile) aynı " +
      "sistemin parçası. Veritabanı Postgres (Neon) üzerinde, Prisma ile yönetiliyor.",
    stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL (Neon)", "Auth.js", "Vercel"],
    image: "/projects/grohe-stok/cover.webp",
    gallery: [
      { src: "/projects/grohe-stok/desktop-01.webp", alt: "Grohe Stok giriş ekranı", kind: "desktop" },
    ],
    liveUrl: "https://grohe-stok.vercel.app",
    embedMode: "external",
  },
  {
    slug: "qr-menu",
    title: "QR Menü — Restoran Menü Yönetim Sistemi",
    category: "Web",
    ownership: "owned",
    ownershipLabel: "Owned Product",
    status: "live",
    statusLabel: "Live (demo)",
    year: "2026",
    description:
      "Restoranların QR kod üzerinden gösterdiği dijital menüyü ve menü içeriğini " +
      "yöneten admin panelini tek kod tabanında birleştiren bir sistem.",
    challenge:
      "Küçük/orta ölçekli bir restoranın kendi menüsünü (kategori, ürün, fiyat, " +
      "görsel) kod bilmeden güncelleyebileceği, hızlı ve mobil öncelikli bir QR menü " +
      "deneyimi gerekiyordu — ayrıca çoğu restoran hostingi klasik paylaşımlı " +
      "(Apache/cPanel) olduğu için özel bir sunucu gerektirmemesi önemliydi.",
    approach:
      "Ön yüz React + Vite ile, tamamen ayrı iki uygulama olarak kuruldu: müşterinin " +
      "gördüğü QR menü (`/`) ve restoran sahibinin kullandığı yönetim paneli " +
      "(`/admin`). Arka uç framework'süz PHP + MySQL/MariaDB (PDO, prepared " +
      "statements, CSRF ve login rate-limit koruması) — herhangi bir paylaşımlı " +
      "hostingte çalışacak şekilde. Canlı önizleme GitHub Pages üzerinde, gerçek " +
      "backend yerine bilinçli olarak demo veri modunda sunuluyor.",
    stack: ["React 19", "Vite", "Tailwind CSS v4", "PHP 8.2", "MySQL / MariaDB"],
    image: "/projects/qr-menu/cover.webp",
    gallery: [
      { src: "/projects/qr-menu/desktop-01.webp", alt: "QR menü kategori ekranı", kind: "desktop" },
      { src: "/projects/qr-menu/desktop-02.webp", alt: "QR menü ürün listesi", kind: "detail" },
      { src: "/projects/qr-menu/detail-01.webp", alt: "Yönetim paneli giriş ekranı", kind: "detail" },
    ],
    liveUrl: "https://abdullah-clds.github.io/qr-menu/",
    embedMode: "iframe",
    repoUrl: "https://github.com/abdullah-clds/qr-menu",
  },
  {
    slug: "ybs-veri-analiz",
    title: "YBS Veri Analiz — Genel Amaçlı Veri Analizi Uygulaması",
    category: "Veri",
    ownership: "academic",
    ownershipLabel: "Owned / Academic Data Product",
    status: "in-development",
    statusLabel: "In Development",
    year: "2026",
    description:
      "Yüklenen herhangi bir CSV/Excel veri setini uçtan uca analiz eden bir R Shiny " +
      "uygulaması: veri keşfi, ön işleme, görselleştirme, istatistiksel testler, " +
      "çoklu analiz ve model önerileri tek akışta.",
    challenge:
      "Akademik/istatistiksel veri analizi genellikle tek kullanımlık, dağınık R " +
      "script'lerine dönüşüyor. Amaç, aynı sekiz adımlı akışı (yükleme → keşif → ön " +
      "işleme → görselleştirme → testler → çoklu analiz → yorum → model önerisi) " +
      "her veri seti için tekrar kullanılabilir tek bir arayüzde toplamaktı.",
    approach:
      "Shiny üzerinde modüler bir mimari: her adım kendi R modülünde (name/ui/server " +
      "üçlüsü), dinamik olarak yükleniyor. Otomatik sütun tipi tespiti, histogram/" +
      "box/violin/density grafik seçenekleri, aykırı değer ve dağılım testleri " +
      "(nortest, moments), çoklu değişken analizi (GGally, corrr) ve oturum durumunun " +
      "SQLite üzerinde saklanması (yalnızca uygulama içi tercih/not verisi — " +
      "yüklenen veri kalıcı olarak saklanmıyor).",
    stack: ["R", "Shiny", "ggplot2", "plotly", "DT", "shinyjs", "SQLite"],
    image: "/projects/ybs-veri/cover.webp",
    gallery: [
      { src: "/projects/ybs-veri/desktop-01.webp", alt: "Veri yükleme ekranı", kind: "desktop" },
      {
        src: "/projects/ybs-veri/desktop-02.webp",
        alt: "Demo data ile üretilen histogram ve özet istatistikler",
        kind: "detail",
      },
    ],
  },
  {
    slug: "esik-kurumsal",
    title: "EŞİK — Kurumsal Marka & Web",
    category: "Web / Marka",
    ownership: "internal",
    ownershipLabel: "Internal / Marka & Dijital",
    status: "live",
    statusLabel: "Live",
    year: "2026",
    description:
      "EŞİK'in kendi marka sistemi, web platformu ve içerik dili. Şu an gezdiğiniz site, bu sistemin canlı hâli.",
    approach:
      "Next.js App Router üzerinde, Geist Sans/Mono tipografi sistemi, GSAP tabanlı " +
      "sinematik hero ve section'a özgü görsel mimari (kart grid yerine sticky " +
      "chapter'lar, image-first iş kartları, typographic philosophy grid'i).",
    stack: ["Next.js 16", "TypeScript", "Tailwind CSS v4", "GSAP", "Lenis"],
    image: "/images/esik-banner-1920x640.jpg",
  },
];
