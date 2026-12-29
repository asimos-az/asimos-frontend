"use client";

import { useState } from "react";
import { getOwnJobs, jobStatusLabel, useLoad } from "@/lib/session";
import { SearchField } from "./company-directory";
import { LoadError, Loading } from "./load-state";
import { ProfileNeeded, usePanel } from "./panel-context";
import { PanelPage } from "./panel-ui";
import { PostCard, PostTable } from "./post-list";
import { ButtonLink, Chip, PageTitle } from "./ui";

type Filter = (typeof jobStatusLabel)[keyof typeof jobStatusLabel] | "Hamısı";
const filters: Filter[] = ["Hamısı", "Aktiv", "Gözləmədə", "Bağlı"];

export function PostManager() {
  const { company } = usePanel();
  const { data: posts, error, reload } = useLoad(company ? "posts" : "posts:none", async () => (company ? getOwnJobs() : []));
  const [filter, setFilter] = useState<Filter>("Hamısı");
  const [query, setQuery] = useState("");
  const q = query.trim().toLocaleLowerCase("az");
  const list = (posts ?? []).filter((p) => (filter === "Hamısı" || jobStatusLabel[p.status] === filter) && p.title.toLocaleLowerCase("az").includes(q));
  return (
    <PanelPage>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <PageTitle>Vakansiyalarım</PageTitle>
        <p className="text-[13px]/[18px] text-muted lg:hidden">Elanların statusunu və müraciətləri idarə et.</p>
        <ButtonLink href="/panel/vakansiyalar/yeni" className="w-full lg:w-[190px]">+ Yeni vakansiya</ButtonLink>
      </div>
      <ProfileNeeded />
      <div role="group" aria-label="Status" className="flex gap-1.5 lg:gap-2.5">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className="rounded-full">
            <Chip active={filter === f}><span>{f}{posts && <span className="hidden lg:inline"> ({f === "Hamısı" ? posts.length : posts.filter((p) => jobStatusLabel[p.status] === f).length})</span>}</span></Chip>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2.5">
        <SearchField value={query} onChange={setQuery} placeholder="Vakansiya adı ilə axtar" />
        <FilterSelect label="Status" value={filter === "Hamısı" ? "" : filter} options={["Aktiv", "Gözləmədə", "Bağlı"]} onChange={(v) => setFilter((v || "Hamısı") as Filter)} className="hidden w-[228px] lg:flex" />
      </div>
      {error ? <LoadError message={error} onRetry={reload} /> : !posts ? <Loading /> : (
        <>
          {list.length > 0 && <PostTable items={list} />}
          {list.map((p) => <PostCard key={p.id} job={p} />)}
          {company && !posts.length && <p className="text-[14px]/[20px] text-muted">Hələ vakansiya yoxdur. İlk elanını yerləşdir.</p>}
          <p aria-live="polite" className="hidden text-[13px]/[18px] text-muted lg:block">{list.length} nəticə göstərilir</p>
        </>
      )}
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
