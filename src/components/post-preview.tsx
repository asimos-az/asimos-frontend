"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { errorText } from "@/lib/api";
import { formatSalary, letterOf, toneOf } from "@/lib/format";
import { me, useLoad, type JobStatus, type OwnJob } from "@/lib/session";
import { LoadError, Loading } from "./load-state";
import { usePanel } from "./panel-context";
import { RichText } from "./rich-text";
import { Button, ButtonLink, Chip, Divider, Monogram } from "./ui";

export function PostPreview() {
  const id = useSearchParams().get("id") ?? "";
  const router = useRouter();
  const { company } = usePanel();
  const { data: job, error, reload } = useLoad(`job:${id}`, () => me<OwnJob>(`/jobs/${id}`));
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  if (error) return <LoadError message={error} onRetry={reload} />;
  if (!job || !company) return <Loading />;

  const setStatus = async (status: JobStatus) => {
    setBusy(true);
    setProblem("");
    try {
      await me(`/jobs/${id}`, "PATCH", { status });
      router.push("/panel/vakansiyalar");
    } catch (e) {
      const { fields } = e as { fields?: Record<string, string> };
      setProblem(fields && Object.keys(fields).length ? Object.values(fields).join(". ") : errorText(e));
    } finally {
      setBusy(false);
    }
  };
  const h = "font-display text-[20px]/[28px] font-bold";
  const text = "text-[14px]/[20px] text-muted lg:text-[15px]/[21px]";
  const wide = "w-full lg:w-[195px]";
  return (
    <>
      <article className="flex flex-col items-start gap-4 rounded-[14px] border border-line bg-white p-[18px] lg:rounded-2xl lg:p-7">
        <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between lg:gap-4">
          <div className="contents lg:flex lg:min-w-0 lg:items-center lg:gap-3.5">
            <Monogram letter={letterOf(company.name)} tone={toneOf(company.slug)} className="size-14 text-[25.2px]/[35px] lg:size-[62px] lg:text-[27.9px]/[39px]" />
            <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-1">
              <p className="text-[14px]/[20px] font-medium text-muted lg:font-normal">{company.name}</p>
              <h2 className="max-w-full font-display text-[27px]/[38px] font-bold break-words lg:text-[30px]/[42px]">{job.title}</h2>
            </div>
          </div>
          <p className="shrink-0 text-[21px]/[29px] font-bold text-blue lg:text-[20px]/[28px]">{formatSalary(job.salaryMin, job.salaryMax)}</p>
        </div>
        <div className="flex gap-1.5 lg:gap-2"><Chip>{job.mode}</Chip><Chip>{job.experience}</Chip></div>
        <Divider />
        <h3 className={h}>İş haqqında</h3>
        <RichText text={job.description || "Təsvir yazılmayıb."} className={text} />
        {job.requirements && <><h3 className={h}>Tələblər</h3><RichText text={job.requirements} className={text} /></>}
        <h3 className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">İş ünvanı</h3>
        <p className="text-[14px]/[20px] text-muted">{[job.address, job.district, job.city].filter(Boolean).join(", ") || "Ünvan yazılmayıb."}</p>
      </article>
      {problem && <p role="alert" className="text-[13px]/[18px] text-danger">{problem}</p>}
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:justify-between">
        {job.status === "active"
          ? <div className="flex flex-col gap-4 lg:flex-row lg:gap-3">
              <Button variant="secondary" disabled={busy} onClick={() => setStatus("closed")} className="w-full lg:w-40">Elanı bağla</Button>
              <ButtonLink href="/panel/vakansiyalar" className={wide}>Vakansiyalarıma qayıt</ButtonLink>
            </div>
          : <Button disabled={busy} onClick={() => setStatus("active")} className={wide}>{busy ? "Göndərilir…" : job.status === "closed" ? "Yenidən yayımla" : "Elanı yayımla"}</Button>}
        <ButtonLink href={`/panel/vakansiyalar/yeni?id=${id}`} variant="secondary" className="w-full lg:w-40">← Redaktə et</ButtonLink>
      </div>
    </>
  );
}
