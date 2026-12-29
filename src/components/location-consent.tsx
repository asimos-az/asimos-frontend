"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button, ButtonLink, Icon } from "./ui";

export function LocationConsent() {
  const router = useRouter();
  const [state, setState] = useState<"idle" | "asking" | "denied">("idle");
  const ask = () => {
    if (!navigator.geolocation) return setState("denied");
    setState("asking");
    navigator.geolocation.getCurrentPosition(
      () => {
        setState("idle");
        router.push("/xerite");
      },
      () => setState("denied"),
      { timeout: 10000 },
    );
  };
  return (
    <section className="flex w-full flex-col items-center gap-4 rounded-[18px] border border-line bg-white p-[22px] text-center lg:w-[540px] lg:rounded-3xl lg:p-[38px]">
      <span className="flex size-[68px] items-center justify-center rounded-full bg-sky lg:size-[72px]"><Icon name="location" size={34} /></span>
      <h1 className="font-display text-[26px]/[36px] font-bold lg:text-[30px]/[42px]">Sənə yaxın işləri göstərək?</h1>
      <p className="text-[14px]/[20px] text-muted lg:hidden">Mövqeyinə əsasən ən yaxın vakansiyaları ilk sırada göstəririk.</p>
      <p className="hidden text-[15px]/[21px] text-muted lg:block">Cari mövqeyindən istifadə edərək ən yaxın vakansiyaları ilk sırada göstəririk.</p>
      <Button onClick={ask} disabled={state === "asking"} className="w-full">Məkanımı müəyyən et</Button>
      <ButtonLink href="/axtaris" variant="secondary" className="w-full">Şəhəri özüm seçəcəyəm</ButtonLink>
      {state === "denied" && <p role="alert" className="text-[13px]/[18px] text-danger">Mövqeyini müəyyən etmək mümkün olmadı. Şəhəri özün seçə bilərsən.</p>}
      <p className="hidden text-[12px]/[17px] text-muted lg:block">Məkan icazəsi vermədən də axtarış edə bilərsən.</p>
    </section>
  );
}
