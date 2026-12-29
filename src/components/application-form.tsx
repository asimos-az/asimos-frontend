"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { api, ApiError, errorText } from "@/lib/api";
import { TextField } from "./form";
import { Button } from "./ui";

const MAX = 10 * 1024 * 1024;
const TYPES = /\.(pdf|docx?)$/i;

export function ApplicationForm({ slug }: { slug: string }) {
  const router = useRouter();
  const fileInput = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<Record<string, string | undefined>>({});
  const [sending, setSending] = useState(false);

  const pick = (f?: File) => {
    if (!f) return;
    const problem = !TYPES.test(f.name) ? "Yalnız PDF, DOC və ya DOCX faylı seçin." : f.size > MAX ? "Fayl 10 MB-dan böyükdür." : undefined;
    setFile(problem ? null : f);
    setErrors((e) => ({ ...e, cv: problem }));
  };

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        if (sending) return;
        const data = new FormData(e.currentTarget);
        const next = {
          cv: file ? undefined : "CV faylını əlavə edin.",
          consent: data.get("consent") ? undefined : "Davam etmək üçün razılıq lazımdır.",
        };
        setErrors(next);
        if (!file || next.consent) return;
        data.set("cv", file);
        setSending(true);
        try {
          await api(`/jobs/${slug}/applications`, { method: "POST", body: data });
          router.push(`/vakansiyalar/${slug}/muraciet/ugurlu`);
        } catch (err) {
          const fields = err instanceof ApiError ? err.fields : {};
          setErrors(Object.keys(fields).length ? fields : { form: errorText(err) });
        } finally {
          setSending(false);
        }
      }}
      className="flex min-w-0 flex-col items-start gap-[13px] rounded-[14px] border border-line bg-white p-4 lg:flex-1 lg:gap-5 lg:rounded-2xl lg:p-7"
    >
      <div className="grid w-full gap-[13px] md:grid-cols-2 md:gap-x-4 lg:gap-x-[18px] lg:gap-y-5">
        <TextField label="Ad" name="name" placeholder="Adınızı daxil edin" autoComplete="given-name" maxLength={80} error={errors.name} required />
        <TextField label="Soyad" name="surname" placeholder="Soyadınızı daxil edin" autoComplete="family-name" maxLength={80} error={errors.surname} required />
        <TextField label="E-poçt" name="email" type="email" placeholder="ad@example.com" autoComplete="email" maxLength={200} error={errors.email} required />
        <TextField label="Telefon" name="phone" type="tel" placeholder="+994 __ ___ __ __" autoComplete="tel" maxLength={30} error={errors.phone} required />
      </div>
      <h2 className="text-[14px]/[20px] font-semibold">CV / Resume</h2>
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          pick(e.dataTransfer.files[0]);
        }}
        className="flex w-full flex-col items-center gap-2.5 rounded-xl border border-line bg-canvas p-4 text-center lg:p-7"
      >
        <span aria-hidden className="text-[25px]/[35px] font-bold text-blue lg:text-[30px]/[42px]">↑</span>
        <p className="hidden text-[16px]/[22px] font-semibold lg:block">{file?.name ?? "Fayl seçin və ya bura sürüşdürün"}</p>
        {file && <p className="text-[14px]/[20px] font-semibold break-all lg:hidden">{file.name}</p>}
        <p className="text-[12px]/[17px] text-muted">PDF, DOC, DOCX · <span className="hidden lg:inline">maksimum </span>10 MB</p>
        <input ref={fileInput} type="file" accept=".pdf,.doc,.docx" aria-label="CV faylı" className="hidden" onChange={(e) => pick(e.target.files?.[0])} />
        <Button variant="secondary" className="w-[162px] lg:w-[132px]" onClick={() => fileInput.current?.click()}>Fayl seç</Button>
      </div>
      {errors.cv && <p role="alert" className="text-[13px]/[18px] text-field-error">{errors.cv}</p>}
      <label htmlFor="motivation" className="text-[13px]/[18px] font-semibold lg:text-[14px]/[20px]">Motivasiya məktubu (istəyə bağlı)</label>
      <div className="relative w-full">
        <textarea id="motivation" name="letter" maxLength={3000} placeholder=" " className="peer block h-24 w-full resize-none rounded-lg border border-line bg-white p-2.5 text-[13px]/[18px] lg:h-[120px] lg:rounded-[10px] lg:p-3.5 lg:text-[14px]/[20px]" />
        <p aria-hidden className="pointer-events-none absolute top-[11px] left-[11px] hidden text-[13px]/[18px] text-muted peer-placeholder-shown:block lg:top-[15px] lg:left-[15px] lg:text-[14px]/[20px]">
          <span className="lg:hidden">Qısa məlumat yazın...</span>
          <span className="hidden lg:inline">Niyə bu vakansiya ilə maraqlandığınızı qısaca yazın...</span>
        </p>
      </div>
      <label className="flex items-center gap-2.5 text-[12px]/[17px] text-muted lg:text-[14px]/[20px]">
        <input type="checkbox" name="consent" className="peer sr-only" />
        <span aria-hidden className="flex size-[18px] shrink-0 items-center justify-center rounded border border-line bg-white text-[13px]/none font-bold text-transparent peer-checked:border-blue peer-checked:bg-blue peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue">✓</span>
        <span>Məlumatlarımın işəgötürənə göndərilməsinə razıyam.</span>
      </label>
      {errors.consent && <p role="alert" className="text-[13px]/[18px] text-field-error">{errors.consent}</p>}
      {(errors.form ?? errors.letter) && <p role="alert" className="text-[13px]/[18px] text-field-error">{errors.form ?? errors.letter}</p>}
      <Button type="submit" disabled={sending} className="w-full">{sending ? "Göndərilir…" : "Müraciəti göndər"}</Button>
    </form>
  );
}
