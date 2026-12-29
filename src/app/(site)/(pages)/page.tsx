import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { AiSearchBox } from "@/components/ai-search-box";
import { HomeMap } from "@/components/job-maps";
import { Loading } from "@/components/load-state";
import { ButtonLink, cx, Icon, OfficePhoto } from "@/components/ui";
import { VacancyCard } from "@/components/vacancy-card";
import { getCategoryCounts, getNearJobs } from "@/lib/api";
import { categories, categoryHref } from "@/lib/data";

/** API cavab verməsə, səhifənin qalan hissəsi yenə açılır. */
async function safe<T>(read: () => Promise<T>) {
  await connection();
  return read().catch((e) => {
    console.error("API", e);
    return null;
  });
}

async function CategoryCount({ name, counts }: { name: string; counts: Promise<Record<string, number> | null> }) {
  const all = await counts;
  return all ? `${all[name] ?? 0} vakansiya` : "Vakansiyalara bax";
}

const Note = ({ children }: { children: string }) => <p className="rounded-2xl border border-line bg-white p-5 text-[14px]/[20px] text-muted">{children}</p>;

async function Featured() {
  const jobs = await safe(getNearJobs);
  if (!jobs) return <Note>Elanlar yüklənmədi. Səhifəni bir az sonra yenilə.</Note>;
  if (!jobs.length) return <Note>Hələ aktiv elan yoxdur. Yeni elanlar burada görünəcək.</Note>;
  return (
    <ul className="grid gap-4 md:grid-cols-[repeat(auto-fill,354px)] lg:grid-cols-3 lg:gap-[18px]">
      {jobs.slice(0, 6).map((j, i) => (
        <li key={j.slug} className={cx("flex", i > 2 && "hidden lg:flex")}><VacancyCard job={j} /></li>
      ))}
    </ul>
  );
}

const mapClass = "h-[236px] w-auto! min-w-0 flex-1 shrink!";
async function LiveMap() {
  return <HomeMap jobs={(await safe(getNearJobs)) ?? []} className={mapClass} />;
}

export default function HomePage() {
  const counts = safe(getCategoryCounts);
  return (
    <div className="flex flex-col gap-4 bg-white p-[18px] lg:gap-12 lg:px-[72px] lg:pt-8 lg:pb-14">
      <section className="flex flex-col gap-3.5 rounded-[18px] bg-warm p-[18px] lg:flex-row lg:items-center lg:gap-[34px] lg:rounded-3xl lg:p-[34px]">
        <div className="contents lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:items-start lg:gap-[18px] lg:pt-2.5">
          <p className="hidden items-center gap-[7px] text-[13px]/[18px] font-semibold text-blue lg:flex">
            <Icon name="location" size={20} />
            <span>Bakı və bütün Azərbaycan</span>
          </p>
          <p className="flex items-center gap-1.5 text-[12px]/[17px] font-semibold text-blue lg:hidden">
            <Icon name="location" size={18} />
            <span>Bakı, Azərbaycan</span>
          </p>
          <h1 className="font-display text-[38px]/[53px] font-extrabold text-navy lg:text-[58px]/[81px]">İşin sənə<br />yaxın olsun.</h1>
          <p className="text-[14px]/[20px] text-muted lg:hidden">Bacarıqlarına və yaşadığın yerə uyğun işi tap.</p>
          <p className="hidden max-w-[600px] text-[18px]/[25px] text-muted lg:block">Yaşadığın yerə, bacarıqlarına və həyat tərzinə uyğun vakansiyanı tap.</p>
          <div className="hidden gap-2.5 lg:flex">
            <ButtonLink href="/axtaris" className="w-[176px]">Vakansiyalara bax</ButtonLink>
            <ButtonLink href="/xerite" variant="plain" className="w-[158px]">Xəritədə axtar</ButtonLink>
          </div>
          <p className="hidden text-[12px]/[17px] font-medium text-muted lg:block">İş axtarmaq üçün qeydiyyat tələb olunmur.</p>
        </div>
        <OfficePhoto priority sizes="(min-width: 1200px) 504px, 100vw" className="h-[186px] rounded-xl md:h-[299.4px] lg:h-[354px] lg:w-[504px] lg:rounded-[18px]" />
      </section>

      <AiSearchBox />

      <section aria-labelledby="fields" className="flex flex-col gap-3 lg:gap-[18px]">
        <div className="flex items-center justify-between">
          <h2 id="fields" className="font-display text-[21px]/[29px] font-bold lg:text-[30px]/[42px]">
            <span className="lg:hidden">Populyar sahələr</span>
            <span className="hidden lg:inline">Sahəni seç</span>
          </h2>
          <Link href="/axtaris" className="hidden text-[14px]/[20px] font-semibold whitespace-pre text-blue lg:block">Bütün kateqoriyalar  →</Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-2.5 gap-y-3 lg:grid-cols-5 lg:gap-4">
          {categories.map((c, i) => (
            <li key={c.name} className={cx(i === 4 && "hidden lg:block")}>
              <Link href={categoryHref(c.name)} className="flex h-full flex-col gap-[7px] rounded-xl border border-line bg-white p-3 transition-colors hover:border-blue lg:gap-3 lg:rounded-2xl lg:p-[18px]">
                <span aria-hidden className="hidden size-11 items-center justify-center rounded-[10px] bg-sky text-[16px]/[22px] font-bold text-blue lg:flex">{c.mark}</span>
                <span className="text-[14px]/[20px] font-semibold lg:text-[15px]/[21px]">{c.name}</span>
                <span className="text-[11px]/[15px] font-medium text-blue lg:hidden">Vakansiyalara bax →</span>
                <span className="hidden text-[13px]/[18px] text-muted lg:block"><Suspense fallback="…"><CategoryCount name={c.name} counts={counts} /></Suspense></span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="near" className="flex flex-col gap-4 lg:gap-[18px]">
        <div className="flex items-center justify-between">
          <h2 id="near" className="font-display text-[21px]/[29px] font-bold lg:text-[30px]/[42px]">Sənə yaxın vakansiyalar</h2>
          <p className="hidden text-[14px]/[20px] text-muted lg:block">Məsafəyə görə sıralanmış iş elanları.</p>
          <ButtonLink href="/axtaris" variant="secondary" className="hidden w-[150px] lg:inline-flex">Hamısına bax</ButtonLink>
        </div>
        <Suspense fallback={<Loading />}><Featured /></Suspense>
      </section>

      <section className="hidden items-center gap-7 rounded-[20px] bg-sky p-7 lg:flex">
        <div className="flex w-[490px] shrink-0 flex-col items-start gap-3.5">
          <h2 className="font-display text-[34px]/[48px] font-bold whitespace-nowrap text-navy">İş imkanlarını xəritədə kəşf et</h2>
          <p className="w-[475px] text-[16px]/[22px] text-muted">Məsafəni nəzərə al, yaxınlıqdakı iş yerlərini müqayisə et və gündəlik yoluna qənaət et.</p>
          <ButtonLink href="/xerite" className="w-[150px]">Xəritəni aç</ButtonLink>
        </div>
        <Suspense fallback={<Loading className={mapClass} />}><LiveMap /></Suspense>
      </section>
    </div>
  );
}
