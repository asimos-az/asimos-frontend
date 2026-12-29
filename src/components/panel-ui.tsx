import type { ReactNode } from "react";
import type { applicationStatusLabel, jobStatusLabel } from "@/lib/session";
import { ButtonLink, cx } from "./ui";

/** Panel səhifələrinin ümumi boşluqları. CV analiz səhifələrində desktop aralığı 20px-dir. */
export function PanelPage({ children, tight }: { children: ReactNode; tight?: boolean }) {
  return <div className={cx("flex flex-col gap-4 p-[18px] lg:px-8 lg:pt-[26px] lg:pb-8", tight ? "lg:gap-5" : "lg:gap-6")}>{children}</div>;
}

export function CvEntry({ title, text, href, action }: { title: string; text: string; href: string; action: string }) {
  return (
    <section className="flex flex-col gap-3.5 rounded-xl border border-line bg-sky p-3.5 md:flex-row md:items-center md:justify-between">
      <div className="contents md:flex md:flex-col md:gap-1">
        <h2 className="text-[16px]/[22px] font-semibold text-navy">{title}</h2>
        <p className="text-[13px]/[18px] text-muted">{text}</p>
      </div>
      <ButtonLink href={href} className="w-full md:w-[210px]">{action}</ButtonLink>
    </section>
  );
}

export function Kpi({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-3.5 lg:p-5">
      <p className="text-[12px]/[17px] font-medium text-muted lg:text-[13px]/[18px]">{label}</p>
      <p className="font-display text-[27px]/[38px] font-bold text-navy lg:text-[36px]/[50px] lg:font-extrabold">{value}</p>
      <p className="hidden text-[12px]/[17px] font-medium text-blue lg:block">{note}</p>
    </div>
  );
}

type StatusLabel = (typeof jobStatusLabel)[keyof typeof jobStatusLabel] | (typeof applicationStatusLabel)[keyof typeof applicationStatusLabel];
const statusTone: Record<StatusLabel, string> = {
  Aktiv: "bg-sky text-blue",
  Yeni: "bg-sky text-blue",
  Gözləmədə: "bg-peach text-orange",
  Bağlı: "bg-gray text-muted",
  Baxıldı: "bg-gray text-muted lg:text-blue",
  Müsahibə: "bg-gray text-muted lg:text-blue",
  "Uyğun deyil": "bg-danger-soft text-danger",
};

export function Status({ value }: { value: StatusLabel }) {
  return <span className={cx("inline-flex h-[27px] items-center rounded-full px-[9px] text-[11px]/[15px] font-medium whitespace-nowrap lg:h-[29px] lg:px-2.5 lg:text-[12px]/[17px]", statusTone[value])}>{value}</span>;
}

/** Desktop cədvəli: başlıq 54px, sətir 76px + 1px ayırıcı. */
export function Table({ head, columns, rows }: { head: string[]; columns: string; rows: { key: string; cells: ReactNode[] }[] }) {
  const grid = "grid items-center px-[18px]";
  return (
    <div role="table" className="hidden overflow-hidden rounded-[14px] border border-line bg-white lg:block">
      <div role="row" className={cx(grid, "h-[54px] bg-gray text-[12px]/[17px] font-semibold text-muted")} style={{ gridTemplateColumns: columns }}>
        {head.map((h) => <span role="columnheader" key={h}>{h}</span>)}
      </div>
      {rows.map((r) => (
        <div role="row" key={r.key} className={cx(grid, "h-[77px] border-t border-line text-[14px]/[20px] text-muted")} style={{ gridTemplateColumns: columns }}>
          {r.cells.map((c, i) => <div role="cell" key={head[i]} className="flex min-w-0 pr-2 *:min-w-0">{c}</div>)}
        </div>
      ))}
    </div>
  );
}
