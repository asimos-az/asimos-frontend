import type { Metadata } from "next";
import { CompanyProfile } from "@/components/company-profile";

export const metadata: Metadata = { title: "Şirkət profili" };

export default function ProfilePage() {
  return <CompanyProfile />;
}
