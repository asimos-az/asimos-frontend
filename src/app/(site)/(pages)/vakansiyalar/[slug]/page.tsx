import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CityMap } from "@/components/city-map";
import { SaveButton } from "@/components/save-button";
import { ButtonLink, Chip, Divider, Fact, Monogram } from "@/components/ui";
import { findCompany, findJob, jobs, type Job } from "@/lib/data";

export const generateStaticParams = () => jobs.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/vakansiyalar/[slug]">): Promise<Metadata> {
  const job = findJob((await params).slug);
  return job ? { title: `${job.title} — ${job.company}`, description: job.about } : {};
}

export default async function JobPage({ params }: PageProps<"/vakansiyalar/[slug]">) {
  const job = findJob((await params).slug);
  if (!job) notFound();
  return (
    <>
      <Compact job={job} />
      <Wide job={job} />
    </>
  );
}

const applyHref = (job: Job) => `/vakansiyalar/${job.slug}/muraciet`;

/** Mobil və planşet (Figma M04 / T04) */
function Compact({ job }: { job: Job }) {
  const card = "flex w-full flex-col items-start gap-3 rounded-[14px] border border-line bg-white p-[18px]";
  return (
    <div className="flex flex-col items-start gap-4 p-[18px] lg:hidden">
      <Link href="/axtaris" className="text-[13px]/[18px] font-semibold text-blue">← Vakansiyalara qayıt</Link>
      <section className={card}>
        <div className="flex w-full items-center justify-between">
          <Monogram letter={job.letter} tone={job.tone} className="size-14 text-[25.2px]/[35px]" />
          <SaveButton slug={job.slug} title={job.title} size={24} />
        </div>
        <p className="text-[14px]/[20px] font-medium text-muted">{job.company}</p>
        <h1 className="font-display text-[28px]/[39px] font-bold">{job.title}</h1>
        <p className="text-[22px]/[31px] font-bold text-blue">{job.salary}</p>
        <p className="text-[13px]/[18px] text-muted">{`${job.place} · ${job.distance}`}</p>
        <div className="flex gap-[7px]"><Chip>{job.mode}</Chip><Chip>{job.experience}</Chip></div>
        <ButtonLink href={applyHref(job)} className="w-full">Müraciət et</ButtonLink>
      </section>
      <section className={card}>
        <h2 className="font-display text-[20px]/[28px] font-bold">İş haqqında</h2>
        <p className="text-[14px]/[20px] text-muted">{job.aboutShort}</p>
        <Divider />
        <h2 className="font-display text-[19px]/[27px] font-bold">Tələblər</h2>
        <ul className="contents">
          {job.requirementsShort.map((r) => <li key={r} className="text-[14px]/[20px] text-muted">{`• ${r}`}</li>)}
        </ul>
      </section>
      <CityMap className="h-[200px]" withMarkers={false} sizes="100vw" />
      <ButtonLink href={applyHref(job)} className="w-full">Müraciət et</ButtonLink>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <>
      <h2 className="font-display text-[20px]/[28px] font-bold">{title}</h2>
      <ul className="contents">
        {items.map((i) => <li key={i} className="text-[15px]/[21px] whitespace-pre-wrap text-muted">{`•  ${i}`}</li>)}
      </ul>
    </>
  );
}

/** Desktop (Figma 03) */
function Wide({ job }: { job: Job }) {
  const company = findCompany(job.companySlug);
  return (
    <div className="hidden flex-col gap-6 px-[72px] pt-7 pb-[72px] lg:flex">
      <nav aria-label="Yol" className="text-[13px]/[18px] font-medium whitespace-pre text-muted">
        <Link href="/axtaris" className="hover:text-blue">Vakansiyalar</Link>{`  /  ${job.category}  /  ${job.title}`}
      </nav>
      <section className="flex flex-col items-start gap-5 rounded-[18px] border border-line bg-white p-7">
        <div className="flex w-full items-center justify-between gap-5">
          <div className="flex items-center gap-4">
            <Monogram letter={job.letter} tone={job.tone} className="size-[68px] text-[30.6px]/[43px]" />
            <div className="flex flex-col gap-[5px]">
              <p className="text-[15px]/[21px] font-medium text-muted">{job.company}</p>
              <h1 className="font-display text-[37px]/[52px] font-bold">{job.title}</h1>
            </div>
          </div>
          <div className="flex gap-3">
            <SaveButton slug={job.slug} title={job.title} kind="text" />
            <ButtonLink href={applyHref(job)} className="w-[172px]">Müraciət et</ButtonLink>
          </div>
        </div>
        <div className="flex gap-3">
          <Chip>{job.mode}</Chip><Chip>{job.experience}</Chip>
          {job.mode !== "Tam ştat" && <Chip>Tam ştat</Chip>}
          <Chip>{job.posted}</Chip>
        </div>
        <div className="flex items-center gap-3.5">
          <p className="text-[26px]/[36px] font-bold text-blue">{job.salary}</p>
          <p className="text-[14px]/[20px] font-medium text-muted">{`${job.place} · ${job.distance}`}</p>
        </div>
      </section>
      <div className="flex items-start gap-6">
        <section className="flex min-w-0 flex-1 flex-col items-start gap-5 rounded-2xl border border-line bg-white p-7">
          <h2 className="font-display text-[24px]/[34px] font-bold">İş haqqında</h2>
          <p className="text-[16px]/[22px] text-muted">{job.about}</p>
          <Divider />
          <List title="Vəzifə öhdəlikləri" items={job.duties} />
          <Divider />
          <List title="Tələblər" items={job.requirements} />
          <Divider />
          <List title="Biz nə təklif edirik?" items={job.offers} />
          <ButtonLink href={applyHref(job)} className="w-[196px]">Müraciət et</ButtonLink>
        </section>
        <aside className="flex w-[422px] shrink-0 flex-col gap-[18px]">
          <section className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-white p-[22px]">
            <Monogram letter={job.letter} tone={job.tone} className="size-[58px] text-[26.1px]/[37px]" />
            <h2 className="font-display text-[22px]/[31px] font-bold">{job.company}</h2>
            <p className="text-[14px]/[20px] text-muted">{job.companyLine}</p>
            <dl className="contents">
              <Fact label="Sektor" value={company?.sector ?? "Texnologiya"} />
              <Fact label="Komanda" value={company?.team ?? "11–50 əməkdaş"} />
            </dl>
            {company && <ButtonLink href={`/sirketler/${company.slug}`} variant="secondary" className="w-full">Şirkətə bax</ButtonLink>}
          </section>
          <section className="flex flex-col items-start gap-3 rounded-2xl border border-line bg-white p-5">
            <h2 className="font-display text-[20px]/[28px] font-bold">İş yeri</h2>
            <p className="text-[14px]/[20px] text-muted">{`${job.place} · ${job.distance}`}</p>
            <CityMap className="h-[220px]" sizes="382px" />
            <ButtonLink href="/xerite" variant="secondary" className="w-full">Xəritədə bax</ButtonLink>
          </section>
        </aside>
      </div>
    </div>
  );
}
