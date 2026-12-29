"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { findJob, type Job } from "@/lib/data";
import { Button, ButtonLink, cx, Icon } from "./ui";
import { ChatVacancyCard } from "./vacancy-card";

const EX = {
  frontend: "Bakıda minimum 2 000 ₼ maaşlı frontend işi axtarıram.",
  any: "Mənə iş tap",
  high: "Frontend işi olsun, maaş minimum 4 000 ₼.",
  narrow: "Yalnız Yasamalda hibrid işləri göstər.",
};

type View = "new" | "searching" | "results" | "refined" | "empty" | "ask";
type State = { view: View; query: string; first: string };
const START: State = { view: "new", query: "", first: "" };

/** Demo cavab məntiqi: dizayndakı ssenariləri təkrarlayır. TODO: real AI axtarış API-si ilə əvəz et. */
function answer(query: string, first: string): View {
  const q = query.toLocaleLowerCase("az");
  const pay = Number(/(\d[\d\s]*\d)/.exec(q)?.[1].replace(/\s/g, "") ?? 0);
  if (pay > 3000) return "empty";
  if (first && /yasamal|hibrid/.test(q)) return "refined";
  if (/front|react|developer|proqram|it və texnologiya/.test(q)) return "results";
  return "ask";
}

/** URL-dəki ?q= sorğusu ilə başlayır; hər yeni sorğu üçün söhbət sıfırdan qurulur. */
export function AiChat() {
  const q = useSearchParams().get("q")?.trim() ?? "";
  return <Conversation key={q} initial={q} />;
}

