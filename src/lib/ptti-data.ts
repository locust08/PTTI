export type PttiNavItem = {
  href: string;
  label: string;
};

export type PttiAction = {
  href: string;
  label: string;
  external?: boolean;
};

export type PttiLevel = {
  id: string;
  label: string;
  description: string;
};

export type PttiProgram = {
  title: string;
  price: string;
  description: string;
  image: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
};

export type PttiImage = {
  src: string;
  alt: string;
};

export type OtcFlipCard = {
  title: string;
  description: string;
  points?: string[];
  variant?: "accent" | "dark";
};

export type PttiQuickLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type PttiSocialLink = {
  label: string;
  href: string;
};

export const siteConfig = {
  name: "PTTI",
  shortName: "PTTI",
  description:
    "PTTI is an Award Winning Online Tuition SPM Class for Form 5, 4, 3, 2, 1 and Year 6 students.",
  baseUrl: "https://www.ptti.my",
  phone: "+6016-208-2284",
  whatsappUrl: "https://WebsitePTTI.wasap.my",
  whatsappLabel: "WHATSAPP PTTI",
  loginUrl: "https://www.ptti.my/account/login",
  registerUrl: "https://www.ptti.my/account/register",
  headerLogoUrl: "https://cdn.store-assets.com/s/897413/f/8248207.jpeg?width=350",
  footerLogoUrl: "https://cdn.store-assets.com/s/897413/f/8257285.png?width=350",
  studentBookUrl: "https://heyzine.com/flip-book/c9932b293f.html",
  appDownloadUrl: "https://www.ptti.my/pages/download-ptti-app-free",
  newsCoverageUrl: "https://www.ptti.my/pages/news-coverage",
  careersUrl: "https://www.ptti.my/pages/careers-we-are-hiring",
} as const;

export const navItems: PttiNavItem[] = [
  { href: "/", label: "Home" },
  { href: "/apa-itu-otc", label: "Apa itu OTC?" },
  { href: "/free-trial", label: "Free Trial" },
  { href: "/our-students", label: "Our Students" },
  { href: "/ask-ptti", label: "Ask PTTI" },
];

export const homeActions: PttiAction[] = [
  { href: "/apa-itu-otc", label: "Explore OTC" },
  {
    href: siteConfig.whatsappUrl,
    label: siteConfig.whatsappLabel,
    external: true,
  },
];

export const levels: PttiLevel[] = [
  {
    id: "form-5-sains-tulen",
    label: "Form 5 Sains Tulen",
    description: "Focused support for upper secondary science-stream students.",
  },
  {
    id: "form-5-bukan-sains-tulen-teras",
    label: "Form 5 Bukan Sains Tulen (Teras)",
    description: "Core subjects for Form 5 non-science students.",
  },
  {
    id: "form-4-sains-tulen",
    label: "Form 4 Sains Tulen",
    description: "Structured preparation before the SPM year begins.",
  },
  {
    id: "form-4-bukan-sains-tulen-teras",
    label: "Form 4 Bukan Sains Tulen (Teras)",
    description: "Core Form 4 pathways with revision-first guidance.",
  },
  {
    id: "form-3",
    label: "Form 3",
    description: "Strong fundamentals for lower secondary students.",
  },
  {
    id: "form-2",
    label: "Form 2",
    description: "Clearer concepts and healthier study habits early on.",
  },
  {
    id: "form-1",
    label: "Form 1",
    description: "A steady transition into secondary-school learning.",
  },
];

export const programs: PttiProgram[] = [
  {
    title: "ONLINE TUITION CLASS (OTC) 2026",
    price: "RM 0.00",
    description:
      "PTTI's flagship OTC offering, presented on the original site as the main online tuition class for the current intake.",
    image: "https://cdn.store-assets.com/s/897413/i/100612423.jpeg",
    href: "https://www.ptti.my/products/otc-2025",
    ctaLabel: "Join OTC",
    external: true,
  },
  {
    title: "Free Consultation Form 5,4,3,2,1",
    price: "RM 1.00",
    description:
      "A simple entry point for parents and students to ask questions, request guidance, and choose between Whatsapp or call contact options.",
    image: "https://cdn.store-assets.com/s/897413/i/79225073.png",
    href: "https://www.ptti.my/products/free-consultation-form-5-4-3-2-1",
    ctaLabel: "Start Free Trial",
    external: true,
  },
];

