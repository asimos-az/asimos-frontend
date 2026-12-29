"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { cityPoints, districtPoints } from "@/lib/geo";
import { CityMap } from "./city-map";
import { SelectField, TextField } from "./form";
import { Button, ButtonLink, Divider } from "./ui";

const formClass = "flex flex-col rounded-[14px] border border-line bg-white p-4 lg:rounded-2xl lg:p-6";

export function PostDetailsForm() {
  const router = useRouter();
  const [v, setV] = useState({ category: "", mode: "Tam ştat", experience: "1–3 il" });
  const [error, setError] = useState(false);
  const editor = useRef<HTMLTextAreaElement>(null);

  /** Seçilmiş mətni işarələyir; seçim yoxdursa kursorun yerinə yazır. */
  const wrap = (before: string, after = before) => {
    const el = editor.current;
    if (!el) return;
    el.setRangeText(before + el.value.slice(el.selectionStart, el.selectionEnd) + after, el.selectionStart, el.selectionEnd, "end");
    el.focus();
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setError(!v.category);
        if (v.category) router.push("/panel/vakansiyalar/yeni/unvan");
      }}
      className={`${formClass} gap-4 lg:gap-5`}
    >
      <h2 className="font-display text-[20px]/[28px] font-bold lg:text-[22px]/[31px]">Vakansiya məlumatları</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:gap-x-[18px] lg:gap-y-5">
        <TextField label="Vəzifənin adı" name="title" placeholder="Məsələn, Frontend Developer" required />
        <SelectField label="Kateqoriya" placeholder="Kateqoriya seçin" value={v.category} onValue={(category) => setV({ ...v, category })} options={["Satış və xidmət", "İT və texnologiya", "Maliyyə", "Logistika", "Marketinq"]} error={error && !v.category ? "Kateqoriya seçin" : undefined} />
        <SelectField label="İş modeli" value={v.mode} onValue={(mode) => setV({ ...v, mode })} options={["Tam ştat", "Hibrid", "Ofisdə", "Uzaqdan"]} />
        <SelectField label="Təcrübə" value={v.experience} onValue={(experience) => setV({ ...v, experience })} options={["Təcrübəsiz", "1–3 il", "3–5 il", "5+ il"]} />
        <TextField label="Minimum əməkhaqqı (AZN)" name="min" defaultValue="1000" inputMode="numeric" required />
        <TextField label="Maksimum əməkhaqqı (AZN)" name="max" defaultValue="2000" inputMode="numeric" required />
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
        <textarea ref={editor} id="description" name="description" placeholder="Vəzifə haqqında ətraflı məlumat yazın..." className="min-h-0 w-full flex-1 resize-none text-[13px]/[18px] outline-none placeholder:text-muted placeholder:opacity-100 lg:text-[14px]/[20px]" />
      </div>
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-center lg:justify-between">
        <Button type="submit" className="w-full lg:w-[165px]">Davam et →</Button>
        <ButtonLink href="/panel/vakansiyalar" variant="secondary" className="hidden w-[120px] lg:inline-flex">Ləğv et</ButtonLink>
        <ButtonLink href="/panel/vakansiyalar" variant="secondary" className="w-full lg:hidden">Qaralama saxla</ButtonLink>
      </div>
    </form>
  );
}

export function PostPlaceForm() {
  const router = useRouter();
  const [v, setV] = useState({ city: "Bakı", district: "Yasamal" });
  const [pin, setPin] = useState(districtPoints.Yasamal);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push("/panel/vakansiyalar/yeni/onizleme");
      }}
      className={`${formClass} gap-[15px] lg:gap-4`}
    >
      <label htmlFor="requirements" className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">Namizədə tələblər</label>
      <textarea id="requirements" name="requirements" placeholder="Təhsil, bacarıqlar və təcrübə tələbləri..." className="block h-[118px] w-full shrink-0 resize-none rounded-lg border border-line bg-white p-3 text-[13px]/[18px] placeholder:text-muted placeholder:opacity-100 lg:h-[120px] lg:rounded-[10px] lg:p-3.5 lg:text-[14px]/[20px]" />
      <div className="grid gap-[15px] md:grid-cols-2 md:gap-x-4 lg:gap-x-[18px]">
        <SelectField label="Şəhər" value={v.city} onValue={(city) => { setV({ city, district: city === "Bakı" ? "Yasamal" : "" }); setPin(city === "Bakı" ? districtPoints.Yasamal : cityPoints[city]); }} options={["Bakı", "Sumqayıt", "Gəncə"]} />
        <SelectField label="Rayon" value={v.district} placeholder={v.city === "Bakı" ? "Rayon seçin" : "Tələb olunmur"} onValue={(district) => { setV({ ...v, district }); setPin(districtPoints[district]); }} options={v.city === "Bakı" ? Object.keys(districtPoints) : []} />
      </div>
      <TextField label="Dəqiq ünvan" name="address" placeholder="Məsələn, İnşaatçılar prospekti" />
      <CityMap className="h-[230px] lg:h-[300px]" pin={pin} onPin={setPin} zoom={13.5} />
      <input type="hidden" name="location" value={pin.map((n) => n.toFixed(6)).join(",")} />
      <div className="flex flex-col gap-[15px] lg:flex-row-reverse lg:justify-between">
        <Button type="submit" className="w-full lg:w-[178px]">Önizləməyə keç</Button>
        <ButtonLink href="/panel/vakansiyalar/yeni" variant="secondary" className="w-full lg:w-[120px]">← Geri</ButtonLink>
      </div>
    </form>
  );
}
