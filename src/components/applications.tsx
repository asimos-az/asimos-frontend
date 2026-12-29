"use client";

import Link from "next/link";
import { useState } from "react";
import { candidates, type Candidate } from "@/lib/data";
import { SearchField } from "./company-directory";
import { CvEntry, Kpi, PanelPage, Status, Table } from "./panel-ui";
import { FilterSelect } from "./post-manager";
import { Button, ButtonLink, cx, PageTitle } from "./ui";

const unique = (key: "role" | "status") => [...new Set(candidates.map((c) => c[key]))];

function exportCsv(list: Candidate[]) {
  const rows = [["Namizəd", "Vakansiya", "Tarix", "Status", "CV"], ...list.map((c) => [c.name, c.role, c.date, c.status, c.file])];
  const csv = "\uFEFF" + rows.map((r) => r.map((x) => `"${x.replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "muracietler.csv" });
  a.click();
  URL.revokeObjectURL(url);
}

export function Applications() {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const q = query.trim().toLocaleLowerCase("az");
  const list = candidates.filter((c) => (!role || c.role === role) && (!status || c.status === status) && c.name.toLocaleLowerCase("az").includes(q));
  const filtered = !!(q || role || status);
  const half = "flex flex-1 lg:w-[216px] lg:flex-none";
  return (
    <PanelPage>
      <div className="flex items-center justify-between">
        <PageTitle>Müraciətlər</PageTitle>
        <p className="hidden text-[14px]/[20px] text-muted lg:block">Namizədləri nəzərdən keçir və statusunu idarə et.</p>
        <Button variant="secondary" className="hidden w-[130px] lg:inline-flex" onClick={() => exportCsv(list)}>İxrac et</Button>
      </div>
      <CvEntry title="CV-ləri təhlil edin" text="Hər tələb üzrə sübutları və çatışmayan məlumatı görün." href="/panel/cv-analiz" action="CV analiz mərkəzi" />
      <p className="text-[13px]/[18px] text-muted lg:hidden">Namizədləri nəzərdən keçir.</p>
      <div className="hidden grid-cols-4 gap-4 lg:grid">
        <Kpi label="Yeni" value="24" note="Baxılmayıb" />
        <Kpi label="Baxıldı" value="56" note="Nəzərdən keçirilib" />
        <Kpi label="Müsahibə" value="12" note="Planlaşdırılıb" />
        <Kpi label="Ümumi" value="128" note="Bütün müraciətlər" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 lg:hidden">
        {[["Yeni", "24"], ["Ümumi", "128"]].map(([label, value]) => (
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
      <Table
        head={["Namizəd", "Vakansiya", "Tarix", "Status", "CV"]}
        columns="300fr 295fr 165fr 160fr 162fr"
        rows={list.map((c) => ({
          key: c.id,
          cells: [
            <Link key="n" href={`/panel/muracietler/${c.id}`} className="font-semibold text-ink hover:text-blue">{c.name}</Link>,
            c.role,
            c.date,
            <Status key="s" value={c.status} />,
            <Link key="c" href={`/panel/muracietler/${c.id}`} aria-label={`${c.name} — CV`} className="font-semibold text-blue">CV</Link>,
          ],
        }))}
      />
      {list.map((c, i) => (
        <article key={c.id} className={cx("flex flex-col items-start gap-[9px] rounded-[14px] border border-line bg-white p-4 lg:hidden", !filtered && i > 3 && "hidden")}>
          <div className="flex w-full items-center justify-between">
            <h2 className="text-[16px]/[22px] font-semibold">{c.name}</h2>
            <Status value={c.status} />
          </div>
          <p className="text-[13px]/[18px] font-medium text-muted">{c.role}</p>
          <p className="text-[12px]/[17px] text-muted">{c.date}</p>
          <ButtonLink href={`/panel/muracietler/${c.id}`} variant="secondary" className="w-full">Namizədə bax</ButtonLink>
        </article>
      ))}
      {list.length === 0 && <p className="text-[14px]/[20px] text-muted">Uyğun müraciət tapılmadı.</p>}
    </PanelPage>
  );
}
