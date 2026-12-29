import Link from "next/link";
import type { Job } from "@/lib/api";
import { SaveButton } from "./save-button";
import { ButtonLink, Chip, cx, Icon, Monogram } from "./ui";

export function VacancyCard({ job, sample }: { job: Job; sample?: boolean }) {
  return (
    <article className="relative flex w-full min-w-0 flex-col items-start gap-3.5 rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-[0_6px_24px_rgb(23_45_92/0.08)]">
      <div className="flex w-full items-center justify-between gap-2.5">
        <div className="flex items-center gap-3">
          <Monogram letter={job.letter} tone={job.tone} className="size-[46px] text-[20.7px]/[29px]" />
          <div className="flex flex-col gap-0.5">
            <p className="text-[13px]/[18px] font-semibold">{job.company}</p>
            <p className="text-[12px]/[17px] text-muted">{job.posted}</p>
          </div>
        </div>
        <div className="relative z-10 flex">
          <SaveButton slug={job.slug} title={job.title} sample={sample} />
        </div>
      </div>
      <h3 className="w-full font-display text-[19px]/[27px] font-bold">
        <Link href={`/vakansiyalar/${job.slug}`} className="after:absolute after:inset-0 after:rounded-2xl">{job.title}</Link>
      </h3>
      <p className="text-[18px]/[25px] font-bold text-blue">{job.salary}</p>
      <p className="flex items-center gap-[5px] text-[12px]/[17px] font-medium text-muted">
        <Icon name="location" size={16} />
        <span>{[job.place, job.distance].filter(Boolean).join(" · ")}</span>
      </p>
      <div className="flex gap-[7px]">
        <Chip>{job.mode}</Chip>
        <Chip>{job.experience}</Chip>
      </div>
    </article>
  );
}

/** Söhbət daxilində nəticə kartı. */
export function ChatVacancyCard({ job, why }: { job: Job; why?: string }) {
  const tag = "inline-flex h-[27px] items-center rounded-[7px] px-2 text-[12px]/[17px] font-medium";
  return (
    <article className="flex w-full min-w-0 flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[15px]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-[9px]">
          <Monogram letter={job.letter} tone={job.tone} className="size-[38px] rounded-[9px]! text-[18px]/[26px]" />
          <div className="flex flex-col gap-0.5">
            <p className="text-[13px]/[19px] font-semibold">{job.company}</p>
            <p className="text-[11px]/[16px] text-muted">{job.posted}</p>
          </div>
        </div>
        <SaveButton slug={job.slug} title={job.title} kind="box" />
      </div>
      <h3 className="font-display text-[20px]/[29px] font-bold">{job.title}</h3>
      <p className="text-[18px]/[26px] font-bold text-blue">{job.salary}</p>
      <p className="flex items-center gap-1.5 text-[12px]/[17px] font-medium text-muted">
        <Icon name="location" size={16} />
        <span>{[job.place, job.distance].filter(Boolean).join(" · ")}</span>
      </p>
      <div className="flex gap-1.5">
        <span className={cx(tag, "bg-sky text-blue")}>{job.mode}</span>
        <span className={cx(tag, "bg-gray text-muted")}>{job.experience}</span>
      </div>
      {why && <p className="rounded-lg bg-warm p-[9px] text-[12px]/[17px] font-medium text-navy">{why}</p>}
      <ButtonLink href={`/vakansiyalar/${job.slug}`} variant="chat" size="sm" className="h-[42px]">Elana bax</ButtonLink>
    </article>
  );
}

/** Şirkət səhifəsində sətir görünüşü. */
export function VacancyRow({ job }: { job: Job }) {
  return (
    <article className="relative flex w-full items-center gap-5 rounded-[14px] border border-line bg-white p-[18px]">
      <Monogram letter={job.letter} tone={job.tone} className="size-14 text-[25.2px]/[35px]" />
      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
        <h3 className="font-display text-[19px]/[27px] font-bold">
          <Link href={`/vakansiyalar/${job.slug}`} className="after:absolute after:inset-0">{job.title}</Link>
        </h3>
        <p className="text-[13px]/[18px] font-medium whitespace-pre-wrap text-muted">{[job.company, job.place, job.distance].filter(Boolean).join("  ·  ")}</p>
        <div className="flex gap-2">
          <Chip>{job.mode}</Chip>
          <Chip>{job.experience}</Chip>
        </div>
      </div>
      <div className="mr-[38px] flex w-[190px] shrink-0 flex-col items-end gap-2.5">
        <p className="text-[16px]/[22px] font-bold text-blue">{job.salary}</p>
        <p className="text-[12px]/[17px] text-muted">{job.posted}</p>
        <div className="relative z-10 flex"><SaveButton slug={job.slug} title={job.title} size={20} /></div>
      </div>
    </article>
  );
}
