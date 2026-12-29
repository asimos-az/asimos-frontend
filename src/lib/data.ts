export type Tone = "navy" | "purple" | "orange" | "blue";

export type Company = {
  slug: string;
  name: string;
  letter: string;
  tone: Tone;
  place: string;
  team: string;
  teamPeople: string;
  sector: string;
  tagline: string;
  website: string;
  about: string;
  aboutShort: string;
};

const company = (
  c: Pick<Company, "slug" | "name" | "tone" | "place" | "sector" | "tagline" | "website"> & {
    size: string;
    about?: string;
    aboutShort?: string;
  },
): Company => {
  const about =
    c.about ?? `${c.name} ${c.sector.toLocaleLowerCase("az")} sahəsində fəaliyyət göstərən komandadır.`;
  return {
    ...c,
    letter: c.name[0],
    team: `${c.size} əməkdaş`,
    teamPeople: `${c.size} nəfər`,
    about,
    aboutShort: c.aboutShort ?? about,
  };
};

export const companies: Company[] = [
  company({ slug: "araz-retail", name: "Araz Retail", tone: "navy", place: "Nərimanov, Bakı", size: "11–50", sector: "Pərakəndə satış", tagline: "Gündəlik alış-veriş üçün mağazalar şəbəkəsi.", website: "arazretail.az" }),
  company({
    slug: "nexa-studio",
    name: "Nexa Studio",
    tone: "purple",
    place: "Yasamal, Bakı",
    size: "11–50",
    sector: "Texnologiya",
    tagline: "Rəqəmsal məhsullar, innovativ texnologiya və yaradıcı komanda.",
    website: "nexastudio.az",
    about:
      "Nexa Studio müasir rəqəmsal məhsullar yaradan texnologiya komandasıdır. Birlikdə düşünmək, öyrənmək və istifadəçilər üçün dəyər yaratmaq mədəniyyətini dəstəkləyirik.",
    aboutShort:
      "Nexa Studio müasir rəqəmsal məhsullar yaradan texnologiya komandasıdır. Birlikdə öyrənmək və dəyər yaratmaq mədəniyyətini dəstəkləyirik.",
  }),
  company({ slug: "kaspian-logistics", name: "Kaspian Logistics", tone: "orange", place: "Nəsimi, Bakı", size: "11–50", sector: "Logistika", tagline: "Yükdaşıma və anbar xidmətləri.", website: "kaspianlogistics.az" }),
  company({ slug: "mira-finance", name: "Mira Finance", tone: "blue", place: "Səbail, Bakı", size: "51–200", sector: "Maliyyə", tagline: "Biznes üçün maliyyə həlləri.", website: "mirafinance.az" }),
  company({ slug: "baku-digital", name: "Baku Digital", tone: "navy", place: "Xətai, Bakı", size: "51–200", sector: "Marketinq", tagline: "Rəqəmsal marketinq və dizayn agentliyi.", website: "bakudigital.az" }),
  company({ slug: "linea-group", name: "Linea Group", tone: "purple", place: "Nərimanov, Bakı", size: "51–200", sector: "Xidmət", tagline: "Ofis və biznes xidmətləri.", website: "lineagroup.az" }),
];

export type Job = {
  slug: string;
  title: string;
  company: string;
  companySlug?: string;
  letter: string;
  tone: Tone;
  posted: string;
  salary: string;
  place: string;
  distance: string;
  mode: string;
  experience: string;
  category: string;
  why?: string;
  companyLine: string;
  about: string;
  aboutShort: string;
  duties: string[];
  requirements: string[];
  requirementsShort: string[];
  offers: string[];
};

const devDuties = [
  "React və TypeScript ilə yüksək keyfiyyətli interfeyslərin hazırlanması",
  "Dizayn və backend komandası ilə sıx əməkdaşlıq",
  "Mövcud məhsulun performans və əlçatanlığının artırılması",
];
const offers = (mode: string) => [
  "Rəqabətli əməkhaqqı və peşəkar inkişaf imkanı",
  `${mode} iş modeli, çevik iş saatları`,
  "Müasir iş mühiti və dəstəkləyici komanda",
];

