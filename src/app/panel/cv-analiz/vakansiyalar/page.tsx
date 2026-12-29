import type { Metadata } from "next";
import { CvLead, CvSample, CvTitle } from "@/components/cv-ui";
import { PanelPage } from "@/components/panel-ui";
import { ButtonLink } from "@/components/ui";
import { cvVacancies } from "@/lib/data";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Vakansiya seç" };

export default function CvVacanciesPage() {
  return (
    <PanelPage tight>
      <CvTitle>Vakansiya seç</CvTitle>
      <CvLead>CV-ləri həmin vakansiyanın tələblərinə əsasən müqayisə edin.</CvLead>
      <CvSample />
      {cvVacancies.map((v) => (
        <article key={v.slug} className="flex flex-col gap-2.5 rounded-xl border border-line bg-white p-[18px] md:flex-row md:items-center md:justify-between">
          <div className="contents md:flex md:flex-col md:gap-[5px]">
            <h2 className="text-[19px]/[27px] font-semibold">{v.title}</h2>
            <p className="text-[13px]/[18px] text-muted">{v.candidates.length} CV · 5 məcburi tələb · 1 üstünlük</p>
          </div>
          <ButtonLink href={v.slug === "frontend-developer" ? "/panel/cv-analiz" : `/panel/cv-analiz/${v.slug}`} aria-label={`Vakansiyanı seç: ${v.title}`} className="w-full md:w-[180px]">Vakansiyanı seç</ButtonLink>
        </article>
      ))}
      <ButtonLink href="/panel/cv-analiz" variant="secondary" className="w-full self-start md:w-[170px]">← Geri</ButtonLink>
    </PanelPage>
  );
}
