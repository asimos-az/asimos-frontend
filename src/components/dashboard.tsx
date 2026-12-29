"use client";

import { formatAgo, formatNumber } from "@/lib/format";
import { getOwnJobs, me, useLoad, type Dashboard as Data } from "@/lib/session";
import { CompanyProfile } from "./company-profile";
import { LoadError, Loading } from "./load-state";
import { usePanel } from "./panel-context";
import { CvEntry, Kpi, PanelPage } from "./panel-ui";
import { PostCard, PostTable } from "./post-list";
import { ButtonLink, Chip, Divider } from "./ui";

const days = ["B.", "B.e.", "Ç.a.", "Ç.", "C.a.", "C.", "Ş."];

/** Yeni hesabda kabinet şirkət məlumatları forması ilə açılır, saxlanan kimi icmal görünür. */
export function Dashboard() {
  const { company } = usePanel();
  return company ? <Overview name={company.name} /> : <CompanyProfile />;
}

function Overview({ name }: { name: string }) {
  const { data, error, reload } = useLoad("dashboard", async () => {
    const [stats, jobs] = await Promise.all([me<Data>("/dashboard"), getOwnJobs()]);
    return { ...stats, jobs };
  });
  const card = "rounded-[14px] border border-line bg-white p-5";
  const max = Math.max(1, ...(data?.activity.map((d) => d.count) ?? []));
  return (
    <PanelPage>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-display text-[25px]/[35px] font-bold break-words lg:text-[30px]/[42px]">Salam, {name}!</h1>
          <p className="hidden text-[14px]/[20px] text-muted lg:block">Komandana yeni istedadlar tapmağa başla.</p>
        </div>
        <ButtonLink href="/panel/vakansiyalar/yeni" className="w-full lg:w-[205px]">+ Vakansiya yerləşdir</ButtonLink>
      </div>
      {error && <LoadError message={error} onRetry={reload} />}
      {!data ? !error && <Loading /> : (
        <>
          <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 max-lg:order-1 lg:grid-cols-4 lg:gap-4">
            <Kpi label="Aktiv vakansiyalar" value={formatNumber(data.activeJobs)} note="Hazırda yayımda" />
            <Kpi label="Yeni müraciətlər" value={formatNumber(data.newApplications)} note="Baxılmayıb" />
            <Kpi label="Ümumi müraciətlər" value={formatNumber(data.totalApplications)} note="Bütün vakansiyalar üzrə" />
            <Kpi label="Elan baxışları" value={formatNumber(data.views)} note="Bütün vakansiyalar üzrə" />
          </div>
          <CvEntry title="CV analiz aləti" text="Müraciətlərdəki CV-lərin tələblərə uyğunluğunu yoxlayın." href="/panel/cv-analiz" action="CV analizinə keç" />
          <div className="hidden items-start gap-4 lg:flex">
            <section className={`${card} flex min-w-0 flex-1 flex-col gap-[18px]`}>
              <div className="flex items-center justify-between">
                <h2 className="font-display text-[20px]/[28px] font-bold">Müraciət aktivliyi</h2>
                <Chip>Son 7 gün</Chip>
              </div>
              <ol className="flex h-[196px] items-end gap-4">
                {data.activity.map((d) => (
                  <li key={d.date} className="flex w-20 min-w-0 flex-col items-center gap-[7px] text-[12px]/[17px] text-muted">
                    <span className="font-medium">{d.count}</span>
                    <span aria-hidden className="w-[43px] max-w-full rounded-[7px] bg-blue" style={{ height: d.count ? Math.max(8, Math.round((d.count / max) * 148)) : 2 }} />
                    <span>{days[new Date(d.date).getUTCDay()]}</span>
                  </li>
                ))}
              </ol>
            </section>
            <section className={`${card} flex w-[400px] shrink-0 flex-col gap-4`}>
              <h2 className="font-display text-[20px]/[28px] font-bold">Son fəaliyyətlər</h2>
              {!data.recentApplications.length && <p className="text-[14px]/[20px] text-muted">Hələ müraciət yoxdur.</p>}
              {data.recentApplications.slice(0, 3).map((a) => (
                <div key={a.id} className="contents">
                  <p className="text-[14px]/[20px] font-semibold">{a.job.title} · yeni müraciət</p>
                  <p className="text-[12px]/[17px] text-muted">{formatAgo(a.createdAt)}</p>
                  <Divider />
                </div>
              ))}
            </section>
          </div>
          <div className="hidden items-center justify-between lg:flex">
            <h2 className="font-display text-[22px]/[31px] font-bold">Son vakansiyalar</h2>
            <ButtonLink href="/panel/vakansiyalar" variant="secondary" className="w-[140px]">Hamısına bax</ButtonLink>
          </div>
          {data.jobs.length ? <PostTable items={data.jobs.slice(0, 4)} /> : <p className="hidden text-[14px]/[20px] text-muted lg:block">Hələ vakansiya yoxdur. İlk elanını yerləşdir.</p>}
          <section className="order-2 flex flex-col gap-4 lg:hidden">
            <h2 className="font-display text-[20px]/[28px] font-bold">Vakansiyalarım</h2>
            {!data.jobs.length && <p className="text-[14px]/[20px] text-muted">Hələ vakansiya yoxdur. İlk elanını yerləşdir.</p>}
            {data.jobs.slice(0, 2).map((j) => <PostCard key={j.id} job={j} />)}
          </section>
        </>
      )}
    </PanelPage>
  );
}
