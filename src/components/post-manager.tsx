"use client";

import { useState } from "react";
import { posts, type PostStatus } from "@/lib/data";
import { SearchField } from "./company-directory";
import { PanelPage, Status } from "./panel-ui";
import { PostTable } from "./post-list";
import { ButtonLink, Chip, PageTitle } from "./ui";

type Filter = PostStatus | "Hamısı";
const filters: { value: Filter; count: number }[] = [
  { value: "Hamısı", count: 12 },
  { value: "Aktiv", count: 8 },
  { value: "Gözləmədə", count: 2 },
  { value: "Bağlı", count: 2 },
];

export function PostManager() {
  const [filter, setFilter] = useState<Filter>("Hamısı");
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase("az");
  const list = posts.filter((p) => (filter === "Hamısı" || p.status === filter) && p.title.toLocaleLowerCase("az").includes(q));
  return (
    <PanelPage>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <PageTitle>Vakansiyalarım</PageTitle>
        <p className="text-[13px]/[18px] text-muted lg:hidden">Elanların statusunu və müraciətləri idarə et.</p>
        <ButtonLink href="/panel/vakansiyalar/yeni" className="w-full lg:w-[190px]">+ Yeni vakansiya</ButtonLink>
      </div>
      <div role="group" aria-label="Status" className="flex gap-1.5 lg:gap-2.5">
        {filters.map((f) => (
          <button key={f.value} type="button" aria-pressed={filter === f.value} onClick={() => setFilter(f.value)} className="rounded-full">
            <Chip active={filter === f.value}><span>{f.value}<span className="hidden lg:inline"> ({f.count})</span></span></Chip>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2.5">
        <SearchField value={query} onChange={setQuery} placeholder="Vakansiya adı ilə axtar" />
        <FilterSelect label="Status" value={filter === "Hamısı" ? "" : filter} options={["Aktiv", "Gözləmədə", "Bağlı"]} onChange={(v) => setFilter((v || "Hamısı") as Filter)} className="hidden w-[228px] lg:flex" />
      </div>
      <PostTable items={list} />
      {list.map((p) => (
        <article key={p.title} className="flex flex-col items-start gap-2.5 rounded-[14px] border border-line bg-white p-4 lg:hidden">
          <div className="flex w-full items-center justify-between">
            <h2 className="font-display text-[17px]/[24px] font-bold">{p.title}</h2>
            <Status value={p.status} />
          </div>
          <p className="flex gap-[15px] text-[13px]/[18px] font-medium text-muted"><span>{p.applications} müraciət</span><span>{p.views} baxış</span></p>
          <ButtonLink href={p.status === "Bağlı" ? "/panel/vakansiyalar/yeni/onizleme" : "/panel/vakansiyalar/yeni"} variant="secondary" className="w-full">{p.status === "Bağlı" ? "Elana bax" : "Redaktə et"}</ButtonLink>
        </article>
      ))}
      <p aria-live="polite" className="hidden text-[13px]/[18px] text-muted lg:block">{list.length} nəticə göstərilir</p>
    </PanelPage>
  );
}

export function FilterSelect({ label, value, options, onChange, className }: { label: string; value: string; options: string[]; onChange: (v: string) => void; className: string }) {
  return (
    <label className={`relative h-[46px] items-center justify-center rounded-[10px] border border-line bg-white px-3 text-[14px] leading-none font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue ${className}`}>
      <span className="sr-only">{label} üzrə süz</span>
      <select value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 h-full w-full opacity-0">
        <option value="">Hamısı</option>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
      <span aria-hidden className="truncate whitespace-pre">{value || label}<span className="hidden lg:inline">{"  ⌄"}</span></span>
    </label>
  );
}