export function Conversation({ initial = "" }: { initial?: string }) {
  const [state, setState] = useState<State>(initial ? { view: "searching", query: initial, first: "" } : START);
  const [draft, setDraft] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const { view, query, first } = state;
  const searching = view === "searching";

  useEffect(() => {
    if (!searching) return;
    const t = setTimeout(() => setState((s) => ({ ...s, view: answer(s.query, s.first) })), 1400);
    return () => clearTimeout(t);
  }, [searching, query]);

  const ask = (text: string) => {
    const value = text.trim();
    if (!value || searching) return;
    setDraft("");
    setState((s) => ({ view: "searching", query: value, first: s.view === "results" ? s.query : s.first }));
    scroller.current?.scrollTo({ top: 0 });
  };
  const reset = () => {
    setDraft("");
    setState(START);
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (searching) reset();
    else ask(draft);
  };

  const pad = "px-[18px] lg:px-[max(18px,calc((100%-982px)/2))]";
  const jobs = [findJob("frontend-developer"), findJob("react-developer")].filter((j): j is Job => !!j);

  return (
    <main className="flex h-[calc(100dvh-144px)] flex-col lg:h-[calc(100dvh-82px)]">
      <div className={cx("flex h-[60px] shrink-0 items-center justify-between gap-3 bg-white md:h-[70px]", pad)}>
        <div className="flex min-w-0 flex-col gap-[3px]">
          <h1 className="font-display text-[20px]/[29px] font-bold text-navy md:text-[24px]/[35px]">AI iş axtarışı</h1>
          <p className="text-[12px]/[17px] text-muted">Söhbətlə vakansiya tap</p>
        </div>
        <Button size="sm" variant={view === "new" ? "chatMuted" : "chat"} onClick={reset} className="h-[42px] w-32 md:w-[145px]">+ Yeni axtarış</Button>
      </div>

      <div ref={scroller} role="log" aria-live="polite" aria-busy={searching} className={cx("flex min-h-0 flex-1 flex-col gap-3.5 overflow-y-auto pt-[18px] pb-5 *:shrink-0", pad)}>
        {view === "new" && (
          <>
            <section className="flex flex-col gap-3 rounded-2xl bg-warm p-5">
              <span aria-hidden className="flex size-11 items-center justify-center rounded-xl bg-navy font-display text-[25px]/[36px] font-bold text-white">a.</span>
              <h2 className="font-display text-[26px]/[38px] font-bold text-navy md:text-[34px]/[49px]">Hansı işi axtarırsan?</h2>
              <p className="text-[15px]/[22px] text-muted">Vəzifəni, maaşını, yaşadığın yeri və iş rejimini bir cümlə ilə yaz. Uyğun elanlar söhbətdə görünəcək.</p>
            </section>
            <h3 className="text-[15px]/[22px] font-semibold">Nümunə axtarışlar</h3>
            <Example onClick={ask}>{EX.frontend}</Example>
            <Example onClick={ask}>{EX.any}</Example>
            <Example onClick={ask}>{EX.high}</Example>
          </>
        )}

        {view === "refined" && (
          <>
            <UserMessage>{first}</UserMessage>
            <Reply>2 uyğun vakansiya tapılmışdı.</Reply>
            <Button size="sm" variant="chat" className="h-10 w-full self-start md:w-[250px]" onClick={() => setState({ view: "results", query: first, first: "" })}>Əvvəlki 2 nəticəyə bax</Button>
          </>
        )}

        {view !== "new" && <UserMessage>{query}</UserMessage>}

        {searching && (
          <>
            <Reply>Elanları tələblərinlə müqayisə edirəm…</Reply>
            <section className="flex flex-col gap-[9px] rounded-xl border border-line bg-white p-4">
              <h2 className="text-[16px]/[23px] font-semibold text-navy">Uyğun vakansiyalar axtarılır</h2>
              <p className="text-[13px]/[19px] text-muted">Məkan, vəzifə və maaş aralığı yoxlanılır.</p>
              <div className="h-[7px] overflow-hidden rounded-[10px] bg-gray"><div className="h-full w-[57%] animate-pulse rounded-[10px] bg-blue" /></div>
            </section>
          </>
        )}

        {view === "results" && (
          <>
            <Reply>Bakıda tələblərinə uyğun 2 frontend vakansiyası tapdım. Maaş aralıqları 2 000 ₼-dan başlayır. Ən yaxın elanı əvvəl göstərirəm.</Reply>
            <div className="grid gap-2.5 md:grid-cols-2 md:gap-3">{jobs.map((j) => <ChatVacancyCard key={j.slug} job={j} />)}</div>
            <ButtonLink href="/xerite" size="sm" variant="chat" className="h-11 w-full md:w-[154px]">Xəritəyə keç</ButtonLink>
            <p className="text-[13px]/[19px] text-muted">Nəticələri daraltmaq üçün belə də yaza bilərsən:</p>
            <Example onClick={ask}>{EX.narrow}</Example>
            <Example onClick={ask}>{EX.high}</Example>
          </>
        )}

        {view === "refined" && (
          <>
            <Reply>Axtarışı Yasamal rayonu və hibrid iş rejiminə uyğun daraltdım. İndi yalnız bir vakansiya qalır.</Reply>
            <ChatVacancyCard job={jobs[0]} />
            <Example onClick={ask}>{EX.high}</Example>
          </>
        )}

        {view === "empty" && (
          <>
            <Reply>Bu tələblərə tam uyğun vakansiya tapa bilmədim. Maaş aralığını genişləndirə və ya yaxın rayonları da axtarışa əlavə edə bilərik.</Reply>
            <section className="flex flex-col gap-2 rounded-[14px] border border-line bg-white p-[18px]">
              <h2 className="font-display text-[19px]/[28px] font-bold">Uyğun vakansiya yoxdur</h2>
              <p className="text-[14px]/[20px] text-muted">Mövcud nəticələr arasında minimum 4 000 ₼ maaşı təsdiqlənən frontend elanı yoxdur.</p>
              <Button size="sm" className="h-11" onClick={() => ask(EX.frontend)}>2 000 ₼-dan başlayan işlər</Button>
            </section>
            <Example onClick={reset}>Yeni axtarış başlat</Example>
          </>
        )}

        {view === "ask" && (
          <>
            <Reply>Əlbəttə. Daha uyğun vakansiyalar tapmağım üçün hansı sahədə işləmək istədiyini, şəhəri və varsa maaş gözləntini yaza bilərsən?</Reply>
            <Example onClick={ask}>{EX.frontend}</Example>
          </>
        )}
      </div>

      <div className={cx("shrink-0 bg-white py-2.5", pad)}>
        <form onSubmit={submit} className="flex flex-col gap-2 rounded-[14px] border border-line bg-white p-3 focus-within:border-blue">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            disabled={searching}
            aria-label="Mesaj"
            placeholder={searching ? "Axtarış aparılır…" : view === "new" ? "İstədiyin işi yaz..." : "Axtarışı dəyişmək üçün əlavə şərt yaz..."}
            className="h-5 w-full text-[14px]/[20px] outline-none placeholder:text-muted placeholder:opacity-100"
          />
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-[5px] text-[12px]/[17px] font-medium text-muted"><Icon name="location" size={16} /><span>Bakı, Azərbaycan</span></p>
            <Button type="submit" size="sm" variant={searching ? "chat" : "primary"} className="h-10 w-[110px] md:w-32">{searching ? "Dayandır" : "Göndər ↑"}</Button>
          </div>
        </form>
      </div>
    </main>
  );
}

const UserMessage = ({ children }: { children: ReactNode }) => (
  <div className="flex justify-end">
    <p className="w-[308px] max-w-full rounded-[14px] bg-sky p-[13px] text-[15px]/[22px] font-medium md:w-[65%]">{children}</p>
  </div>
);

const Reply = ({ children }: { children: ReactNode }) => (
  <div className="flex gap-2.5">
    <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-[11px] bg-navy font-display text-[20px]/[29px] font-bold text-white">a.</span>
    <div className="flex min-w-0 flex-1 flex-col gap-[5px]">
      <p className="text-[12px]/[17px] font-semibold text-blue">asimos. · İş axtarış köməkçisi</p>
      <p className="text-[15px]/[22px]">{children}</p>
    </div>
  </div>
);

const Example = ({ children, onClick }: { children: string; onClick: (text: string) => void }) => (
  <button type="button" onClick={() => onClick(children)} className="flex min-h-[52px] w-full items-center justify-between gap-2.5 rounded-[11px] border border-line bg-white px-3 py-[11px] text-left transition-colors hover:border-blue">
    <span className="text-[14px]/[20px] font-medium text-navy">{children}</span>
    <span aria-hidden className="text-[18px]/[26px] font-medium text-blue">→</span>
  </button>
);
