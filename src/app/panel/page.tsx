import { CvEntry, Kpi, PanelPage } from "@/components/panel-ui";
import { PostTable } from "@/components/post-list";
import { ButtonLink, Chip, Divider } from "@/components/ui";
import { posts } from "@/lib/data";

const activity = [
  { day: "B.e.", count: 4, height: 35 },
  { day: "Ç.a.", count: 9, height: 72 },
  { day: "Ç.", count: 14, height: 108 },
  { day: "C.a.", count: 10, height: 83 },
  { day: "C.", count: 19, height: 148 },
  { day: "Ş.", count: 8, height: 65 },
  { day: "B.", count: 14, height: 114 },
];
const events = [
  { title: "Frontend Developer · yeni müraciət", time: "10 dəq əvvəl" },
  { title: "UI/UX Designer · 5 yeni baxış", time: "1 saat əvvəl" },
  { title: "Vakansiya uğurla yayımlandı", time: "Dünən" },
];

export default function DashboardPage() {
  const card = "rounded-[14px] border border-line bg-white p-5";
  return (
    <PanelPage>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-display text-[25px]/[35px] font-bold lg:text-[30px]/[42px]">Salam, Nexa Studio!</h1>
          <p className="hidden text-[14px]/[20px] text-muted lg:block">Komandana yeni istedadlar tapmağa başla.</p>
        </div>
        <ButtonLink href="/panel/vakansiyalar/yeni" className="w-full lg:w-[205px]">+ Vakansiya yerləşdir</ButtonLink>
      </div>
      <div className="grid grid-cols-2 gap-x-2.5 gap-y-4 max-lg:order-1 lg:grid-cols-4 lg:gap-4">
        <Kpi label="Aktiv vakansiyalar" value="8" note="+2 bu ay" />
        <Kpi label="Yeni müraciətlər" value="24" note="+12 son 7 gün" />
        <Kpi label="Ümumi müraciətlər" value="128" note="Son 30 gün" />
        <Kpi label="Elan baxışları" value="3 450" note="+18% bu ay" />
      </div>
      <CvEntry title="CV analiz aləti" text="Müraciətlərdəki CV-lərin tələblərə uyğunluğunu yoxlayın." href="/panel/cv-analiz" action="CV analizinə keç" />
      <div className="hidden items-start gap-4 lg:flex">
        <section className={`${card} flex min-w-0 flex-1 flex-col gap-[18px]`}>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-[20px]/[28px] font-bold">Müraciət aktivliyi</h2>
            <Chip>Son 7 gün</Chip>
          </div>
          <ol className="flex h-[196px] items-end gap-4">
            {activity.map((d) => (
              <li key={d.day} className="flex w-20 min-w-0 flex-col items-center gap-[7px] text-[12px]/[17px] text-muted">
                <span className="font-medium">{d.count}</span>
                <span aria-hidden className="w-[43px] max-w-full rounded-[7px] bg-blue" style={{ height: d.height }} />
                <span>{d.day}</span>
              </li>
            ))}
          </ol>
        </section>
        <section className={`${card} flex w-[400px] shrink-0 flex-col gap-4`}>
          <h2 className="font-display text-[20px]/[28px] font-bold">Son fəaliyyətlər</h2>
          {events.map((e) => (
            <div key={e.title} className="contents">
              <p className="text-[14px]/[20px] font-semibold">{e.title}</p>
              <p className="text-[12px]/[17px] text-muted">{e.time}</p>
              <Divider />
            </div>
          ))}
        </section>
      </div>
      <div className="hidden items-center justify-between lg:flex">
        <h2 className="font-display text-[22px]/[31px] font-bold">Son vakansiyalar</h2>
        <ButtonLink href="/panel/vakansiyalar" variant="secondary" className="w-[140px]">Hamısına bax</ButtonLink>
      </div>
      <PostTable items={posts} />
      <section className="order-2 flex flex-col gap-4 lg:hidden">
        <h2 className="font-display text-[20px]/[28px] font-bold">Vakansiyalarım</h2>
        {["Satış üzrə mütəxəssis", "Frontend Developer"].map((title) => (
          <article key={title} className="flex flex-col gap-2.5 rounded-[14px] border border-line bg-white p-4">
            <h3 className="font-display text-[18px]/[25px] font-bold">{title}</h3>
            <p className="text-[13px]/[18px] whitespace-pre text-muted">Aktiv  ·  24 müraciət</p>
            <ButtonLink href="/panel/vakansiyalar/yeni" variant="secondary" className="w-full">Redaktə et</ButtonLink>
          </article>
        ))}
      </section>
    </PanelPage>
  );
}