const devJob = (name: string, years: number, mode: string) => ({
  companyLine: "Rəqəmsal məhsullar və proqram təminatı",
  category: "İT və texnologiya",
  about: `${name} rəqəmsal məhsullar hazırlayan komandadır. React və müasir frontend texnologiyaları ilə işləyəcək, məhsulun istifadəçi təcrübəsini inkişaf etdirəcək təcrübəli komanda üzvü axtarırıq.`,
  aboutShort: `${name} rəqəmsal məhsullar hazırlayır. React və müasir frontend texnologiyaları ilə işləyəcək komanda üzvü axtarırıq.`,
  duties: devDuties,
  requirements: [
    `Ən azı ${years} il frontend təcrübəsi`,
    "React, TypeScript, Git və REST API bilikləri",
    "Responsiv dizayn və komponent əsaslı arxitektura anlayışı",
  ],
  requirementsShort: [
    `Ən azı ${years} il frontend təcrübəsi`,
    "React, TypeScript və REST API",
    "Responsiv dizayn və Git bilikləri",
  ],
  offers: offers(mode),
});

const plainJob = (name: string, role: string, category: string, mode: string, duties: string[], requirements: string[]) => {
  const about = `${name} komandasına ${role} axtarırıq.`;
  return { companyLine: category, category, about, aboutShort: about, duties, requirements, requirementsShort: requirements, offers: offers(mode) };
};

