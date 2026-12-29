"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { errorText } from "@/lib/api";
import { formatDate } from "@/lib/format";
import { applicationStatusLabel, me, useLoad, type Application, type ApplicationStatus } from "@/lib/session";
import { LoadError, Loading } from "./load-state";
import { CvEntry, PanelPage, Status } from "./panel-ui";
import { Button, Divider, Fact, PageTitle } from "./ui";

const flow: ApplicationStatus[] = ["new", "viewed", "interview", "waiting"];

export function CandidateView() {
  const { id } = useParams<{ id: string }>();
  const { data: a, error, reload, setData } = useLoad(`application:${id}`, () => me<Application>(`/applications/${id}`));
  const isNew = a?.status === "new";
  // Açılan yeni müraciət "Baxıldı" sayılır.
  useEffect(() => {
    if (isNew) void me(`/applications/${id}`, "PATCH", { status: "viewed" }).catch(() => {});
  }, [id, isNew]);
  return (
    <PanelPage>
      <Link href="/panel/muracietler" className="self-start text-[13px]/[18px] font-semibold text-blue">← Müraciətlərə qayıt</Link>
      <PageTitle><span className="lg:hidden">Namizəd detalları</span><span className="hidden lg:inline">{a ? `${a.name} ${a.surname}` : "Namizəd detalları"}</span></PageTitle>
      {a && <p className="hidden text-[14px]/[20px] text-muted lg:block">{a.job.title} vakansiyasına müraciət</p>}
      <CvEntry title="Vakansiya tələbləri ilə müqayisə" text="CV-də təsdiqlənən, fərqli və qeyri-müəyyən tələbləri nəzərdən keçirin." href="/panel/cv-analiz" action="CV analiz nəticəsi" />
      {error ? <LoadError message={error} onRetry={reload} /> : a ? <CandidateProfile application={a} onChange={setData} /> : <Loading />}
    </PanelPage>
  );
}

function CandidateProfile({ application: a, onChange }: { application: Application; onChange: (a: Application) => void }) {
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState("");
  const h = "font-display text-[18px]/[25px] font-bold";
  const name = `${a.name} ${a.surname}`;
  const status = applicationStatusLabel[a.status];
  const date = formatDate(a.createdAt);
  const run = async (task: () => Promise<void>) => {
    setBusy(true);
    setProblem("");
    try {
      await task();
    } catch (e) {
      setProblem(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  const set = (next: ApplicationStatus) => run(async () => onChange(await me<Application>(`/applications/${a.id}`, "PATCH", { status: next })));
  // Link 60 saniyəlikdir və faylı endirir, səhifə dəyişmir.
  const openCv = () => run(async () => location.assign((await me<{ url: string }>(`/applications/${a.id}/cv`)).url));
  return (
    <section className="flex flex-col items-start gap-[15px] rounded-[14px] border border-line bg-white p-[18px] lg:gap-[18px] lg:rounded-2xl lg:p-[26px]">
      <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between">
        <div className="contents lg:flex lg:items-center lg:gap-4">
          <span aria-hidden className="flex size-[62px] shrink-0 items-center justify-center rounded-full bg-sky text-[20px]/[28px] font-bold text-blue lg:size-[68px]">{(a.name[0] + a.surname[0]).toLocaleUpperCase("az")}</span>
          <div className="contents lg:flex lg:flex-col lg:gap-1.5">
            <h2 className="font-display text-[24px]/[34px] font-bold break-words">{name}</h2>
            <p className="text-[13px]/[18px] text-muted lg:hidden">{`${a.job.title} · ${date}`}</p>
            <p aria-live="polite" className="hidden text-[13px]/[18px] text-muted lg:block">{`${date} · ${a.status === "new" ? "Yeni müraciət" : status}`}</p>
          </div>
        </div>
        <span className="lg:hidden"><Status value={status} /></span>
        <Button disabled={busy} className="hidden w-40 lg:inline-flex" onClick={() => set(flow[(flow.indexOf(a.status) + 1) % flow.length])}>Statusu dəyiş</Button>
      </div>
      <Divider />
      <div className="contents lg:hidden">
        <p className="text-[12px]/[17px] font-medium text-muted">E-poçt</p>
        <p className="text-[14px]/[20px] font-semibold">{a.email}</p>
        <p className="text-[12px]/[17px] font-medium text-muted">Telefon</p>
        <p className="text-[14px]/[20px] font-semibold">{a.phone}</p>
      </div>
      <dl className="hidden lg:contents">
        <Fact label="E-poçt" value={a.email} />
        <Fact label="Telefon" value={a.phone} />
      </dl>
      <Divider />
      <h3 className={h}>CV faylı</h3>
      <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between lg:rounded-[10px] lg:bg-gray lg:p-4">
        <p className="min-w-0 break-all text-[13px]/[18px] text-muted lg:text-[14px]/[20px] lg:font-semibold lg:text-ink">{a.cvName}</p>
        <Button variant="secondary" disabled={busy} className="w-full lg:w-[130px]" onClick={openCv}>CV-ni aç</Button>
      </div>
      {problem && <p role="alert" className="text-[13px]/[18px] text-danger">{problem}</p>}
      <h3 className={h}>Motivasiya məktubu</h3>
      <p className="max-w-full text-[14px]/[20px] break-words whitespace-pre-line text-muted">{a.letter || "Namizəd motivasiya məktubu əlavə etməyib."}</p>
      <div className="flex w-full flex-col gap-[15px] lg:flex-row lg:gap-3">
        <Button disabled={busy} className="w-full lg:w-[200px]" onClick={() => set("interview")}>Müsahibəyə dəvət et</Button>
        <Button variant="secondary" className="w-full lg:w-[140px]" disabled={busy} aria-pressed={a.status === "rejected"} onClick={() => set("rejected")}>Uyğun deyil</Button>
      </div>
    </section>
  );
}
