"use client";

import { getJobs, type Job } from "@/lib/api";
import { useSavedJobs } from "@/lib/saved-jobs";
import { useLoad } from "@/lib/session";
import { LoadError, Loading } from "./load-state";
import { ButtonLink } from "./ui";
import { VacancyCard } from "./vacancy-card";

export function SavedList() {
  const { saved } = useSavedJobs();
  // Açar sabitdir: elan siyahıdan çıxarılanda qalanlar yenidən yüklənmir.
  const jobs = useLoad(`saved:${saved.length > 0}`, async () => (saved.length ? getJobs(saved) : []));
  // Bağlanmış elanlar API-dən gəlmir, ona görə siyahıda görünmür.
  const list = saved.map((slug) => jobs.data?.find((j) => j.slug === slug)).filter((j): j is Job => !!j);
  return (
    <div className="flex flex-col gap-3.5 p-[18px] lg:gap-5 lg:px-[72px] lg:pt-8 lg:pb-[72px]">
      <h1 className="font-display text-[28px]/[39px] font-bold lg:text-[30px]/[42px]">
        <span className="lg:hidden">Saxlanılanlar</span><span className="hidden lg:inline">Saxlanılan vakansiyalar</span>
      </h1>
      <p className="text-[13px]/[18px] text-muted lg:hidden">Bu cihazda saxlanılan {list.length} vakansiya</p>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Bəyəndiyin elanlar bu cihazda saxlanılır. Hesab yaratmağa ehtiyac yoxdur.</p>
      <div className="hidden items-center justify-between lg:flex">
        <h2 className="font-display text-[20px]/[28px] font-bold">{list.length} saxlanılan vakansiya</h2>
        <ButtonLink href="/axtaris" className="w-[196px]">Vakansiyaları kəşf et</ButtonLink>
      </div>
      {jobs.error ? <LoadError message={jobs.error} onRetry={jobs.reload} /> : !jobs.data ? <Loading /> : list.length > 0 ? (
        <ul className="grid gap-3.5 md:grid-cols-[repeat(auto-fill,354px)] md:gap-4 lg:grid-cols-3 lg:gap-[18px]">
          {list.map((j) => <li key={j.slug} className="flex"><VacancyCard job={j} sample /></li>)}
        </ul>
      ) : (
        <p className="rounded-2xl border border-line bg-white p-5 text-[14px]/[20px] text-muted">Hələ saxlanılan elan yoxdur.</p>
      )}
      <ButtonLink href="/axtaris" className="w-full lg:hidden">Vakansiyaları kəşf et</ButtonLink>
    </div>
  );
}
