import type { Metadata } from "next";
import { Applications } from "@/components/applications";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Müraciətlər" };

export default function ApplicationsPage() {
  return <Applications />;
}
