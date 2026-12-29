import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { PanelPage } from "@/components/panel-ui";
import { PostDetailsForm } from "@/components/post-forms";
import { PostSteps } from "@/components/post-steps";
import { Button, PageTitle } from "@/components/ui";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Yeni vakansiya" };

export default function NewPostPage() {
  return (
    <PanelPage>
      <div className="flex items-center justify-between">
        <PageTitle><span className="lg:hidden">Yeni vakansiya</span><span className="hidden lg:inline">Yeni vakansiya yerləşdir</span></PageTitle>
        <p className="hidden text-[14px]/[20px] text-muted lg:block">Məlumatları əlavə et və elanı yayımla.</p>
        <Button type="submit" form="post-details" name="draft" value="1" variant="secondary" className="hidden w-[158px] lg:inline-flex">Qaralama saxla</Button>
      </div>
      <PostSteps current={1} />
      <Suspense fallback={<Loading />}><PostDetailsForm /></Suspense>
    </PanelPage>
  );
}
