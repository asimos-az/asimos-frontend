"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import { ApiError, errorText } from "@/lib/api";
import { categories } from "@/lib/data";
import { cityPoints, districtPoints, type LngLat } from "@/lib/geo";
import { me, useLoad, type OwnJob } from "@/lib/session";
import { CityMap } from "./city-map";
import { SelectField, TextField } from "./form";
import { LoadError, Loading } from "./load-state";
import { Button, ButtonLink, Divider } from "./ui";

const formClass = "flex flex-col rounded-[14px] border border-line bg-white p-4 lg:rounded-2xl lg:p-6";

/** ?id= varsa, həmin elanı yükləyir. */
function useDraft() {
  const id = useSearchParams().get("id");
  return { id, ...useLoad(`draft:${id}`, async () => (id ? me<OwnJob>(`/jobs/${id}`) : null), { forget: true }) };
}

function useSave() {
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const save = async (task: () => Promise<void>) => {
    if (busy) return;
    setBusy(true);
    setErrors({});
    try {
      await task();
    } catch (e) {
      setErrors(e instanceof ApiError && Object.keys(e.fields).length ? e.fields : { form: errorText(e) });
    } finally {
      setBusy(false);
    }
  };
  return { busy, errors, setErrors, save };
}

/** Formada öz xanası olmayan qeydlər düymələrin üstündə göstərilir. */
function Problem({ errors, shown = [] }: { errors: Record<string, string>; shown?: string[] }) {
  const text = Object.entries(errors).filter(([k]) => !shown.includes(k)).map(([, v]) => v).join(". ");
  return text ? <p role="alert" className="text-[13px]/[18px] text-danger">{text}</p> : null;
}

export function PostDetailsForm() {
  const { id, data, error, reload } = useDraft();
  if (error) return <LoadError message={error} onRetry={reload} />;
  return data === undefined ? <Loading /> : <DetailsForm key={id} job={data} />;
}

function DetailsForm({ job }: { job: OwnJob | null }) {
  const router = useRouter();
  const [v, setV] = useState({ category: job?.category ?? "", mode: job?.mode ?? "Tam ştat", experience: job?.experience ?? "1–3 il" });
  const { busy, errors, setErrors, save } = useSave();
  const editor = useRef<HTMLTextAreaElement>(null);

  /** Seçilmiş mətni işarələyir; seçim yoxdursa kursorun yerinə yazır. */
  const wrap = (before: string, after = before) => {
    const el = editor.current;
    if (!el) return;
    el.setRangeText(before + el.value.slice(el.selectionStart, el.selectionEnd) + after, el.selectionStart, el.selectionEnd, "end");
    el.focus();
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const draft = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("name") === "draft";
    const form = new FormData(e.currentTarget);
    const text = (key: string) => String(form.get(key) ?? "").trim();
    const number = (key: string) => (/^[\d\s]+$/.test(text(key)) ? Number(text(key).replace(/\s/g, "")) : NaN);
    const [salaryMin, salaryMax, description] = [number("min"), number("max"), text("description")];
    const problems = {
      ...(!v.category && { category: "Kateqoriya seçin" }),
      ...(Number.isNaN(salaryMin) && { salaryMin: "Rəqəm yazın" }),
      ...(Number.isNaN(salaryMax) && { salaryMax: "Rəqəm yazın" }),
      ...(!draft && !description && { description: "İşin təsvirini yazın" }),
    };
    if (Object.keys(problems).length) return setErrors(problems);
    void save(async () => {
      const saved = await me<OwnJob>(job ? `/jobs/${job.id}` : "/jobs", job ? "PATCH" : "POST", { ...v, title: text("title"), salaryMin, salaryMax, description });
      if (draft) return router.push("/panel/vakansiyalar");
      // Geri qayıdanda ikinci elan yaranmasın deyə ünvana id yazılır.
      if (!job) window.history.replaceState(null, "", `?id=${saved.id}`);
      router.push(`/panel/vakansiyalar/yeni/unvan?id=${saved.id}`);
    });
  };

  return (
    <form
      id="post-details"
      onSubmit={submit}
      className={`${formClass} gap-4 lg:gap-5`}
    >
      <h2 className="font-display text-[20px]/[28px] font-bold lg:text-[22px]/[31px]">Vakansiya məlumatları</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-x-[18px] lg:gap-y-5">
        <TextField label="Vəzifənin adı" name="title" placeholder="Məsələn, Frontend Developer" defaultValue={job?.title} minLength={3} maxLength={120} error={errors.title} required />
        <SelectField label="Kateqoriya" placeholder="Kateqoriya seçin" value={v.category} onValue={(category) => setV({ ...v, category })} options={categories.map((c) => c.name)} error={!v.category ? errors.category : undefined} />
        <SelectField label="İş modeli" value={v.mode} onValue={(mode) => setV({ ...v, mode })} options={["Tam ştat", "Hibrid", "Ofisdə", "Uzaqdan"]} />
        <SelectField label="Təcrübə" value={v.experience} onValue={(experience) => setV({ ...v, experience })} options={["Təcrübəsiz", "1–3 il", "3–5 il", "5+ il"]} />
        <TextField label="Minimum əməkhaqqı (AZN)" name="min" defaultValue={job?.salaryMin ?? 1000} inputMode="numeric" error={errors.salaryMin} required />
        <TextField label="Maksimum əməkhaqqı (AZN)" name="max" defaultValue={job?.salaryMax ?? 2000} inputMode="numeric" error={errors.salaryMax} required />
      </div>
      <label htmlFor="description" className="text-[14px]/[20px] font-semibold">İşin təsviri</label>
      <div className="flex h-[150px] flex-col gap-3 rounded-[10px] border border-line bg-white p-3 focus-within:border-blue lg:h-[178px] lg:p-4">
        <div role="toolbar" aria-label="Mətn formatı" className="flex items-center gap-[13px] text-[13px]/[18px] font-semibold text-muted lg:gap-4 lg:text-[14px]/[20px]">
          <button type="button" aria-label="Qalın" onClick={() => wrap("**")}>B</button>
          <button type="button" aria-label="Kursiv" onClick={() => wrap("_")}>I</button>
          <button type="button" aria-label="Altdan xətt" onClick={() => wrap("<u>", "</u>")}>U</button>
          <button type="button" onClick={() => wrap("\n• ", "")}>• Siyahı</button>
          <button type="button" aria-label="Geri al" className="hidden lg:block" onClick={() => { editor.current?.focus(); document.execCommand("undo"); }}>↶</button>
          <button type="button" aria-label="Təkrarla" className="hidden lg:block" onClick={() => { editor.current?.focus(); document.execCommand("redo"); }}>↷</button>
        </div>
        <Divider />
        <textarea ref={editor} id="description" name="description" defaultValue={job?.description} maxLength={10000} placeholder="Vəzifə haqqında ətraflı məlumat yazın..." className="min-h-0 w-full flex-1 resize-none text-[13px]/[18px] outline-none placeholder:text-muted placeholder:opacity-100 lg:text-[14px]/[20px]" />
      </div>
      <Problem errors={errors} shown={["title", "category", "salaryMin", "salaryMax"]} />
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
        <Button type="submit" disabled={busy} className="w-full lg:w-[165px]">{busy ? "Saxlanılır…" : "Davam et →"}</Button>
        <ButtonLink href="/panel/vakansiyalar" variant="secondary" className="hidden w-[120px] lg:inline-flex">Ləğv et</ButtonLink>
        <Button type="submit" name="draft" value="1" disabled={busy} variant="secondary" className="w-full lg:hidden">Qaralama saxla</Button>
      </div>
    </form>
  );
}

