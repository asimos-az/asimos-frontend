import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { ButtonLink, Divider, Fact, Monogram, OfficePhoto } from "@/components/ui";
import { VacancyCard, VacancyRow } from "@/components/vacancy-card";
import { getCompany } from "@/lib/api";

export async function generateMetadata({ params }: PageProps<"/sirketler/[slug]">): Promise<Metadata> {
  const c = await getCompany((await params).slug);
  return c ? { title: c.name, description: c.tagline } : {};
}

export default function CompanyPage({ params }: PageProps<"/sirketler/[slug]">) {
  return <Suspense fallback={<Loading className="min-h-[60dvh]" />}><Profile params={params} /></Suspense>;
}

async function Profile({ params }: Pick<PageProps<"/sirketler/[slug]">, "params">) {
  const c = await getCompany((await params).slug);
  if (!c) notFound();
  const open = c.jobs;
  return (
    <div className="flex flex-col gap-4 p-[18px] lg:gap-6 lg:px-[72px] lg:pt-[30px] lg:pb-[72px]">
      <Link href="/sirketler" className="self-start text-[13px]/[18px] font-semibold text-blue lg:hidden">← Şirkətlər</Link>
      <nav aria-label="Yol" className="hidden text-[13px]/[18px] font-medium text-muted lg:block"><Link href="/sirketler" className="hover:text-blue">Şirkətlər</Link> / {c.name}</nav>

      <section className="flex flex-col items-start gap-[13px] rounded-2xl bg-warm p-[18px] lg:flex-row lg:items-center lg:gap-[34px] lg:rounded-[20px] lg:p-8">
        <div className="contents lg:flex lg:w-[660px] lg:min-w-0 lg:flex-col lg:items-start lg:gap-3.5">
          <Monogram letter={c.letter} tone={c.tone} className="size-[62px] text-[27.9px]/[39px] lg:size-[78px] lg:text-[35.1px]/[49px]" />
          <h1 className="font-display text-[30px]/[42px] font-bold text-navy lg:text-[42px]/[59px]">{c.name}</h1>
          <p className="text-[14px]/[20px] text-muted lg:max-w-[620px] lg:text-[17px]/[24px]">{c.tagline}</p>
          <ButtonLink href="#vakansiyalar" className="order-1 w-full lg:order-none lg:w-[210px]">Açıq vakansiyalara bax</ButtonLink>
        </div>
        <OfficePhoto priority sizes="(min-width: 1200px) 536px, 100vw" className="h-[170px] w-full rounded-xl md:h-[283.4px] lg:h-[290px] lg:w-[536px] lg:rounded-[15px]" />
      </section>

      <div className="flex flex-col rounded-[14px] border border-line bg-white p-[18px] max-lg:gap-3 lg:flex-row lg:items-start lg:gap-6 lg:border-0 lg:bg-transparent lg:p-0">
        <section className="flex flex-col gap-3 lg:min-w-0 lg:flex-1 lg:gap-4 lg:rounded-2xl lg:border lg:border-line lg:bg-white lg:p-[26px]">
          <h2 className="font-display text-[20px]/[28px] font-bold lg:text-[24px]/[34px]">Şirkət haqqında</h2>
          <p className="text-[14px]/[20px] text-muted lg:hidden">{c.about}</p>
          <p className="hidden text-[15px]/[21px] text-muted lg:block">{c.about}</p>
        </section>
        <div className="lg:hidden"><Divider /></div>
        <dl className="flex flex-col gap-3 lg:w-[422px] lg:shrink-0 lg:gap-3.5 lg:rounded-2xl lg:border lg:border-line lg:bg-white lg:p-6">
          <Fact label="Fəaliyyət sahəsi" value={c.sector} />
          <Fact label="Komanda" value={c.teamPeople} />
          <Fact label="Məkan" value={c.place} />
          {c.website && <div className="hidden lg:block"><Fact label="Vebsayt" value={c.website} /></div>}
        </dl>
      </div>

      <h2 id="vakansiyalar" className="scroll-mt-20 font-display text-[20px]/[28px] font-bold lg:text-[30px]/[42px]">Açıq vakansiyalar</h2>
      {!open.length && <p className="text-[14px]/[20px] text-muted">Hazırda açıq vakansiya yoxdur.</p>}
      <ul className="grid gap-4 md:grid-cols-[repeat(auto-fill,354px)] lg:hidden">
        {open.map((j) => <li key={j.slug} className="flex"><VacancyCard job={j} /></li>)}
      </ul>
      <ul className="hidden flex-col gap-6 lg:flex">
        {open.map((j) => <li key={j.slug}><VacancyRow job={j} /></li>)}
      </ul>
    </div>
  );
}
