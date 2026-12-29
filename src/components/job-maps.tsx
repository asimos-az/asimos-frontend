"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { Job } from "@/lib/api";
import { BAKU, distanceKm, formatKm, type LngLat } from "@/lib/geo";
import { CityMap, type MapPoint } from "./city-map";
import { ButtonLink, cx } from "./ui";
import { VacancyCard } from "./vacancy-card";

const toPoint = (j: Job): MapPoint[] => (j.at ? [{ id: j.slug, label: `${j.title}, ${j.company}`, at: j.at }] : []);

/** Ana səhifədəki xəritə: nişana klik elanı açır. */
export function HomeMap({ jobs, className }: { jobs: Job[]; className: string }) {
  const router = useRouter();
  const points = useMemo(() => jobs.flatMap(toPoint), [jobs]);
  return <CityMap className={className} points={points} fit={{ top: 32, right: 80, bottom: 32, left: 40 }} onSelect={(id) => router.push(`/vakansiyalar/${id}`)} />;
}

export function JobMap({ job, className }: { job: Job; className: string }) {
  const points = useMemo(() => toPoint(job), [job]);
  return <CityMap className={className} points={points} selected={job.slug} center={points[0]?.at} zoom={14} />;
}

export function NearbyJobs({ jobs }: { jobs: Job[] }) {
  const points = useMemo(() => jobs.flatMap(toPoint), [jobs]);
  const [user, setUser] = useState<LngLat | null>(null);
  const [denied, setDenied] = useState(false);
  // Desktopda aşağı hissəni seçilmiş elan kartı tutur.
  const [fit] = useState(() => (typeof window !== "undefined" && window.innerWidth >= 1200 ? { top: 60, right: 90, bottom: 300, left: 60 } : { top: 40, right: 80, bottom: 60, left: 45 }));
  const [picked, setPicked] = useState<string>();

  const locate = () =>
    navigator.geolocation?.getCurrentPosition(
      ({ coords }) => {
        setDenied(false);
        setUser([coords.longitude, coords.latitude]);
      },
      () => setDenied(true),
      { timeout: 10000 },
    );

  // İcazə əvvəlcədən verilibsə, mövqe soruşulmadan götürülür. Mövqe brauzerdən kənara göndərilmir.
  useEffect(() => {
    navigator.permissions?.query({ name: "geolocation" }).then((p) => p.state === "granted" && locate(), () => {});
  }, []);

  const near = useMemo(
    () =>
      jobs
        .flatMap((job) => (job.at ? [{ job, km: distanceKm(user ?? BAKU, job.at) }] : []))
        .sort((a, b) => a.km - b.km)
        .map(({ job, km }) => ({ ...job, distance: formatKm(km) })),
    [jobs, user],
  );
  const selected = near.find((j) => j.slug === picked) ?? near.at(0);
  const list = selected ? [selected, ...near.filter((j) => j !== selected)].slice(0, 3) : [];

  return (
    <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-start lg:gap-5">
      <CityMap className="h-[420px] lg:h-[794px] lg:w-auto! lg:min-w-0 lg:flex-1 lg:shrink!" points={points} selected={selected?.slug} onSelect={setPicked} user={user} onLocate={locate} fit={fit} wheelZoom>
        {selected && <section aria-label="Seçilmiş vakansiya" aria-live="polite" className="absolute bottom-[60px] left-20 z-20 hidden w-[300px] flex-col items-start gap-2.5 rounded-[14px] bg-white p-[18px] lg:flex">
          <p className="text-[13px]/[18px] font-medium text-muted">{selected.company}</p>
          <h2 className="font-display text-[18px]/[25px] font-bold">{selected.title}</h2>
          <p className="text-[16px]/[22px] font-bold text-blue">{selected.salary}</p>
          <p className="text-[12px]/[17px] text-muted">{`${selected.place.split(",")[0]} · ${selected.distance}`}</p>
          <ButtonLink href={`/vakansiyalar/${selected.slug}`} className="w-full">Elana bax</ButtonLink>
        </section>}
      </CityMap>
      <section aria-label="Yaxın vakansiyalar" className="flex flex-col gap-4 lg:w-[420px] lg:shrink-0 lg:gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-[18px]/[25px] font-bold lg:text-[20px]/[28px]">{near.length} yaxın vakansiya</h2>
          <ButtonLink href="/axtaris" variant="secondary" className="hidden w-[92px] lg:inline-flex">Filtrlər</ButtonLink>
        </div>
        {denied && <p role="alert" className="text-[13px]/[18px] text-danger">Mövqeyini müəyyən etmək mümkün olmadı. Məsafələr Bakının mərkəzindən göstərilir.</p>}
        {list.map((j, i) => (
          <div key={j.slug} className={cx("flex md:w-[354px] lg:w-full", i > 0 && "hidden lg:flex")}><VacancyCard job={j} /></div>
        ))}
        {selected
          ? <ButtonLink href={`/vakansiyalar/${selected.slug}`} className="w-full lg:hidden">Elana bax</ButtonLink>
          : <p className="rounded-2xl border border-line bg-white p-5 text-[14px]/[20px] text-muted">Hələ aktiv elan yoxdur. Yeni elanlar burada görünəcək.</p>}
      </section>
    </div>
  );
}