export const jobs: Job[] = [
  {
    slug: "satis-uzre-mutexessis", title: "Satış üzrə mütəxəssis", company: "Araz Retail", companySlug: "araz-retail", letter: "A", tone: "navy",
    posted: "Bu gün", salary: "800 – 1 200 ₼", place: "Nərimanov, Bakı", distance: "1,2 km", mode: "Tam ştat", experience: "1–3 il",
    ...plainJob("Araz Retail", "satış üzrə mütəxəssis", "Satış və xidmət", "Tam ştat",
      ["Müştərilərə məhsul seçimində kömək", "Satış zalında nizamın qorunması", "Gündəlik satış hesabatının hazırlanması"],
      ["Satış sahəsində ən azı 1 il təcrübə", "Ünsiyyət bacarığı", "Komandada işləmək bacarığı"]),
  },
  {
    slug: "frontend-developer", title: "Frontend Developer", company: "Nexa Studio", companySlug: "nexa-studio", letter: "N", tone: "purple",
    posted: "Bu gün", salary: "2 000 – 3 000 ₼", place: "Yasamal, Bakı", distance: "2,4 km", mode: "Hibrid", experience: "3–5 il",
    why: "Maaş tələbinə uyğundur · React və TypeScript",
    ...devJob("Nexa Studio", 3, "Hibrid"),
  },
  {
    slug: "musteri-xidmeti-uzre-operator", title: "Müştəri xidməti üzrə operator", company: "Kaspian Logistics", companySlug: "kaspian-logistics", letter: "K", tone: "orange",
    posted: "Dünən", salary: "700 – 1 000 ₼", place: "Nəsimi, Bakı", distance: "3,1 km", mode: "Tam ştat", experience: "Təcrübəsiz",
    ...plainJob("Kaspian Logistics", "müştəri xidməti üzrə operator", "Logistika", "Tam ştat",
      ["Daxil olan zəng və mesajların cavablandırılması", "Sifariş statusunun izlənməsi", "Müraciətlərin qeydiyyatı"],
      ["Azərbaycan dilində aydın nitq", "Kompüter bilikləri", "Diqqət və məsuliyyət"]),
  },
  {
    slug: "maliyye-analitiki", title: "Maliyyə analitiki", company: "Mira Finance", companySlug: "mira-finance", letter: "M", tone: "blue",
    posted: "Dünən", salary: "1 500 – 2 200 ₼", place: "Səbail, Bakı", distance: "4,6 km", mode: "Tam ştat", experience: "1–3 il",
    ...plainJob("Mira Finance", "maliyyə analitiki", "Maliyyə", "Tam ştat",
      ["Maliyyə hesabatlarının təhlili", "Büdcə və proqnozların hazırlanması", "Rəhbərlik üçün təqdimatlar"],
      ["Maliyyə sahəsində ən azı 1 il təcrübə", "Excel biliklərinin yüksək səviyyəsi", "Analitik düşüncə"]),
  },
  {
    slug: "ui-ux-designer", title: "UI/UX Designer", company: "Baku Digital", companySlug: "baku-digital", letter: "B", tone: "navy",
    posted: "2 gün əvvəl", salary: "1 600 – 2 400 ₼", place: "Xətai, Bakı", distance: "5,2 km", mode: "Hibrid", experience: "3–5 il",
    ...plainJob("Baku Digital", "UI/UX dizayner", "İT və texnologiya", "Hibrid",
      ["Veb və mobil interfeyslərin dizaynı", "İstifadəçi araşdırmalarının aparılması", "Dizayn sisteminin inkişafı"],
      ["Figma ilə iş təcrübəsi", "İnteraktiv prototipləmə", "Portfolio"]),
  },
  {
    slug: "ofis-meneceri", title: "Ofis meneceri", company: "Linea Group", companySlug: "linea-group", letter: "L", tone: "purple",
    posted: "2 gün əvvəl", salary: "900 – 1 200 ₼", place: "Nərimanov, Bakı", distance: "1,8 km", mode: "Tam ştat", experience: "1–3 il",
    ...plainJob("Linea Group", "ofis meneceri", "Xidmət", "Tam ştat",
      ["Ofisin gündəlik işinin təşkili", "Sənəd dövriyyəsinə nəzarət", "Görüşlərin planlaşdırılması"],
      ["Oxşar vəzifədə ən azı 1 il təcrübə", "Təşkilatçılıq bacarığı", "MS Office bilikləri"]),
  },
  {
    slug: "react-developer", title: "React Developer", company: "Pixel Works", letter: "P", tone: "navy",
    posted: "Bu gün", salary: "2 200 – 2 800 ₼", place: "Nəsimi, Bakı", distance: "4,1 km", mode: "Ofisdə", experience: "2–4 il",
    why: "Maaş tələbinə uyğundur · React layihələri",
    ...devJob("Pixel Works", 2, "Ofisdə"),
  },
];

/** Ana səhifədə göstərilən elanlar (Figma sırası ilə). */
export const featuredJobs = jobs.slice(0, 6);
export const findJob = (slug: string) => jobs.find((j) => j.slug === slug);
export const findCompany = (slug?: string) => companies.find((c) => c.slug === slug);

/** Nexa Studio profilində açıq vakansiyalar. */
export const companyJobs = (slug: string): Job[] => {
  const own = jobs.filter((j) => j.companySlug === slug);
  if (slug !== "nexa-studio") return own;
  const design = findJob("ui-ux-designer")!;
  return [...own, { ...design, company: "Nexa Studio", companySlug: slug, letter: "N", tone: "purple" }];
};

export const categories = [
  { mark: "S", name: "Satış və xidmət", count: 128 },
  { mark: "IT", name: "İT və texnologiya", count: 86 },
  { mark: "₼", name: "Maliyyə", count: 59 },
  { mark: "L", name: "Logistika", count: 42 },
  { mark: "M", name: "Marketinq", count: 35 },
];
export const searchHref = (q?: string) => (q ? `/axtaris?q=${encodeURIComponent(q)}` : "/axtaris");
export const categoryHref = (name: string) => searchHref(`${name} sahəsində iş axtarıram`);