export function PostPlaceForm() {
  const router = useRouter();
  const { id, data, error, reload } = useDraft();
  if (error) return <LoadError message={error} onRetry={reload} />;
  if (data === undefined) return <Loading />;
  return data ? <PlaceForm key={id} job={data} /> : <LoadError message="Əvvəlcə elanın əsas məlumatlarını doldurun." onRetry={() => router.push("/panel/vakansiyalar/yeni")} />;
}

function PlaceForm({ job }: { job: OwnJob }) {
  const router = useRouter();
  const [v, setV] = useState(job.city ? { city: job.city, district: job.district } : { city: "Bakı", district: "Yasamal" });
  const [pin, setPin] = useState<LngLat>(job.location ? [job.location.lng, job.location.lat] : districtPoints.Yasamal);
  const { busy, errors, save } = useSave();
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const form = new FormData(e.currentTarget);
        const text = (key: string) => String(form.get(key) ?? "").trim();
        void save(async () => {
          await me(`/jobs/${job.id}`, "PATCH", { ...v, requirements: text("requirements"), address: text("address"), location: { lng: pin[0], lat: pin[1] } });
          router.push(`/panel/vakansiyalar/yeni/onizleme?id=${job.id}`);
        });
      }}
      className={`${formClass} gap-[15px] lg:gap-4`}
    >
      <label htmlFor="requirements" className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">Namizədə tələblər</label>
      <textarea id="requirements" name="requirements" defaultValue={job.requirements} maxLength={10000} placeholder="Təhsil, bacarıqlar və təcrübə tələbləri..." className="block h-[118px] w-full shrink-0 resize-none rounded-lg border border-line bg-white p-3 text-[13px]/[18px] placeholder:text-muted placeholder:opacity-100 lg:h-[120px] lg:rounded-[10px] lg:p-3.5 lg:text-[14px]/[20px]" />
      <div className="grid gap-[15px] md:grid-cols-2 md:gap-x-4 lg:gap-x-[18px]">
        <SelectField label="Şəhər" value={v.city} onValue={(city) => { setV({ city, district: city === "Bakı" ? "Yasamal" : "" }); setPin(city === "Bakı" ? districtPoints.Yasamal : cityPoints[city]); }} options={["Bakı", "Sumqayıt", "Gəncə"]} />
        <SelectField label="Rayon" value={v.district} placeholder={v.city === "Bakı" ? "Rayon seçin" : "Tələb olunmur"} onValue={(district) => { setV({ ...v, district }); setPin(districtPoints[district]); }} options={v.city === "Bakı" ? Object.keys(districtPoints) : []} />
      </div>
      <TextField label="Dəqiq ünvan" name="address" placeholder="Məsələn, İnşaatçılar prospekti" defaultValue={job.address} maxLength={200} />
      <CityMap className="h-[230px] lg:h-[300px]" pin={pin} onPin={setPin} zoom={13.5} />
      <input type="hidden" name="location" value={pin.map((n) => n.toFixed(6)).join(",")} />
      <Problem errors={errors} />
      <div className="flex flex-col gap-[15px] lg:flex-row-reverse lg:justify-between">
        <Button type="submit" disabled={busy} className="w-full lg:w-[178px]">{busy ? "Saxlanılır…" : "Önizləməyə keç"}</Button>
        <ButtonLink href={`/panel/vakansiyalar/yeni?id=${job.id}`} variant="secondary" className="w-full lg:w-[120px]">← Geri</ButtonLink>
      </div>
    </form>
  );
}
