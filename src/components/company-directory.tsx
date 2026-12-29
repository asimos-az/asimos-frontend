"use client";

import { useState } from "react";
import type { Company } from "@/lib/api";
import { Button, ButtonLink, cx, Divider, Icon, Monogram } from "./ui";

export function CompanyDirectory({ companies }: { companies: Company[] }) {
  const sectors = [...new Set(companies.map((c) => c.sector))];
  const [query, setQuery] = useState("");
  const [sector, setSector] = useState("");
  const q = query.trim().toLocaleLowerCase("az");
  const list = companies.filter((c) => (!sector || c.sector === sector) && `${c.name} ${c.sector}`.toLocaleLowerCase("az").includes(q));
  return (
    <div className="flex flex-col gap-3.5 p-[18px] lg:gap-6 lg:px-[72px] lg:pt-[34px] lg:pb-[72px]">
      <h1 className="font-display text-[28px]/[39px] font-bold lg:text-[30px]/[42px]">Şirkətləri kəşf et</h1>
      <p className="text-[13px]/[18px] text-muted lg:text-[14px]/[20px]">İş imkanları təklif edən komandaları tanı.</p>
      <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-3">
        <SearchField value={query} onChange={setQuery} placeholder="Şirkət adı və ya fəaliyyət sahəsi" />
        <Button type="submit" className="hidden w-[234px] lg:inline-flex">Axtar</Button>
      </form>
      <div className="flex items-center justify-between">
        <h2 aria-live="polite" className="text-[16px]/[22px] font-semibold lg:font-display lg:text-[22px]/[31px] lg:font-bold">{list.length} şirkət</h2>
        <label className="relative flex h-[46px] w-[105px] items-center justify-center rounded-[10px] border border-line bg-white px-3 text-[14px] leading-none font-semibold focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-blue lg:w-[170px]">
          <span className="sr-only">Sahə üzrə süz</span>
          <select value={sector} onChange={(e) => setSector(e.target.value)} className="absolute inset-0 h-full w-full opacity-0">
            <option value="">Bütün sahələr</option>
            {sectors.map((s) => <option key={s}>{s}</option>)}
          </select>
          {sector ? <span aria-hidden className="truncate whitespace-pre">{sector}  ⌄</span> : (
            <span aria-hidden className="whitespace-pre"><span className="lg:hidden">Sahə  ⌄</span><span className="hidden lg:inline">Sahəyə görə  ⌄</span></span>
          )}
        </label>
      </div>
      <ul className="grid gap-3.5 md:grid-cols-[repeat(auto-fill,354px)] md:gap-x-4 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-6">
        {list.map((c) => (
          <li key={c.slug} className="flex flex-col gap-3 rounded-[14px] border border-line bg-white p-4 lg:gap-3.5 lg:rounded-2xl lg:p-6">
            <div className="flex items-center gap-3 lg:contents">
              <Monogram letter={c.letter} tone={c.tone} className="size-[54px] text-[24.3px]/[34px] lg:size-[66px] lg:text-[29.7px]/[42px]" />
              <div className="flex flex-col gap-1 lg:contents">
                <h3 className="text-[17px]/[24px] font-semibold lg:font-display lg:text-[23px]/[32px] lg:font-bold">{c.name}</h3>
                <p className="text-[12px]/[17px] text-muted lg:text-[13px]/[18px]">{c.place}</p>
              </div>
            </div>
            <p className="hidden text-[13px]/[18px] text-muted lg:block">{c.team}</p>
            <Divider />
            <div className="flex items-center justify-between">
              <p className="text-[13px]/[18px] font-semibold text-blue">{c.openJobs} açıq vakansiya</p>
              <ButtonLink href={`/sirketler/${c.slug}`} variant="secondary" className="w-[125px] lg:w-[140px]">Şirkətə bax</ButtonLink>
            </div>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="text-[14px]/[20px] text-muted">{companies.length ? "Axtarışa uyğun şirkət tapılmadı." : "Hələ qeydiyyatdan keçən şirkət yoxdur."}</p>}
    </div>
  );
}

export function SearchField({ value, onChange, placeholder, className }: { value: string; onChange: (v: string) => void; placeholder: string; className?: string }) {
  return (
    <label className={cx("flex h-[52px] min-w-0 flex-1 shrink-0 items-center gap-[11px] rounded-[10px] border border-line bg-white px-3.5 focus-within:border-blue", className)}>
      <Icon name="search" size={20} />
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} aria-label={placeholder} placeholder={placeholder} className="w-full min-w-0 text-[14px]/[20px] font-medium outline-none placeholder:text-muted placeholder:opacity-100" />
    </label>
  );
}
