import type { Metadata } from "next";
import { CvLead, CvSample, CvTitle } from "@/components/cv-ui";
import { PanelPage } from "@/components/panel-ui";
import { ButtonLink } from "@/components/ui";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "CV-lər analiz olunur" };

export default function CvProgressPage() {
  return (
    <PanelPage tight>
      <CvTitle>CV-lər analiz olunur</CvTitle>
      <CvLead>Frontend Developer · Nexa Studio</CvLead>
      <CvSample />
      <section className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 text-[13px]/[18px]">
        <h2 className="font-display text-[22px]/[31px] font-bold text-navy">CV-lər vakansiya tələbləri ilə müqayisə edilir</h2>
        <p className="text-[15px]/[21px] font-semibold text-blue">2 / 3 sənəd oxunub</p>
        <div role="progressbar" aria-label="Oxunan sənədlər" aria-valuenow={2} aria-valuemin={0} aria-valuemax={3} className="h-[9px] overflow-hidden rounded-[10px] bg-gray">
          <div className="h-full w-2/3 rounded-[10px] bg-blue" />
        </div>
        <p className="font-medium whitespace-pre-wrap">✓  Vakansiya tələbləri müəyyən edildi</p>
        <p className="font-medium whitespace-pre-wrap">✓  CV-dən məlumat çıxarılır</p>
        <p className="whitespace-pre-wrap text-muted">…  Tələblər üzrə sübutlar yoxlanılır</p>
        <p className="text-muted">Nəticədə hər bənd üçün CV mənbəyi və çatışmayan məlumat göstəriləcək.</p>
      </section>
      <ButtonLink href="/panel/cv-analiz" variant="secondary" className="w-full self-start md:w-[235px]">Analiz mərkəzinə qayıt</ButtonLink>
    </PanelPage>
  );
}
