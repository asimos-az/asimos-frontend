import type { Tone } from "./data";

const tones: Tone[] = ["navy", "purple", "orange", "blue"];
/** Şirkətin rəngi adından hesablanır, ona görə hər yerdə eynidir. */
export const toneOf = (slug: string) => tones[[...slug].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 7) % tones.length];
export const letterOf = (name: string) => (name.trim()[0] ?? "a").toLocaleUpperCase("az");

/** 1248 → "1 248" */
export const formatNumber = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, " ");
export const formatSalary = (min: number, max: number) => (min === max ? `${formatNumber(min)} ₼` : `${formatNumber(min)} – ${formatNumber(max)} ₼`);

const ZONE = "Asia/Baku";
const dayNumber = (d: Date) => Date.parse(d.toLocaleDateString("en-CA", { timeZone: ZONE })) / 86_400_000;
const months = ["yan", "fev", "mar", "apr", "may", "iyn", "iyl", "avq", "sen", "okt", "noy", "dek"];

/** "28 dek 2026" */
export function formatDate(iso: string) {
  const [y, m, d] = new Date(iso).toLocaleDateString("en-CA", { timeZone: ZONE }).split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
/** "Bu gün", "Dünən", "5 gün əvvəl", sonra tarix. */
export function formatDay(iso: string) {
  const days = dayNumber(new Date()) - dayNumber(new Date(iso));
  return days <= 0 ? "Bu gün" : days === 1 ? "Dünən" : days < 30 ? `${days} gün əvvəl` : formatDate(iso);
}
export function formatAgo(iso: string) {
  const min = Math.floor((Date.now() - Date.parse(iso)) / 60_000);
  return min < 1 ? "İndicə" : min < 60 ? `${min} dəq əvvəl` : min < 720 ? `${Math.floor(min / 60)} saat əvvəl` : formatDay(iso);
}