/* ---------------- İşəgötürən paneli ---------------- */

export type PostStatus = "Aktiv" | "Gözləmədə" | "Bağlı";
export const posts: { title: string; status: PostStatus; applications: string; views: string }[] = [
  { title: "Frontend Developer", status: "Aktiv", applications: "24", views: "1 248" },
  { title: "UI/UX Designer", status: "Aktiv", applications: "16", views: "862" },
  { title: "Ofis meneceri", status: "Gözləmədə", applications: "0", views: "0" },
  { title: "Backend Developer", status: "Bağlı", applications: "32", views: "1 440" },
];

export type Evidence = "match" | "gap" | "unknown";
export type Requirement = { title: string; result: Evidence; source: string; note: string };
export type Candidate = {
  id: string;
  name: string;
  initials: string;
  role: string;
  roleSlug: "frontend-developer" | "ui-ux-designer";
  date: string;
  status: "Yeni" | "Baxıldı" | "Müsahibə" | "Gözləmədə";
  email: string;
  phone: string;
  file: string;
  letter: string;
  letterShort: string;
  analysis?: { summary: string; detail: string; requirements: Requirement[] };
};

const NO_INFO = "CV-də aydın məlumat yoxdur";
const letterFor = (field: string) => ({
  letter: `${field} sahəsində təcrübəm var. Komandanıza qoşulmaq istərdim.`,
  letterShort: `${field} sahəsində təcrübəm var.`,
});

