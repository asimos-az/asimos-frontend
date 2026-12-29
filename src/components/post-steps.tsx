import { cx } from "./ui";

const steps = ["Əsas məlumatlar", "Tələblər və ünvan", "Yoxla və yayımla"];
const captions = ["Əsas məlumatlar", "Tələblər və iş yeri", "Yoxla və yayımla"];

export function PostSteps({ current }: { current: 1 | 2 | 3 }) {
  return (
    <>
      <p className="text-[13px]/[18px] text-muted lg:hidden">{captions[current - 1]} · {current}/3</p>
      <div aria-hidden className="flex gap-1.5 lg:hidden">
        {steps.map((s, i) => <span key={s} className={cx("h-[5px] flex-1 rounded-[3px]", i < current ? "bg-blue" : "bg-line")} />)}
      </div>
      <ol className="hidden gap-3 lg:flex">
        {steps.map((s, i) => {
          const on = i + 1 === current;
          // Birinci addımda nömrələr dairədədir, sonrakılarda mətnlə yazılır (Figma 11, 12, 18).
          return (
            <li key={s} aria-current={on ? "step" : undefined} className={cx("flex flex-1 items-center gap-3 rounded-xl px-3.5 font-semibold whitespace-pre", current === 1 ? "h-[58px] text-[13px]/[18px]" : "h-12 text-[14px]/[20px]", on ? "bg-sky text-blue" : "bg-white text-muted")}>
              {current === 1 ? (
                <>
                  <span className={cx("flex size-[30px] items-center justify-center rounded-full text-[14px]/[20px]", on ? "bg-blue text-white" : "bg-gray text-muted")}>{i + 1}</span>
                  <span>{s}</span>
                </>
              ) : i + 1 < current ? `✓ ${s}` : `${i + 1}  ${s}`}
            </li>
          );
        })}
      </ol>
    </>
  );
}
