import type { Metadata } from "next";
import { CompanyProfile } from "@/components/company-profile";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Şirkət profili" };

export default function ProfilePage() {
  return <CompanyProfile />;
}
