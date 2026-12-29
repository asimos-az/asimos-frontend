"use client";

import type { ReactNode } from "react";
import { companyFields, contactFields, isFilled, type CompanyField, type CompanyValues } from "@/lib/company-form";
import { SelectField, TextField } from "./form";
import { cx, Divider } from "./ui";

export function Notice({ tone, title, children }: { tone: "ok" | "todo" | "error"; title: string; children: ReactNode }) {
  return (
    <section role={tone === "error" ? "alert" : undefined} className={cx("flex flex-col gap-2 rounded-xl p-4", tone === "ok" ? "bg-sky" : "bg-peach")}>
      <div className="flex items-center gap-[9px]">
        <span aria-hidden className={cx("text-[19px]/[27px] font-bold", tone === "ok" ? "text-blue" : "text-orange")}>{tone === "ok" ? "✓" : "!"}</span>
        <h2 className={cx("text-[15px]/[21px] font-semibold", tone === "ok" && "text-navy", tone === "error" && "text-danger")}>{title}</h2>
      </div>
      <p className={cx("text-[13px]/[18px]", tone === "error" && "text-danger")}>{children}</p>
    </section>
  );
}

type Props = { values: CompanyValues; onChange: (key: string, value: string) => void; showErrors?: boolean; /** Serverin xana üzrə qeydləri. */ errors?: Record<string, string>; onSubmit: () => void; actions: ReactNode; className?: string };

export function CompanyForm({ values, onChange, showErrors, errors = {}, onSubmit, actions, className }: Props) {
  const group = (fields: CompanyField[]) => (
    <div className="grid gap-5 md:grid-cols-2 md:gap-x-4">
      {fields.map((f) => {
        const error = showErrors && !isFilled(values, f.key) ? "Bu xana məcburidir" : errors[f.key];
        const common = { label: f.label, placeholder: f.placeholder, error, name: f.key, value: values[f.key] ?? "" };
        return f.options ? (
          <SelectField key={f.key} {...common} caret={false} options={f.options} onValue={(v) => onChange(f.key, v)} />
        ) : (
          <TextField key={f.key} {...common} type={f.type} onChange={(e) => onChange(f.key, e.target.value)} />
        );
      })}
    </div>
  );
  const h = "font-display text-[20px]/[28px] font-bold lg:text-[23px]/[32px]";
  const note = "text-[13px]/[18px] text-muted";
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
      className={cx("flex min-w-0 flex-col gap-5 rounded-2xl border border-line bg-white p-4 lg:p-6", className)}
    >
      <h2 className={h}>Şirkət məlumatları</h2>
      <p className={note}>Elanlarda şirkətiniz haqqında düzgün məlumat göstərilməsi üçün.</p>
      {group(companyFields)}
      <Divider />
      <h2 className={h}>Məsul şəxs</h2>
      <p className={note}>Vakansiya və müraciətlərlə bağlı əlaqə məlumatları.</p>
      {group(contactFields)}
      <Divider />
      <p className="text-[12px]/[17px] font-medium text-muted">* Bütün göstərilən xanalar məcburidir.</p>
      <div className="flex flex-col gap-3 lg:flex-row lg:justify-end">{actions}</div>
    </form>
  );
}
