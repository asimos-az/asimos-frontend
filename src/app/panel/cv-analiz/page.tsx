import type { Metadata } from "next";
import { CvCenter } from "@/components/cv-center";

export const metadata: Metadata = { title: "CV analiz mərkəzi" };

export default function CvCenterPage() {
  return <CvCenter slug="frontend-developer" />;
}
