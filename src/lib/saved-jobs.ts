"use client";

import { useSyncExternalStore } from "react";

const KEY = "asimos:saved";
const EVENT = "asimos:saved-change";
const NONE: string[] = [];
/** İlk ziyarətdə "Saxlanılanlar" səhifəsində göstərilən nümunə elanlar (Figma 15). */
const SAMPLE = ["frontend-developer", "maliyye-analitiki", "ui-ux-designer"];

let cache: { raw: string | null; value: string[] | null } = { raw: null, value: null };

function read(): string[] | null {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return cache.value;
  }
  if (raw !== cache.raw) {
    try {
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      cache = { raw, value: Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : null };
    } catch {
      cache = { raw, value: null };
    }
  }
  return cache.value;
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

export function useSavedJobs({ sample = false } = {}) {
  const fallback = sample ? SAMPLE : NONE;
  const saved = useSyncExternalStore(subscribe, () => read() ?? fallback, () => fallback);
  const toggle = (slug: string) => {
    const next = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
    const raw = JSON.stringify(next);
    try {
      localStorage.setItem(KEY, raw);
    } catch {
      // Yaddaş bağlıdırsa seçim yalnız bu sessiyada qalır.
      cache = { raw: cache.raw, value: next };
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return { saved, toggle };
}
