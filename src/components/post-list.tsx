import Link from "next/link";
import { formatNumber } from "@/lib/format";
import { jobStatusLabel, type OwnJob } from "@/lib/session";
import { Status, Table } from "./panel-ui";
import { ButtonLink } from "./ui";

const editHref = (j: OwnJob) => (j.status === "closed" ? `/panel/vakansiyalar/yeni/onizleme?id=${j.id}` : `/panel/vakansiyalar/yeni?id=${j.id}`);

export function PostTable({ items }: { items: OwnJob[] }) {
  return (
    <Table
      head={["Vakansiya", "Status", "Müraciət", "Baxış", "Əməliyyat"]}
      columns="392fr 150fr 148fr 158fr 234fr"
      rows={items.map((j) => ({
        key: j.id,
        cells: [
          <Link key="t" href={`/panel/vakansiyalar/yeni/onizleme?id=${j.id}`} className="truncate font-semibold text-ink hover:text-blue">{j.title}</Link>,
          <Status key="s" value={jobStatusLabel[j.status]} />,
          formatNumber(j.applications),
          formatNumber(j.views),
          <Link key="a" href={editHref(j)} aria-label={`${j.title} — ${j.status === "closed" ? "bax" : "redaktə et"}`} className="font-semibold text-blue">{j.status === "closed" ? "Bax" : "Redaktə"}</Link>,
        ],
      }))}
    />
  );
}

export function PostCard({ job: j }: { job: OwnJob }) {
  return (
    <article className="flex flex-col items-start gap-2.5 rounded-[14px] border border-line bg-white p-4 lg:hidden">
      <div className="flex w-full items-center justify-between gap-2">
        <h2 className="min-w-0 font-display text-[17px]/[24px] font-bold break-words">{j.title}</h2>
        <Status value={jobStatusLabel[j.status]} />
      </div>
      <p className="flex gap-[15px] text-[13px]/[18px] font-medium text-muted"><span>{formatNumber(j.applications)} müraciət</span><span>{formatNumber(j.views)} baxış</span></p>
      <ButtonLink href={editHref(j)} variant="secondary" className="w-full">{j.status === "closed" ? "Elana bax" : "Redaktə et"}</ButtonLink>
    </article>
  );
}
