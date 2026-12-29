import type { Metadata } from "next";
import { Applications } from "@/components/applications";

export const metadata: Metadata = { title: "Müraciətlər" };

export default function ApplicationsPage() {
  return <Applications />;
}
