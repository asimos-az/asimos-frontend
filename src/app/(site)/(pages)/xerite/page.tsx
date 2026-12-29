import type { Metadata } from "next";
import { CityMap } from "@/components/city-map";
import { ButtonLink, cx } from "@/components/ui";
import { VacancyCard } from "@/components/vacancy-card";
import { jobs } from "@/lib/data";

export const metadata: Metadata = { title: "Yaxınlıqdakı işlər" };

export default function MapPage() {
  const near = jobs.slice(0, 3);
  const [selected] = near;
  return (
    <div className="flex flex-col gap-4 p-[18px] lg:gap-5 lg:px-[72px] lg:pt-7 lg:pb-[72px]">
      <h1 className="font-display text-[26px]/[36px] font-bold lg:text-[30px]/[42px]">Yaxınlıqdakı işlər</h1>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Cari mövqeyinə əsasən vakansiyaları xəritə üzərində kəşf et.</p>
      <section className="flex flex-col gap-2.5 rounded-xl bg-sky p-3.5 md:flex-row md:items-center md:justify-between">
        <div className="contents md:flex md:flex-col md:gap-1">
          <h2 className="text-[15px]/[22px] font-semibold text-navy md:text-[16px]/[23px]">Xəritədə işi öz sözlərinlə axtar</h2>
          <p className="text-[13px]/[19px] text-muted md:hidden">Məs.: Yasamalda ofisə yaxın frontend işləri.</p>
          <p className="hidden text-[13px]/[19px] text-muted md:block">Məkanı, maaşı və vəzifəni yaz.</p>
        </div>
        <ButtonLink href="/axtaris" size="sm" className="h-11 w-full md:w-[190px]">AI axtarışına keç</ButtonLink>
      </section>
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-start lg:gap-5">
        <CityMap className="h-[420px] lg:h-[794px] lg:w-auto! lg:min-w-0 lg:flex-1 lg:shrink!" sizes="(min-width: 1200px) 856px, 100vw">
          <section aria-label="Seçilmiş vakansiya" className="absolute bottom-[60px] left-20 hidden w-[300px] flex-col items-start gap-2.5 rounded-[14px] bg-white p-[18px] lg:flex">
            <p className="text-[13px]/[18px] font-medium text-muted">{selected.company}</p>
            <h2 className="font-display text-[18px]/[25px] font-bold">{selected.title}</h2>
            <p className="text-[16px]/[22px] font-bold text-blue">{selected.salary}</p>
            <p className="text-[12px]/[17px] text-muted">{`${selected.place.split(",")[0]} · ${selected.distance}`}</p>
            <ButtonLink href={`/vakansiyalar/${selected.slug}`} className="w-full">Elana bax</ButtonLink>
          </section>
        </CityMap>
        <section aria-label="Yaxın vakansiyalar" className="flex flex-col gap-4 lg:w-[420px] lg:shrink-0 lg:gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">24 yaxın vakansiya</h2>
            <ButtonLink href="/axtaris" variant="secondary" className="hidden w-[92px] lg:inline-flex">Filtrlər</ButtonLink>
          </div>
          {near.map((j, i) => (
            <div key={j.slug} className={cx("flex md:w-[354px] lg:w-full", i > 0 && "hidden lg:flex")}><VacancyCard job={j} /></div>
          ))}
          <ButtonLink href={`/vakansiyalar/${selected.slug}`} className="w-full lg:hidden">Elana bax</ButtonLink>
        </section>
      </div>
    </div>
  );
}
