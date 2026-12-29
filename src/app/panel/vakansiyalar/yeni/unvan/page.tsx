import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { PanelPage } from "@/components/panel-ui";
import { PostPlaceForm } from "@/components/post-forms";
import { PostSteps } from "@/components/post-steps";
import { PageTitle } from "@/components/ui";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Tələblər və iş ünvanı" };

export default function PostPlacePage() {
  return (
    <PanelPage>
      <PageTitle><span className="lg:hidden">Tələblər və ünvan</span><span className="hidden lg:inline">Tələblər və iş ünvanı</span></PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Vakansiyanın məkanını və namizəd tələblərini əlavə et.</p>
      <PostSteps current={2} />
      <Suspense fallback={<Loading />}><PostPlaceForm /></Suspense>
    </PanelPage>
  );
}
