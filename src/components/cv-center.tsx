import { countEvidence, cvVacancies, findCandidate, type Candidate } from "@/lib/data";
import { CvLead, CvMetrics, CvNotice, CvSample, CvTitle, EvidenceBadge } from "./cv-ui";
import { PanelPage } from "./panel-ui";
import { ButtonLink } from "./ui";

export function CvCenter({ slug }: { slug: string }) {
  const vacancy = cvVacancies.find((v) => v.slug === slug) ?? cvVacancies[0];
  const list = vacancy.candidates.map(findCandidate).filter((c): c is Candidate => !!c);
  const read = list.filter((c) => c.analysis).length;
  return (
    <PanelPage tight>
      <CvTitle>CV analiz mərkəzi</CvTitle>
      <CvLead>Daxil olan CV-ləri vakansiyanın işə aid tələbləri ilə müqayisə edin.</CvLead>
      <CvSample />
      <section className="flex flex-col items-start gap-2 rounded-xl border border-line bg-white p-4">
        <p className="text-[11px]/[15px] font-semibold text-muted">VAKANSİYA</p>
        <h2 className="font-display text-[20px]/[28px] font-bold">{vacancy.title}</h2>
        <p className="text-[13px]/[18px] text-muted">5 məcburi tələb · 1 üstünlük · {list.length} CV</p>
        <ButtonLink href="/panel/cv-analiz/vakansiyalar" variant="secondary" className="w-full md:w-[190px]">Vakansiyanı dəyiş</ButtonLink>
      </section>
      <CvMetrics
        items={[
          { label: "Daxil olan CV", value: list.length, tone: "text-navy" },
          { label: "Analiz tamamlanıb", value: read, tone: "text-blue" },
          { label: "Oxunmayan CV", value: list.length - read, tone: "text-orange" },
        ]}
      />
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
        <h2 className="font-display text-[21px]/[29px] font-bold">Müraciətlər</h2>
        {vacancy.rerun && <ButtonLink href="/panel/cv-analiz/gedisat" className="w-full md:w-[230px]">CV-ləri yenidən analiz et</ButtonLink>}
      </div>
      {vacancy.rerun && <p className="text-[12px]/[17px] text-muted">CV tələblərinə əsaslanan nəticələr · müraciət tarixi üzrə</p>}
      {list.map((c) => (
        <article key={c.id} className="flex flex-col gap-3 rounded-xl border border-line bg-white p-4 md:flex-row md:items-center">
          <div className="flex min-w-0 flex-col gap-1 md:flex-1">
            <h3 className="text-[17px]/[24px] font-semibold">{c.name}</h3>
            <p className="truncate text-[12px]/[17px] text-muted">{c.file}</p>
          </div>
          <div className="flex min-w-0 flex-col gap-1.5 md:flex-1">
            {c.analysis ? (
              <>
                <EvidenceBadge tone="match">Analiz tamamlandı</EvidenceBadge>
                <p className="text-[12px]/[17px] text-muted">{`${countEvidence(c, "match")}/${c.analysis.requirements.length} təsdiqlənib · ${countEvidence(c, "gap")} fərq · ${countEvidence(c, "unknown")} qeyri-müəyyən`}</p>
              </>
            ) : (
              <>
                <EvidenceBadge tone="error">Fayl oxunmadı</EvidenceBadge>
                <p className="text-[13px]/[18px] text-muted">CV oxunmadı. Faylı əl ilə yoxlayın.</p>
              </>
            )}
          </div>
          {c.analysis ? <ButtonLink href={`/panel/cv-analiz/netice/${c.id}`} variant="secondary" className="w-full md:w-[150px]">Tələblərə bax</ButtonLink> : <span className="hidden md:block" />}
        </article>
      ))}
      <CvNotice title="İnsan tərəfindən yoxlama tələb olunur">Analiz yalnız CV-dəki işə aid məlumatları vakansiya tələbləri ilə müqayisə edir. Bu nəticə avtomatik qəbul və ya imtina deyil.</CvNotice>
    </PanelPage>
  );
}
