"use client";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { useEffect, useEffectEvent, useState } from "react";
import { api, ApiError, errorText, readAll, type Page } from "./api";
import { SESSION_KEY, SUPABASE_KEY, SUPABASE_URL } from "./config";

/**
 * Sessiyanın bitmə vaxtı cihazın öz saatına görə yazılır. Əks halda saatı səhv olan cihazda token həmişə
 * vaxtı bitmiş sayılır, hər sorğuda yenilənir və sorğu limiti istifadəçini hesabdan çıxarır.
 */
const storage = {
  getItem: (key: string) => localStorage.getItem(key),
  removeItem: (key: string) => localStorage.removeItem(key),
  setItem: (key: string, value: string) => {
    const session = JSON.parse(value);
    if (session?.expires_in) session.expires_at = Math.floor(Date.now() / 1000) + session.expires_in;
    localStorage.setItem(key, JSON.stringify(session));
  },
};

let client: SupabaseClient | undefined;
/** Yalnız brauzerdə: sessiya localStorage-da saxlanılır. */
const supabase = () => (client ??= createClient(SUPABASE_URL, SUPABASE_KEY, { auth: { flowType: "pkce", storage, storageKey: SESSION_KEY } }));

export const getSession = async () => (await supabase().auth.getSession()).data.session;
/** Tam səhifə keçidi edir ki, əvvəlki hesabın məlumatı yaddaşda qalmasın. */
export async function signOut(e: { preventDefault: () => void }) {
  e.preventDefault();
  await supabase().auth.signOut({ scope: "local" });
  window.location.replace("/isegoturen");
}

/** Google-a yönləndirir. Qayıdış ünvanı Supabase → Auth → URL Configuration siyahısında olmalıdır. */
export async function signInWithGoogle() {
  const settings = await fetch(`${SUPABASE_URL}/auth/v1/settings`, { headers: { apikey: SUPABASE_KEY } }).then((r) => r.json());
  if (!settings?.external?.google) throw new ApiError(503, "google_off", "Google ilə giriş hələ aktiv deyil.");
  const { error } = await supabase().auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/qeydiyyat` } });
  if (error) throw error;
}

/** İşəgötürən sorğusu: istifadəçinin tokeni ilə. */
export async function me<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  const session = await getSession();
  if (!session) throw new ApiError(401, "unauthorized", "Hesaba daxil olun.");
  return api<T>(`/me${path}`, {
    method,
    headers: { Authorization: `Bearer ${session.access_token}`, ...(body !== undefined && { "Content-Type": "application/json" }) },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

export type OwnCompany = { [field: string]: string | boolean; slug: string; name: string; person: string; notifyApplications: boolean; notifyPosts: boolean; complete: boolean };
export type JobStatus = "draft" | "active" | "closed";
export type OwnJob = {
  id: string; slug: string; title: string; category: string; mode: string; experience: string; salaryMin: number; salaryMax: number;
  description: string; requirements: string; city: string; district: string; address: string; location: { lat: number; lng: number } | null;
  status: JobStatus; views: number; applications: number;
};
export type ApplicationStatus = "new" | "viewed" | "interview" | "waiting" | "rejected";
export type Application = {
  id: string; name: string; surname: string; email: string; phone: string; letter: string; cvName: string;
  status: ApplicationStatus; createdAt: string; job: { id: string; slug: string; title: string };
};
export type Dashboard = {
  activeJobs: number; views: number; newApplications: number; totalApplications: number;
  activity: { date: string; count: number }[]; recentApplications: Application[];
};

export const getOwnCompany = async () => (await me<{ company: OwnCompany | null }>("/company")).company;
export const getOwnJobs = async () => (await me<{ items: OwnJob[] }>("/jobs")).items;
export const getApplications = () => readAll((q) => me<Page<Application>>(`/applications?${q}`));

export const jobStatusLabel = { draft: "Gözləmədə", active: "Aktiv", closed: "Bağlı" } as const;
export const applicationStatusLabel = { new: "Yeni", viewed: "Baxıldı", interview: "Müsahibə", waiting: "Gözləmədə", rejected: "Uyğun deyil" } as const;

/**
 * Məlumatı brauzerdə yükləyir. key dəyişəndə və ya səhifə yenidən açılanda təzələnir, o vaxta qədər köhnəsi görünür.
 * forget: səhifə gizlənəndə məlumat silinir (formalar yalnız təzə məlumatla açılsın deyə).
 * onFresh yalnız serverdən yeni gələn cavabla çağırılır: yönləndirmə köhnə məlumata görə edilməməlidir.
 */
export function useLoad<T>(key: string, load: () => Promise<T>, { onFresh, forget = false }: { onFresh?: (data: T) => void; forget?: boolean } = {}) {
  const [state, setState] = useState<{ key: string; data?: T; error?: string }>({ key });
  const [attempt, setAttempt] = useState(0);
  const run = useEffectEvent(load);
  const fresh = useEffectEvent((data: T) => onFresh?.(data));
  useEffect(() => {
    let live = true;
    run().then(
      (data) => {
        if (!live) return;
        setState({ key, data });
        fresh(data);
      },
      (e) => { if (live) setState((s) => ({ key, data: s.key === key ? s.data : undefined, error: errorText(e) })); },
    );
    return () => {
      live = false;
      if (forget) setState({ key });
    };
  }, [key, attempt, forget]);
  const current = state.key === key ? state : { key };
  return {
    data: current.data as T | undefined,
    error: (current as typeof state).error,
    reload: () => { setState((s) => ({ ...s, error: undefined })); setAttempt((n) => n + 1); },
    setData: (data: T) => setState({ key, data }),
  };
}
