"use client";

import { useState } from "react";
import { TextField } from "./form";
import { Button, cx, Divider } from "./ui";

const options = [
  { key: "application", title: "Yeni müraciət", wide: "Yeni namizəd müraciət etdikdə", compact: "Yeni namizəd müraciət etdikdə" },
  { key: "post", title: "Elan statusu", wide: "Vakansiya yayımlandıqda və ya müddəti bitdikdə", compact: "Elan yayımlandıqda və ya bitdikdə" },
];

export function AccountSettings() {
  const [on, setOn] = useState<Record<string, boolean>>({ application: true, post: true });
  const [saved, setSaved] = useState(false);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSaved(true);
      }}
      onChange={() => setSaved(false)}
      className="flex flex-col gap-4 rounded-[14px] border border-line bg-white p-4 lg:gap-5 lg:rounded-2xl lg:p-[26px]"
    >
      <h2 className="font-display text-[20px]/[28px] font-bold lg:text-[22px]/[31px]">Hesab məlumatları</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1 lg:gap-5">
        <TextField label="Ad və soyad" name="name" defaultValue="Nexa Studio HR" />
        <TextField label="Google hesabı" name="email" type="email" defaultValue="hr@nexastudio.az" readOnly />
      </div>
      <Divider />
      <h2 className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">E-poçt bildirişləri</h2>
      {options.map((o) => (
        <div key={o.key} className="flex items-center justify-between gap-1.5">
          <div className="flex flex-col gap-1">
            <p id={`n-${o.key}`} className="text-[14px]/[20px] font-semibold lg:text-[15px]/[21px]">{o.title}</p>
            <p className="text-[12px]/[17px] text-muted lg:text-[13px]/[18px]"><span className="lg:hidden">{o.compact}</span><span className="hidden lg:inline">{o.wide}</span></p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={on[o.key]}
            aria-labelledby={`n-${o.key}`}
            onClick={() => {
              setOn((s) => ({ ...s, [o.key]: !s[o.key] }));
              setSaved(false);
            }}
            className={cx("flex h-[27px] w-[46px] shrink-0 items-center rounded-2xl p-[3px] transition-colors lg:w-12", on[o.key] ? "bg-blue" : "bg-field-line")}
          >
            <span className={cx("size-[21px] rounded-full bg-white transition-transform", on[o.key] && "translate-x-[19px] lg:translate-x-[21px]")} />
          </button>
        </div>
      ))}
      <Button type="submit" className="w-full lg:w-[210px]">{saved ? "Saxlanıldı ✓" : "Dəyişiklikləri saxla"}</Button>
    </form>
  );
}
