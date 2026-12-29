import type { Metadata } from "next";
import { CvCenter } from "@/components/cv-center";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "CV analiz mərkəzi" };

export default function CvCenterPage() {
  return <CvCenter slug="frontend-developer" />;
}
