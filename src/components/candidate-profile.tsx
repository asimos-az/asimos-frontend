"use client";

import { useState } from "react";
import type { Candidate } from "@/lib/data";
import { Status } from "./panel-ui";
import { Button, Divider, Fact } from "./ui";

const flow: Candidate["status"][] = ["Yeni", "Baxıldı", "Müsahibə", "Gözləmədə"];

export function CandidateProfile({ candidate: c }: { candidate: Candidate }) {
  const [status, setStatus] = useState(c.status);
  const [rejected, setRejected] = useState(false);
  const [noFile, setNoFile] = useState(false);
  const h = "font-display text-[18px]/[25px] font-bold";
  const set = (s: Candidate["status"]) => {
    setStatus(s);
    setRejected(false);
  };
  const openCv = () => setNoFile(true); // TODO: fayl yaddaşı qoşulanda CV yeni pəncərədə açılacaq.
  const line = rejected ? "Uyğun deyil" : status === "Yeni" ? "Yeni müraciət" : status;
  return (
    <section className="flex flex-col items-start gap-[15px] rounded-[14px] border border-line bg-white p-[18px] lg:gap-[18px] lg:rounded-2xl lg:p-[26px]">
      <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between">
        <div className="contents lg:flex lg:items-center lg:gap-4">
          <span aria-hidden className="flex size-[62px] shrink-0 items-center justify-center rounded-full bg-sky text-[20px]/[28px] font-bold text-blue lg:size-[68px]">{c.initials}</span>
          <div className="contents lg:flex lg:flex-col lg:gap-1.5">
            <h2 className="font-display text-[24px]/[34px] font-bold">{c.name}</h2>
            <p className="text-[13px]/[18px] text-muted lg:hidden">{`${c.role} · ${c.date}`}</p>
            <p aria-live="polite" className="hidden text-[13px]/[18px] text-muted lg:block">{`${c.date} · ${line}`}</p>
          </div>
        </div>
        <span className="lg:hidden"><Status value={status} /></span>
        <Button className="hidden w-40 lg:inline-flex" onClick={() => set(flow[(flow.indexOf(status) + 1) % flow.length])}>Statusu dəyiş</Button>
      </div>
      <Divider />
      <div className="contents lg:hidden">
        <p className="text-[12px]/[17px] font-medium text-muted">E-poçt</p>
        <p className="text-[14px]/[20px] font-semibold">{c.email}</p>
        <p className="text-[12px]/[17px] font-medium text-muted">Telefon</p>
        <p className="text-[14px]/[20px] font-semibold">{c.phone}</p>
      </div>
      <dl className="hidden lg:contents">
        <Fact label="E-poçt" value={c.email} />
        <Fact label="Telefon" value={c.phone} />
      </dl>
      <Divider />
      <h3 className={h}>CV faylı</h3>
      <div className="contents lg:flex lg:w-full lg:items-center lg:justify-between lg:rounded-[10px] lg:bg-gray lg:p-4">
        <p className="text-[13px]/[18px] text-muted lg:text-[14px]/[20px] lg:font-semibold lg:text-ink">{c.file}</p>
        <Button variant="secondary" className="w-full lg:w-[130px]" onClick={openCv}>CV-ni aç</Button>
      </div>
      {noFile && <p role="status" className="text-[13px]/[18px] text-muted">Demo rejimində CV faylı yoxdur.</p>}
      <h3 className={h}>Motivasiya məktubu</h3>
      <p className="text-[14px]/[20px] text-muted lg:hidden">{c.letterShort}</p>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">{c.letter}</p>
      <div className="flex w-full flex-col gap-[15px] lg:flex-row lg:gap-3">
        <Button className="w-full lg:w-[200px]" onClick={() => set("Müsahibə")}>Müsahibəyə dəvət et</Button>
        <Button variant="secondary" className="w-full lg:w-[140px]" aria-pressed={rejected} onClick={() => setRejected(true)}>Uyğun deyil</Button>
      </div>
    </section>
  );
}
