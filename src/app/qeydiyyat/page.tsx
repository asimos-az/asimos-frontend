import type { Metadata } from "next";
import { Onboarding } from "@/components/onboarding";
import { ButtonLink, Logo } from "@/components/ui";

export const metadata: Metadata = { title: "Şirkət profilini tamamla" };

export default function OnboardingPage() {
  return (
    <>
      <header className="flex h-[68px] items-center justify-between bg-white px-[18px] lg:h-36 lg:px-[72px]">
        <Logo />
        <div className="flex items-center gap-2.5">
          <p className="hidden text-[13px]/[18px] font-medium text-muted lg:block">Google hesabı ilə daxil oldunuz</p>
          <ButtonLink href="/isegoturen" variant="secondary" className="w-[83px] lg:w-[110px]">Çıxış</ButtonLink>
        </div>
      </header>
      <Onboarding />
    </>
  );
}