export const candidates: Candidate[] = [
  {
    id: "aysel-memmedova", name: "Aysel Məmmədova", initials: "AM", role: "Frontend Developer", roleSlug: "frontend-developer", date: "28 dek 2026", status: "Yeni",
    email: "aysel@example.com", phone: "+994 50 000 00 00", file: "Aysel_Mammadova_CV.pdf",
    letter: "Frontend sahəsində təcrübəm və React layihələri üzərində çalışmaq marağım var. Komandanıza qoşulmaq istərdim.",
    letterShort: "Frontend sahəsində təcrübəm və React layihələri üzərində çalışmaq marağım var.",
    analysis: {
      summary: "Məcburi bəndlər: 4/5 CV-də təsdiqlənib",
      detail: "React, TypeScript, REST API və Git təcrübəsi CV-də göstərilib. CV-də 2 il iş təcrübəsi qeyd edilib; tələb 3 ildir. Next.js barədə məlumat yoxdur.",
      requirements: [
        { title: "React · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "React 18, hooks və komponent əsaslı UI" },
        { title: "TypeScript · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "TypeScript ilə iki layihə" },
        { title: "REST API · məcburi", result: "match", source: "CV, s. 2 · Layihələr", note: "REST API inteqrasiyası" },
        { title: "Git · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "Git, GitHub, pull requests" },
        { title: "Minimum 3 il təcrübə · məcburi", result: "gap", source: "CV, s. 1 · İş təcrübəsi", note: "28.12.2024–28.12.2026 · 2 il" },
        { title: "Next.js · üstünlük", result: "unknown", source: NO_INFO, note: "Təcrübəni müsahibədə dəqiqləşdirin." },
      ],
    },
  },
  {
    id: "murad-eliyev", name: "Murad Əliyev", initials: "MƏ", role: "Frontend Developer", roleSlug: "frontend-developer", date: "27 dek 2026", status: "Baxıldı",
    email: "murad@example.com", phone: "+994 50 000 00 00", file: "Murad_Aliyev_CV.pdf", ...letterFor("Frontend"),
    analysis: {
      summary: "Məcburi bəndlər: 2/5 CV-də təsdiqlənib",
      detail: "React və Git CV-də qeyd edilib. Təcrübə müddəti və TypeScript tələbi ilə fərq var. REST API və Next.js təcrübəsi CV-dən təsdiqlənmir.",
      requirements: [
        { title: "React · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "React ilə layihə təcrübəsi" },
        { title: "TypeScript · məcburi", result: "gap", source: "CV, s. 1 · Bacarıqlar", note: "Yalnız JavaScript qeyd olunub, TypeScript istifadə olunmadığı yazılıb." },
        { title: "REST API · məcburi", result: "unknown", source: NO_INFO, note: "İnteqrasiya təcrübəsini dəqiqləşdirin." },
        { title: "Git · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "Git və GitHub" },
        { title: "Minimum 3 il təcrübə · məcburi", result: "gap", source: "CV, s. 1 · İş təcrübəsi", note: "28.12.2025–28.12.2026 · 1 il" },
        { title: "Next.js · üstünlük", result: "unknown", source: NO_INFO, note: "Next.js təcrübəsini dəqiqləşdirin." },
      ],
    },
  },
  {
    id: "leyla-hesenova", name: "Leyla Həsənova", initials: "LH", role: "UI/UX Designer", roleSlug: "ui-ux-designer", date: "27 dek 2026", status: "Müsahibə",
    email: "leyla@example.com", phone: "+994 50 000 00 00", file: "Leyla_Hasanova_CV.pdf", ...letterFor("Dizayn"),
    analysis: {
      summary: "Məcburi bəndlər: 4/5 CV-də təsdiqlənib",
      detail: "Figma, istifadəçi araşdırması, prototipləmə və 3 il təcrübə CV-də qeyd edilib. Dizayn sistemi və əlçatanlıq təcrübəsi barədə aydın məlumat yoxdur.",
      requirements: [
        { title: "Figma · məcburi", result: "match", source: "CV, s. 1 · Bacarıqlar", note: "Figma, Auto Layout, komponentlər" },
        { title: "İstifadəçi araşdırması · məcburi", result: "match", source: "CV, s. 2 · Layihələr", note: "Müsahibələr və sorğular" },
        { title: "İnteraktiv prototipləmə · məcburi", result: "match", source: "CV, s. 2 · Layihələr", note: "İstifadəçi axınları və prototiplər" },
        { title: "Minimum 2 il təcrübə · məcburi", result: "match", source: "CV, s. 1 · İş təcrübəsi", note: "28.12.2023–28.12.2026 · 3 il" },
        { title: "Dizayn sistemi · məcburi", result: "unknown", source: NO_INFO, note: "Dizayn sistemi təcrübəsini dəqiqləşdirin." },
        { title: "Əlçatanlıq · üstünlük", result: "unknown", source: NO_INFO, note: "Əlçatanlıq üzrə iş nümunəsini dəqiqləşdirin." },
      ],
    },
  },
  { id: "orxan-quliyev", name: "Orxan Quliyev", initials: "OQ", role: "Frontend Developer", roleSlug: "frontend-developer", date: "26 dek 2026", status: "Gözləmədə", email: "orxan@example.com", phone: "+994 50 000 00 00", file: "Orxan_Quliyev_CV.pdf", ...letterFor("Frontend") },
  { id: "nigar-ibrahimova", name: "Nigar İbrahimova", initials: "Nİ", role: "UI/UX Designer", roleSlug: "ui-ux-designer", date: "25 dek 2026", status: "Baxıldı", email: "nigar@example.com", phone: "+994 50 000 00 00", file: "Nigar_Ibrahimova_CV.pdf", ...letterFor("Dizayn") },
];
export const findCandidate = (id: string) => candidates.find((c) => c.id === id);
export const countEvidence = (c: Candidate, r: Evidence) => c.analysis?.requirements.filter((x) => x.result === r).length ?? 0;

export const cvVacancies = [
  { slug: "frontend-developer", title: "Frontend Developer", candidates: ["aysel-memmedova", "murad-eliyev", "orxan-quliyev"], rerun: true },
  { slug: "ui-ux-designer", title: "UI/UX Designer", candidates: ["leyla-hesenova"], rerun: false },
];
