/** Bu dəyərlər açıqdır (brauzerə göndərilir). Başqa mühit üçün NEXT_PUBLIC_* dəyişənləri ilə əvəz olunur. */
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://asimos-backend.onrender.com").replace(/\/$/, "");
export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://zviafadnzuwfyazmzkig.supabase.co";
export const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "sb_publishable_JVmMkSaB73UDVg_FU6Vsdg_JcuLZQ4N";
/** Giriş sessiyasının localStorage açarı (Supabase-in standart adı). */
export const SESSION_KEY = `sb-${new URL(SUPABASE_URL).hostname.split(".")[0]}-auth-token`;
