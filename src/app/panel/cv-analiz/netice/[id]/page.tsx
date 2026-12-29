import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CvLead, CvMetrics, CvNotice, CvSample, CvTitle, EvidenceBadge } from "@/components/cv-ui";
import { PanelPage } from "@/components/panel-ui";
import { ButtonLink } from "@/components/ui";
import { candidates, countEvidence, findCandidate } from "@/lib/data";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

const labels = { match: "✓ CV-də təsdiqlənib", gap: "! Tələblə fərq var", unknown: "— Məlumat yoxdur" };

export const generateStaticParams = () => candidates.filter((c) => c.analysis).map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/panel/cv-analiz/netice/[id]">): Promise<Metadata> {
  const c = findCandidate((await params).id);
  return { title: c && `CV analizi — ${c.name}` };
}

export default async function CvResultPage({ params }: PageProps<"/panel/cv-analiz/netice/[id]">) {
  const c = findCandidate((await params).id);
  if (!c?.analysis) notFound();
  const { summary, detail, requirements } = c.analysis;
  const back = c.roleSlug === "frontend-developer" ? "/panel/cv-analiz" : `/panel/cv-analiz/${c.roleSlug}`;
  return (
    <PanelPage tight>
      <ButtonLink href={back} variant="secondary" className="w-full self-start md:w-[235px]">← Analiz mərkəzinə qayıt</ButtonLink>
      <CvTitle>CV analiz nəticəsi</CvTitle>
      <CvLead>{c.role} · Nexa Studio</CvLead>
      <CvSample />
      <section className="flex flex-col gap-2 rounded-xl border border-line bg-white p-4">
        <h2 className="font-display text-[23px]/[32px] font-bold text-navy">{c.name}</h2>
        <p className="text-[13px]/[18px] text-muted">{c.file} · Nümunə CV</p>
      </section>
      <CvMetrics
        items={[
          { label: "Təsdiqlənən", value: countEvidence(c, "match"), tone: "text-blue" },
          { label: "Tələblə fərq", value: countEvidence(c, "gap"), tone: "text-orange" },
          { label: "Məlumat yox", value: countEvidence(c, "unknown"), tone: "text-muted" },
        ]}
      />
      <CvNotice title={summary}>{detail}</CvNotice>
      <h2 className="font-display text-[21px]/[29px] font-bold">Tələblər və CV-dəki sübutlar</h2>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-x-3 lg:gap-y-5">
        {requirements.map((r) => (
          <li key={r.title} className="flex flex-col gap-[9px] rounded-xl border border-line bg-white p-[15px] pr-3">
            <h3 className="text-[15px]/[21px] font-semibold lg:text-[16px]/[22px]">{r.title}</h3>
            <EvidenceBadge tone={r.result}>{labels[r.result]}</EvidenceBadge>
            <p className="text-[12px]/[17px] font-medium text-muted">{r.source}</p>
            <p className="text-[14px]/[20px]">{r.note}</p>
          </li>
        ))}
      </ul>
      <CvNotice warm title="Növbəti addım">CV-də olmayan məlumatı namizəddən dəqiqləşdirin. CV mətninin düzgünlüyünü və sənədi insan yoxlamalıdır.</CvNotice>
      <ButtonLink href="/panel/muracietler" variant="secondary" className="w-full self-start md:w-[210px]">Müraciətlərə qayıt</ButtonLink>
    </PanelPage>
  );
}
