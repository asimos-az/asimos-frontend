import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ApplicationForm } from "@/components/application-form";
import { Loading } from "@/components/load-state";
import { Divider, Fact, Monogram } from "@/components/ui";
import { getJob } from "@/lib/api";

export const metadata: Metadata = { title: "Müraciət et" };

export default function ApplyPage({ params }: PageProps<"/vakansiyalar/[slug]/muraciet">) {
  return <Suspense fallback={<Loading className="min-h-[60dvh]" />}><Apply params={params} /></Suspense>;
}

async function Apply({ params }: Pick<PageProps<"/vakansiyalar/[slug]/muraciet">, "params">) {
  const job = await getJob((await params).slug);
  if (!job) notFound();
  return (
    <div className="flex flex-col gap-4 p-[18px] lg:gap-[18px] lg:px-[72px] lg:pt-8 lg:pb-[72px]">
      <Link href={`/vakansiyalar/${job.slug}`} className="hidden self-start text-[14px]/[20px] font-semibold whitespace-pre text-blue lg:block">←  Vakansiyaya qayıt</Link>
      <h1 className="font-display text-[30px]/[42px] font-bold"><span className="hidden lg:inline">Vakansiyaya müraciət et</span><span className="lg:hidden">Müraciət et</span></h1>
      <p className="text-[14px]/[20px] text-muted"><span className="hidden lg:inline">Qeydiyyat etmədən məlumatlarını göndər.</span><span className="lg:hidden">{`${job.title} · ${job.company}`}</span></p>
      <div className="flex flex-col lg:flex-row lg:items-start lg:gap-6">
        <ApplicationForm slug={job.slug} />
        <aside className="hidden w-[422px] shrink-0 flex-col items-start gap-3.5 rounded-2xl border border-line bg-white p-[22px] lg:flex">
          <Monogram letter={job.letter} tone={job.tone} className="size-[58px] text-[26.1px]/[37px]" />
          <h2 className="font-display text-[24px]/[34px] font-bold">{job.title}</h2>
          <p className="text-[14px]/[20px] text-muted">{job.company}</p>
          <p className="text-[18px]/[25px] font-bold text-blue">{job.salary}</p>
          <Divider />
          <dl className="contents">
            <Fact label="Yer" value={job.place} />
            <Fact label="İş modeli" value={job.mode} />
            <Fact label="Təcrübə" value={job.experience} />
          </dl>
        </aside>
      </div>
    </div>
  );
}
