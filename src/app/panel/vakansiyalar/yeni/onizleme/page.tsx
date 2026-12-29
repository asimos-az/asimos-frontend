import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { PanelPage } from "@/components/panel-ui";
import { PostPreview } from "@/components/post-preview";
import { PostSteps } from "@/components/post-steps";
import { PageTitle } from "@/components/ui";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Vakansiyanı yoxla və yayımla" };

export default function PostPreviewPage() {
  return (
    <PanelPage>
      <PageTitle><span className="lg:hidden">Vakansiyanı yoxla</span><span className="hidden lg:inline">Vakansiyanı yoxla və yayımla</span></PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Elan dərc edildikdən sonra iş axtaranlar onu görə biləcəklər.</p>
      <PostSteps current={3} />
      <Suspense fallback={<Loading />}><PostPreview /></Suspense>
    </PanelPage>
  );
}
