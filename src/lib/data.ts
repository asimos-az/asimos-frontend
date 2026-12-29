export type Tone = "navy" | "purple" | "orange" | "blue";

export const categories = [
  { mark: "S", name: "Satış və xidmət" },
  { mark: "IT", name: "İT və texnologiya" },
  { mark: "₼", name: "Maliyyə" },
  { mark: "L", name: "Logistika" },
  { mark: "M", name: "Marketinq" },
];
export const searchHref = (q?: string) => (q ? `/axtaris?q=${encodeURIComponent(q)}` : "/axtaris");
export const categoryHref = (name: string) => searchHref(`${name} sahəsində iş axtarıram`);

/* ---------------- CV analizi: nümunə məlumat (analiz xidməti hələ qurulmayıb) ---------------- */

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
];
export const findCandidate = (id: string) => candidates.find((c) => c.id === id);
export const countEvidence = (c: Candidate, r: Evidence) => c.analysis?.requirements.filter((x) => x.result === r).length ?? 0;

export const cvVacancies = [
  { slug: "frontend-developer", title: "Frontend Developer", candidates: ["aysel-memmedova", "murad-eliyev", "orxan-quliyev"], rerun: true },
  { slug: "ui-ux-designer", title: "UI/UX Designer", candidates: ["leyla-hesenova"], rerun: false },
];
