"use client";

import { useSyncExternalStore } from "react";
import { SESSION_KEY } from "./config";

const subscribe = (changed: () => void) => {
  window.addEventListener("storage", changed);
  return () => window.removeEventListener("storage", changed);
};
/**
 * Yalnız görünüş üçündür: brauzerdə sessiya varmı. Supabase kitabxanasını açıq səhifələrə yükləmir.
 * Əsl yoxlama kabinetdə və API-də edilir.
 */
export const useSignedIn = () => useSyncExternalStore(subscribe, () => localStorage.getItem(SESSION_KEY) !== null, () => false);
