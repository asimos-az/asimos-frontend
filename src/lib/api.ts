import { API_URL } from "./config";
import type { Tone } from "./data";
import { formatDay, formatSalary, letterOf, toneOf } from "./format";
import { BAKU, distanceKm, formatKm, type LngLat } from "./geo";

export class ApiError extends Error {
  constructor(public status: number, public code: string, message: string, public fields: Record<string, string> = {}) {
    super(message);
  }
}
export const errorText = (e: unknown) => (e instanceof ApiError ? e.message : "Serverlə əlaqə alınmadı. İnterneti yoxlayıb yenidən cəhd et.");

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(`${API_URL}/v1${path}`, init);
  const data = await res.json().catch(() => null);
  if (!res.ok) throw new ApiError(res.status, data?.error?.code ?? "unknown", data?.error?.message ?? "Server cavab vermədi. Bir az sonra yenidən cəhd et.", data?.error?.fields);
  return data as T;
}

export type Page<T> = { items: T[]; total: number };
/** Bütün səhifələri oxuyur (API bir dəfəyə ən çox 100 sətir verir). */
export async function readAll<T>(read: (query: string) => Promise<Page<T>>, max = 1000): Promise<Page<T>> {
  const items: T[] = [];
  for (;;) {
    const page = await read(`limit=100&offset=${items.length}`);
    items.push(...page.items);
    if (!page.items.length || items.length >= Math.min(page.total, max)) return { items, total: page.total };
  }
}

/* ---------------- Açıq məlumat ---------------- */

type ApiCompany = { slug: string; name: string; sector: string; size: string };
type ApiJob = {
  slug: string; title: string; category: string; mode: string; experience: string; salaryMin: number; salaryMax: number;
  description: string; requirements: string; city: string; district: string; address: string;
  location: { lat: number; lng: number } | null; publishedAt: string; company: ApiCompany;
};

export type Job = {
  slug: string; title: string; company: string; companySlug: string; letter: string; tone: Tone; posted: string; salary: string;
  place: string; address: string; distance: string; mode: string; experience: string; category: string; sector: string; team: string;
  description: string; requirements: string[]; at: LngLat | null;
};
export type Company = {
  slug: string; name: string; letter: string; tone: Tone; place: string; team: string; teamPeople: string;
  sector: string; tagline: string; about: string; website: string; openJobs: number;
};

/** Mətnin sətirləri, əvvəlindəki siyahı işarəsi olmadan. */
const lines = (text: string) => text.split("\n").map((l) => l.replace(/^\s*[•*-]\s+/, "").trim()).filter(Boolean);

export function toJob(j: ApiJob): Job {
  const at: LngLat | null = j.location && [j.location.lng, j.location.lat];
  return {
    slug: j.slug, title: j.title, company: j.company.name, companySlug: j.company.slug,
    letter: letterOf(j.company.name), tone: toneOf(j.company.slug),
    posted: formatDay(j.publishedAt), salary: formatSalary(j.salaryMin, j.salaryMax),
    place: [j.district, j.city].filter(Boolean).join(", "), address: j.address, distance: at ? formatKm(distanceKm(BAKU, at)) : "",
    mode: j.mode, experience: j.experience, category: j.category, sector: j.company.sector, team: j.company.size,
    description: j.description, requirements: lines(j.requirements), at,
  };
}

type ApiCompanyFull = ApiCompany & { city: string; tagline: string; about: string; website: string };
const toCompany = (c: ApiCompanyFull, openJobs: number): Company => ({
  slug: c.slug, name: c.name, letter: letterOf(c.name), tone: toneOf(c.slug),
  place: c.city.split(", ").reverse().join(", "), team: c.size, teamPeople: c.size.replace("əməkdaş", "nəfər"),
  sector: c.sector, tagline: c.tagline || c.sector,
  about: c.about || `${c.name} ${c.sector.toLocaleLowerCase("az")} sahəsində fəaliyyət göstərir.`,
  website: c.website, openJobs,
});

const orNull = (e: unknown) => {
  if (e instanceof ApiError && e.status === 404) return null;
  throw e;
};

/** Bakının mərkəzinə yaxınlığa görə sıralanmış aktiv elanlar. */
export const getNearJobs = async () => (await readAll((q) => api<Page<ApiJob>>(`/jobs?lat=${BAKU[1]}&lng=${BAKU[0]}&${q}`))).items.map(toJob);
export const getJobs = async (slugs: string[]) => (await readAll((q) => api<Page<ApiJob>>(`/jobs?slugs=${slugs.join(",")}&${q}`))).items.map(toJob);
/** view: elan səhifəsi açılanda baxış sayılır. */
export const getJob = (slug: string, view = false) => api<ApiJob>(`/jobs/${encodeURIComponent(slug)}${view ? "?view=1" : ""}`).then(toJob, orNull);
export const getCategoryCounts = async () => Object.fromEntries((await api<{ items: { name: string; count: number }[] }>("/categories")).items.map((c) => [c.name, c.count]));
export const getCompanies = async () => (await readAll((q) => api<Page<ApiCompanyFull & { openJobs: number }>>(`/companies?${q}`))).items.map((c) => toCompany(c, c.openJobs));
export const getCompany = (slug: string) =>
  api<ApiCompanyFull & { jobs: ApiJob[] }>(`/companies/${encodeURIComponent(slug)}`).then((c) => ({ ...toCompany(c, c.jobs.length), jobs: c.jobs.map(toJob) }), orNull);

export type Filters = { minSalary?: number; mode?: string; district?: string; city?: string; category?: string; noExperience?: boolean; words: string[] };
export type SearchResult = { kind: "results" | "empty" | "ask"; filters: Filters; items: Job[] };
export async function searchJobs(message: string, history: string[], signal: AbortSignal): Promise<SearchResult> {
  const r = await api<{ kind: SearchResult["kind"]; filters: Filters; items: ApiJob[] }>("/search", {
    method: "POST", signal, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: message.slice(0, 500), history: history.slice(-10) }),
  });
  return { ...r, items: r.items.map(toJob) };
}