export const otcGallery: PttiImage[] = [
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284615.jpeg",
    alt: "PTTI OTC learning preview 1",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284623.jpeg",
    alt: "PTTI OTC learning preview 2",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284622.jpeg",
    alt: "PTTI OTC learning preview 3",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284616.jpeg",
    alt: "PTTI OTC learning preview 4",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284617.jpeg",
    alt: "PTTI OTC learning preview 5",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8284621.jpeg",
    alt: "PTTI OTC learning preview 6",
  },
];

export const otcFlipCards: OtcFlipCard[] = [
  {
    title: "Apa itu OTC?",
    description:
      "OTC adalah Online Tutorial Class yang membantu anda untuk mendapatkan bimbingan secara berterusan untuk subjek SPM.",
    points: [
      "Pelajar gagal yang nak lulus",
      "Pelajar lulus yang nak A",
      "Pelajar A yang nak A+",
    ],
    variant: "accent",
  },
  {
    title: 'Dari "Tak Faham" ke "Faham Sangat"',
    description:
      'Cikgu pakar SPM PTTI akan bimbing anda secara "step by step" untuk memastikan kefahaman asas anda meningkat. Bimbingan berterusan dengan formula khas PTTI membantu anda ubah gred gagal ke lulus.',
    variant: "dark",
  },
  {
    title: "Lebih Yakin Jawab Soalan",
    description:
      "Dalam kelas OTC, anda akan didedahkan dengan cara jawab soalan dengan betul. Anda akan tahu cara skor markah penuh dari segi keywords, jalan kerja, dan penggunaan formula yang betul.",
    variant: "dark",
  },
  {
    title: "Ulang Tayang Kelas OTC",
    description:
      "Pelajar boleh ulang tayang semua kelas OTC bila-bila masa. Jika terlepas kelas, semua rakaman akan dimuat naik ke dalam App PTTI supaya anda boleh ulang kaji semula dengan lebih tenang.",
    variant: "dark",
  },
  {
    title: "Semangat Nak Skor SPM",
    description:
      "Anda akan berada di dalam Group Telegram Eksklusif OTC. Di dalam group, rakan OTC yang lain dan cikgu PTTI akan berkongsi nota kelas, peningkatan gred, motivasi, dan banyak lagi untuk bantu anda terus konsisten.",
    variant: "dark",
  },
  {
    title: "Bimbingan Secara Berterusan",
    description:
      "Dalam apa juga situasi, OTC tetap berjalan secara konsisten untuk memastikan anda terus menerima bimbingan berterusan hingga mencapai gred yang lebih cemerlang.",
    variant: "dark",
  },
] as const;

export const studentResultImages: PttiImage[] = [
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335346.jpeg",
    alt: "PTTI student result 1",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335349.jpeg",
    alt: "PTTI student result 2",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335353.jpeg",
    alt: "PTTI student result 3",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335362.jpeg",
    alt: "PTTI student result 4",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335361.jpeg",
    alt: "PTTI student result 5",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335360.jpeg",
    alt: "PTTI student result 6",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335357.jpeg",
    alt: "PTTI student result 7",
  },
  {
    src: "https://cdn.store-assets.com/s/897413/f/8335355.jpeg",
    alt: "PTTI student result 8",
  },
];

export const consultantImage: PttiImage = {
  src: "https://cdn.store-assets.com/s/897413/f/12221996.png",
  alt: "PTTI education consultant",
};

export const quickLinks: PttiQuickLink[] = [
  {
    label: "News Coverage",
    href: siteConfig.newsCoverageUrl,
    external: true,
  },
  {
    label: "Careers (We Are Hiring!)",
    href: siteConfig.careersUrl,
    external: true,
  },
  {
    label: "Download PTTI APP (Free)",
    href: siteConfig.appDownloadUrl,
    external: true,
  },
];

export const socialLinks: PttiSocialLink[] = [
  {
    label: "Instagram",
    href: "https://instagram.com/pttionline?utm_medium=copy_link",
  },
  {
    label: "Whatsapp",
    href: siteConfig.whatsappUrl,
  },
];

export const askPttiCopy = {
  title: "Ask PTTI",
  description:
    "Boleh klik link ini untuk whatsapp kami atau hubungi kami di talian +6016-208-2284.",
} as const;
