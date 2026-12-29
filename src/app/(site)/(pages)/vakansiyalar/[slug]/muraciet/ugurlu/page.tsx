import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { ButtonLink } from "@/components/ui";
import { getJob } from "@/lib/api";

export const metadata: Metadata = { title: "Müraciətin göndərildi" };

export default function SuccessPage({ params }: PageProps<"/vakansiyalar/[slug]/muraciet/ugurlu">) {
  return <Suspense fallback={<Loading className="min-h-[60dvh]" />}><Success params={params} /></Suspense>;
}

async function Success({ params }: Pick<PageProps<"/vakansiyalar/[slug]/muraciet/ugurlu">, "params">) {
  const job = await getJob((await params).slug);
  if (!job) notFound();
  return (
    <div className="flex min-h-[730px] items-center justify-center p-6 lg:min-h-[680px] lg:p-[72px]">
      <section className="flex w-full flex-col items-center gap-4 rounded-[18px] border border-line bg-white p-6 text-center lg:w-[600px] lg:gap-[18px] lg:rounded-3xl lg:p-11">
        <span aria-hidden className="flex size-16 items-center justify-center rounded-full bg-sky text-[32px]/[45px] font-bold text-blue lg:size-[74px] lg:text-[40px]/[56px]">✓</span>
        <h1 className="font-display text-[26px]/[36px] font-bold lg:text-[32px]/[45px]">Müraciətin göndərildi!</h1>
        <p className="text-[14px]/[20px] text-muted lg:hidden">İşəgötürən səninlə birbaşa əlaqə saxlaya bilər.</p>
        <p className="hidden w-[500px] text-[15px]/[21px] text-muted lg:block">{`${job.title} vakansiyasına müraciətin ${job.company} şirkətinə göndərildi. İşəgötürən səninlə birbaşa əlaqə saxlaya bilər.`}</p>
        <ButtonLink href="/axtaris" className="w-full lg:w-[340px]">Digər vakansiyalara bax</ButtonLink>
        <ButtonLink href="/" variant="secondary" className="hidden w-[180px] lg:inline-flex">Ana səhifə</ButtonLink>
      </section>
    </div>
  );
}
