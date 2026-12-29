import type { Metadata } from "next";
import { PanelPage } from "@/components/panel-ui";
import { PostSteps } from "@/components/post-steps";
import { ButtonLink, Chip, Divider, Monogram, PageTitle } from "@/components/ui";

export const metadata: Metadata = { title: "Vakansiyanı yoxla və yayımla" };

export default function PostPreviewPage() {
  const h = "font-display text-[20px]/[28px] font-bold";
  const text = "text-[14px]/[20px] text-muted lg:text-[15px]/[21px]";
  return (
    <PanelPage>
      <PageTitle><span className="lg:hidden">Vakansiyanı yoxla</span><span className="hidden lg:inline">Vakansiyanı yoxla və yayımla</span></PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Elan dərc edildikdən sonra iş axtaranlar onu görə biləcəklər.</p>
      <PostSteps current={3} />
      <article className="flex flex-col items-start gap-4 rounded-[14px] border border-line bg-white p-[18px] lg:rounded-2xl lg:p-7">
        <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between">
          <div className="contents lg:flex lg:items-center lg:gap-3.5">
            <Monogram letter="N" tone="purple" className="size-14 text-[25.2px]/[35px] lg:size-[62px] lg:text-[27.9px]/[39px]" />
            <div className="contents lg:flex lg:flex-col lg:gap-1">
              <p className="text-[14px]/[20px] font-medium text-muted lg:font-normal">Nexa Studio</p>
              <h2 className="font-display text-[27px]/[38px] font-bold lg:text-[30px]/[42px]">Frontend Developer</h2>
            </div>
          </div>
          <p className="text-[21px]/[29px] font-bold text-blue lg:text-[20px]/[28px]">2 000 – 3 000 ₼</p>
        </div>
        <div className="flex gap-1.5 lg:gap-2"><Chip>Tam ştat</Chip><Chip>Hibrid</Chip><Chip>3–5 il</Chip></div>
        <Divider />
        <h3 className={h}>İş haqqında</h3>
        <p className={`${text} lg:hidden`}>React və müasir frontend texnologiyaları ilə işləyəcək təcrübəli komanda üzvü axtarırıq.</p>
        <p className={`${text} hidden lg:block`}>React və müasir frontend texnologiyaları ilə işləyəcək, məhsulun istifadəçi təcrübəsini inkişaf etdirəcək təcrübəli komanda üzvü axtarırıq.</p>
        <h3 className={h}>Tələblər</h3>
        <p className={`${text} whitespace-pre-line lg:hidden`}>{"• React, TypeScript və REST API\n• 3 il frontend təcrübəsi\n• Git və responsiv dizayn"}</p>
        <p className={`${text} hidden whitespace-pre-wrap lg:block`}>{"•  React, TypeScript və REST API bilikləri\n•  Ən azı 3 il frontend təcrübəsi\n•  Git və responsiv dizayn anlayışı"}</p>
        <h3 className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">İş ünvanı</h3>
        <p className="text-[14px]/[20px] text-muted">Yasamal, Bakı</p>
      </article>
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:justify-between">
        <ButtonLink href="/panel/vakansiyalar" className="w-full lg:w-[195px]">Elanı yayımla</ButtonLink>
        <ButtonLink href="/panel/vakansiyalar/yeni" variant="secondary" className="w-full lg:w-40">← Redaktə et</ButtonLink>
      </div>
    </PanelPage>
  );
}
