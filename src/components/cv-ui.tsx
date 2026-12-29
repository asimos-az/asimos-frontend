import type { ReactNode } from "react";
import { cx } from "./ui";

export const CvTitle = ({ children }: { children: ReactNode }) => <h1 className="font-display text-[27px]/[38px] font-bold md:text-[32px]/[45px]">{children}</h1>;
export const CvLead = ({ children }: { children: ReactNode }) => <p className="text-[14px]/[20px] text-muted">{children}</p>;

export function CvMetrics({ items }: { items: { label: string; value: number; tone: string }[] }) {
  return (
    <dl className="flex gap-2">
      {items.map((m) => (
        <div key={m.label} className="flex min-h-[106px] min-w-0 flex-1 flex-col-reverse justify-end gap-1.5 rounded-xl border border-line bg-white px-2.5 py-3.5 md:min-h-0 md:px-3.5">
          <dt className="text-[12px]/[17px] font-medium text-muted">{m.label}</dt>
          <dd className={cx("font-display text-[25px]/[35px] font-bold md:text-[30px]/[42px]", m.tone)}>{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const badge = { match: "bg-sky text-blue", gap: "bg-peach text-orange", unknown: "bg-gray text-muted", error: "bg-danger-soft text-danger" };
export const EvidenceBadge = ({ tone, children }: { tone: keyof typeof badge; children: ReactNode }) => (
  <span className={cx("inline-flex h-[29px] items-center self-start rounded-lg px-2.5 text-[12px]/[17px] font-semibold whitespace-nowrap", badge[tone])}>{children}</span>
);

/** Analiz xidməti qurulana qədər bu bölmədəki namizədlər nümunədir. */
export const CvSample = () => <CvNotice warm title="Nümunə görünüş">CV analizi hələ aktiv deyil. Bu bölmədəki namizədlər və nəticələr nümunədir, sizin müraciətləriniz deyil.</CvNotice>;

export function CvNotice({ title, warm, children }: { title: string; warm?: boolean; children: ReactNode }) {
  return (
    <section className={cx("flex flex-col gap-[5px] rounded-xl p-3.5", warm ? "bg-peach" : "bg-sky")}>
      <h2 className={cx("text-[14px]/[20px] font-semibold", warm ? "text-orange" : "text-navy")}>{title}</h2>
      <p className="text-[13px]/[18px] text-muted">{children}</p>
    </section>
  );
}
