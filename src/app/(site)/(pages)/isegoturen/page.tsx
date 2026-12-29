import type { Metadata } from "next";
import { ButtonLink, Divider, OfficePhoto } from "@/components/ui";

export const metadata: Metadata = { title: "İşəgötürən girişi" };

export default function EmployerLoginPage() {
  return (
    <div className="flex h-full flex-col gap-4 bg-white p-[18px] lg:flex-row lg:items-center lg:gap-9 lg:px-[72px] lg:pt-10 lg:pb-20">
      <section className="flex flex-col gap-4 rounded-[18px] bg-navy p-[18px] text-white lg:h-[640px] lg:w-[620px] lg:gap-6 lg:rounded-3xl lg:p-8">
        <h2 className="font-display text-[30px]/[42px] font-bold lg:text-[44px]/[62px] lg:font-extrabold">Doğru insanı <br className="hidden lg:block" />doğru işə bağla.</h2>
        <p className="hidden w-[546px] max-w-full text-[16px]/[22px] lg:block">Vakansiyanı yerləşdir, müraciətləri bir paneldən idarə et və komandanı böyüt.</p>
        <OfficePhoto sizes="(min-width: 1200px) 556px, 100vw" className="h-[196px] rounded-xl md:h-[309.4px] lg:h-[360px] lg:rounded-2xl" />
      </section>
      <section className="flex flex-col items-start gap-4 lg:w-[604px] lg:gap-[18px] lg:p-[72px] lg:pr-[78px]">
        <h1 className="font-display text-[27px]/[38px] font-bold lg:text-[34px]/[48px]">İşəgötürən girişi</h1>
        <p className="text-[14px]/[20px] text-muted lg:text-[15px]/[21px]">Şirkət hesabına Google ilə daxil ol.</p>
        {/* TODO: Google OAuth qoşulanda bu keçid giriş axını ilə əvəz olunacaq. */}
        <ButtonLink href="/qeydiyyat" variant="secondary" className="h-[52px]! w-full gap-2.5! lg:h-[54px]! lg:gap-3.5! lg:rounded-xl!">
          <span aria-hidden className="text-[22px]/[31px] font-bold text-blue">G</span>
          <span className="text-[14px]/[20px] lg:text-[15px]/[21px]">Google ilə davam et</span>
        </ButtonLink>
        <p className="hidden text-[13px]/[18px] text-muted lg:block">Google hesabını seçdikdən sonra profilini tamamla.</p>
        <p className="text-[12px]/[17px] text-muted lg:hidden">Davam etməklə istifadə şərtləri ilə razılaşırsan.</p>
        <div className="hidden w-full lg:block"><Divider /></div>
        <p className="hidden text-[14px]/[20px] font-medium text-muted lg:block">İş axtarırsan?</p>
        <ButtonLink href="/axtaris" variant="secondary" className="w-full">Vakansiyalara bax</ButtonLink>
        <p className="hidden text-[12px]/[17px] text-muted lg:block">Davam etməklə İstifadə şərtləri və Məxfilik siyasəti ilə razılaşırsan.</p>
      </section>
    </div>
  );
}
