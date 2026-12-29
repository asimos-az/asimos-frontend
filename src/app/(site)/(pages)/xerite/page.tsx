import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";
import { NearbyJobs } from "@/components/job-maps";
import { Loading } from "@/components/load-state";
import { ButtonLink } from "@/components/ui";
import { getNearJobs } from "@/lib/api";

export const metadata: Metadata = { title: "Yaxınlıqdakı işlər" };

async function Nearby() {
  await connection();
  return <NearbyJobs jobs={await getNearJobs()} />;
}

export default function MapPage() {
  return (
    <div className="flex flex-col gap-4 p-[18px] lg:gap-5 lg:px-[72px] lg:pt-7 lg:pb-[72px]">
      <h1 className="font-display text-[26px]/[36px] font-bold lg:text-[30px]/[42px]">Yaxınlıqdakı işlər</h1>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Cari mövqeyinə əsasən vakansiyaları xəritə üzərində kəşf et.</p>
      <section className="flex flex-col gap-2.5 rounded-xl bg-sky p-3.5 md:flex-row md:items-center md:justify-between">
        <div className="contents md:flex md:flex-col md:gap-1">
          <h2 className="text-[15px]/[22px] font-semibold text-navy md:text-[16px]/[23px]">Xəritədə işi öz sözlərinlə axtar</h2>
          <p className="text-[13px]/[19px] text-muted md:hidden">Məs.: Yasamalda ofisə yaxın frontend işləri.</p>
          <p className="hidden text-[13px]/[19px] text-muted md:block">Məkanı, maaşı və vəzifəni yaz.</p>
        </div>
        <ButtonLink href="/axtaris" size="sm" className="h-11 w-full md:w-[190px]">AI axtarışına keç</ButtonLink>
      </section>
      <Suspense fallback={<Loading className="min-h-[420px]" />}><Nearby /></Suspense>
    </div>
  );
}
