import type { Metadata } from "next";
import { CompanyDirectory } from "@/components/company-directory";

export const metadata: Metadata = { title: "Şirkətlər" };

export default function CompaniesPage() {
  return <CompanyDirectory />;
}
