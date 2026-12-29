import type { Metadata } from "next";
import { AccountSettings } from "@/components/account-settings";
import { PanelPage } from "@/components/panel-ui";
import { PageTitle } from "@/components/ui";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Hesab tənzimləmələri" };

export default function SettingsPage() {
  return (
    <PanelPage>
      <PageTitle>Hesab tənzimləmələri</PageTitle>
      <p className="text-[13px]/[18px] text-muted lg:text-[14px]/[20px]"><span className="lg:hidden">Hesab və bildirişləri idarə et.</span><span className="hidden lg:inline">Bildirişlər və hesab məlumatlarını idarə et.</span></p>
      <AccountSettings />
    </PanelPage>
  );
}
