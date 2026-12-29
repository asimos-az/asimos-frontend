import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { CompanyDirectory } from "@/components/company-directory";
import { Loading } from "@/components/load-state";
import { getCompanies } from "@/lib/api";

export const metadata: Metadata = { title: "Şirkətlər" };

async function Directory() {
  await connection();
  return <CompanyDirectory companies={await getCompanies()} />;
}

export default function CompaniesPage() {
  return <Suspense fallback={<Loading className="min-h-[60dvh]" />}><Directory /></Suspense>;
}
