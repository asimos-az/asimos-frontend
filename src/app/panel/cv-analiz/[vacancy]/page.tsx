import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvCenter } from "@/components/cv-center";
import { cvVacancies } from "@/lib/data";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "CV analiz mərkəzi" };
export const generateStaticParams = () => cvVacancies.map((v) => ({ vacancy: v.slug }));

export default async function CvVacancyPage({ params }: PageProps<"/panel/cv-analiz/[vacancy]">) {
  const { vacancy } = await params;
  if (!cvVacancies.some((v) => v.slug === vacancy)) notFound();
  return <CvCenter slug={vacancy} />;
}
