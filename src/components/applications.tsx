"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate, formatNumber } from "@/lib/format";
import { applicationStatusLabel, getApplications, useLoad, type Application } from "@/lib/session";
import { SearchField } from "./company-directory";
import { LoadError, Loading } from "./load-state";
import { ProfileNeeded, usePanel } from "./panel-context";
import { CvEntry, Kpi, PanelPage, Status, Table } from "./panel-ui";
import { FilterSelect } from "./post-manager";
import { Button, ButtonLink, PageTitle } from "./ui";

const toRow = (a: Application) => ({ id: a.id, name: `${a.name} ${a.surname}`, role: a.job.title, date: formatDate(a.createdAt), status: applicationStatusLabel[a.status], file: a.cvName });
type Row = ReturnType<typeof toRow>;
/** Excel "=", "+", "-", "@" ilə başlayan xananı düstur sayır; namizədin yazdığı mətn düstur ola bilməz. */
const csvCell = (x: string) => `"${(/^[=+\-@\t\r]/.test(x) ? `'${x}` : x).replaceAll('"', '""')}"`;

function exportCsv(list: Row[]) {
  const rows = [["Namizəd", "Vakansiya", "Tarix", "Status", "CV"], ...list.map((c) => [c.name, c.role, c.date, c.status, c.file])];
  const csv = "\uFEFF" + rows.map((r) => r.map(csvCell).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "muracietler.csv" });
  a.click();
  URL.revokeObjectURL(url);
}

export function Applications() {
  const { company } = usePanel();
  const { data, error, reload } = useLoad(company ? "applications" : "applications:none", async () => (company ? getApplications() : { items: [], total: 0 }));
  const candidates = (data?.items ?? []).map(toRow);
  const unique = (key: "role" | "status") => [...new Set(candidates.map((c) => c[key]))];
  const count = (status: string) => formatNumber(candidates.filter((c) => c.status === status).length);
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const q = query.trim().toLocaleLowerCase("az");
  const list = candidates.filter((c) => (!role || c.role === role) && (!status || c.status === status) && c.name.toLocaleLowerCase("az").includes(q));
  const half = "flex flex-1 lg:w-[216px] lg:flex-none";
  return (
    <PanelPage>
      <div className="flex items-center justify-between">
        <PageTitle>Müraciətlər</PageTitle>
        <p className="hidden text-[14px]/[20px] text-muted lg:block">Namizədləri nəzərdən keçir və statusunu idarə et.</p>
        <Button variant="secondary" className="hidden w-[130px] lg:inline-flex" onClick={() => exportCsv(list)}>İxrac et</Button>
      </div>
      <ProfileNeeded />
      <CvEntry title="CV-ləri təhlil edin" text="Hər tələb üzrə sübutları və çatışmayan məlumatı görün." href="/panel/cv-analiz" action="CV analiz mərkəzi" />
      <p className="text-[13px]/[18px] text-muted lg:hidden">Namizədləri nəzərdən keçir.</p>
      <div className="hidden grid-cols-4 gap-4 lg:grid">
        <Kpi label="Yeni" value={count("Yeni")} note="Baxılmayıb" />
        <Kpi label="Baxıldı" value={count("Baxıldı")} note="Nəzərdən keçirilib" />
        <Kpi label="Müsahibə" value={count("Müsahibə")} note="Planlaşdırılıb" />
        <Kpi label="Ümumi" value={formatNumber(data?.total ?? 0)} note="Bütün müraciətlər" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 lg:hidden">
        {[["Yeni", count("Yeni")], ["Ümumi", formatNumber(data?.total ?? 0)]].map(([label, value]) => (
          <div key={label} className="flex flex-col gap-2 rounded-xl border border-line bg-white p-3.5">
            <p className="text-[12px]/[17px] font-medium text-muted">{label}</p>
            <p className="font-display text-[28px]/[39px] font-bold text-navy">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-3">
        <SearchField value={query} onChange={setQuery} placeholder="Namizəd adı ilə axtar" className="flex-none lg:w-[650px] lg:flex-initial lg:shrink" />
        <div className="flex gap-2 lg:contents">
          <FilterSelect label="Vakansiya" value={role} options={unique("role")} onChange={setRole} className={half} />
          <FilterSelect label="Status" value={status} options={unique("status")} onChange={setStatus} className={half} />
        </div>
      </div>
      {error && <LoadError message={error} onRetry={reload} />}
      {!data && !error && <Loading />}
      {list.length > 0 && <Table
        head={["Namizəd", "Vakansiya", "Tarix", "Status", "CV"]}
        columns="300fr 295fr 165fr 160fr 162fr"
        rows={list.map((c) => ({
          key: c.id,
          cells: [
            <Link key="n" href={`/panel/muracietler/${c.id}`} className="truncate font-semibold text-ink hover:text-blue">{c.name}</Link>,
            <span key="r" className="truncate">{c.role}</span>,
            c.date,
            <Status key="s" value={c.status} />,
            <Link key="c" href={`/panel/muracietler/${c.id}`} aria-label={`${c.name} — CV`} className="font-semibold text-blue">CV</Link>,
          ],
        }))}
      />}
      {list.map((c) => (
        <article key={c.id} className="flex flex-col items-start gap-[9px] rounded-[14px] border border-line bg-white p-4 lg:hidden">
          <div className="flex w-full items-center justify-between">
            <h2 className="text-[16px]/[22px] font-semibold">{c.name}</h2>
            <Status value={c.status} />
          </div>
          <p className="text-[13px]/[18px] font-medium text-muted">{c.role}</p>
          <p className="text-[12px]/[17px] text-muted">{c.date}</p>
          <ButtonLink href={`/panel/muracietler/${c.id}`} variant="secondary" className="w-full">Namizədə bax</ButtonLink>
        </article>
      ))}
      {data && list.length === 0 && <p className="text-[14px]/[20px] text-muted">{candidates.length ? "Uyğun müraciət tapılmadı." : "Hələ müraciət yoxdur. Namizədlər müraciət etdikcə burada görünəcək."}</p>}
    </PanelPage>
  );
}
