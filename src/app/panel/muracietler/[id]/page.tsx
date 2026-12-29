import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CandidateProfile } from "@/components/candidate-profile";
import { CvEntry, PanelPage } from "@/components/panel-ui";
import { PageTitle } from "@/components/ui";
import { candidates, findCandidate } from "@/lib/data";

export const generateStaticParams = () => candidates.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: PageProps<"/panel/muracietler/[id]">): Promise<Metadata> {
  return { title: findCandidate((await params).id)?.name };
}

export default async function CandidatePage({ params }: PageProps<"/panel/muracietler/[id]">) {
  const c = findCandidate((await params).id);
  if (!c) notFound();
  return (
    <PanelPage>
      <Link href="/panel/muracietler" className="self-start text-[13px]/[18px] font-semibold text-blue">← Müraciətlərə qayıt</Link>
      <PageTitle><span className="lg:hidden">Namizəd detalları</span><span className="hidden lg:inline">{c.name}</span></PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">{c.role} vakansiyasına müraciət</p>
      <CvEntry
        title="Vakansiya tələbləri ilə müqayisə"
        text="CV-də təsdiqlənən, fərqli və qeyri-müəyyən tələbləri nəzərdən keçirin."
        href={c.analysis ? `/panel/cv-analiz/netice/${c.id}` : `/panel/cv-analiz/${c.roleSlug}`}
        action="CV analiz nəticəsi"
      />
      <CandidateProfile candidate={c} />
    </PanelPage>
  );
}
