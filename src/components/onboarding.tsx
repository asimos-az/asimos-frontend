"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ApiError, errorText } from "@/lib/api";
import { allFields, filledCount, type CompanyValues } from "@/lib/company-form";
import { getOwnCompany, getSession, me, useLoad } from "@/lib/session";
import { CompanyForm, Notice } from "./company-form";
import { LoadError, Loading } from "./load-state";
import { Button, cx } from "./ui";

/** Google-dan qayıdan istifadəçi: profili tamdırsa panelə, girişi yoxdursa giriş səhifəsinə keçir. */
export function Onboarding() {
  const router = useRouter();
  const { data, error, reload } = useLoad("onboarding", async () => ((await getSession()) ? ((await getOwnCompany())?.complete ? "/panel" : "form") : "/isegoturen"), {
    onFresh: (next) => {
      if (next !== "form") router.replace(next);
    },
  });
  if (data === "form") return <ProfileForm />;
  return error ? <div className="p-[18px] lg:px-[72px]"><LoadError message={error} onRetry={reload} /></div> : <Loading className="min-h-[60dvh]" />;
}

function ProfileForm() {
  const router = useRouter();
  const [values, setValues] = useState<CompanyValues>({});
  const [tried, setTried] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const total = allFields.length;
  const filled = filledCount(values);
  const done = filled === total;
  const percent = Math.round((filled / total) * 100);

  const submit = async () => {
    setTried(true);
    if (!done) return window.scrollTo({ top: 0, behavior: "smooth" });
    setBusy(true);
    setProblem("");
    try {
      await me("/company", "PUT", values);
      router.push("/panel");
    } catch (e) {
      if (e instanceof ApiError) setErrors(e.fields);
      setProblem(e instanceof ApiError && Object.keys(e.fields).length ? "Qeyd olunan xanaları düzəldin." : errorText(e));
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="flex flex-col gap-4 p-[18px] lg:gap-5 lg:px-[72px] lg:pt-8 lg:pb-10">
      <h1 className="font-display text-[28px]/[39px] font-bold lg:text-[30px]/[42px]">Şirkət profilini tamamla</h1>
      <p className="text-[13px]/[18px] text-muted lg:text-[14px]/[20px]">İşəgötürən hesabının ilkin quraşdırılması.</p>
      {done ? (
        <Notice tone="ok" title="Profil məlumatları tamamlanıb">Bütün xanalar doldurulub. Məlumatları saxladıqdan sonra vakansiya yerləşdirə bilərsiniz.</Notice>
      ) : tried ? (
        <Notice tone="error" title="Məcburi məlumatlar tamamlanmayıb">Bütün 12 məcburi xananı doldurun. Məlumatlar tamamlanana qədər vakansiya yerləşdirilə bilməz.</Notice>
      ) : (
        <Notice tone="todo" title="Profilin tamamlanması məcburidir">Şirkət və məsul şəxs haqqında bütün məcburi xanaları doldurmadan vakansiya yerləşdirə bilməzsiniz.</Notice>
      )}
      <div className="flex flex-col gap-4 lg:flex-row-reverse lg:items-start lg:gap-6">
        <aside className="flex flex-col gap-3.5 lg:w-[396px] lg:shrink-0">
          <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-white p-[18px]">
            <div className="flex items-center justify-between text-[14px]/[20px]">
              <h2 className="font-semibold">Profilin tamamlanması</h2>
              <span className={cx("font-bold", done ? "text-blue" : "text-orange")}>{percent}%</span>
            </div>
            <div role="progressbar" aria-label="Profilin tamamlanması" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded bg-gray">
              <div className="h-full rounded bg-blue transition-[width]" style={{ width: `${percent}%` }} />
            </div>
            <p className="text-[12px]/[17px] font-medium text-muted">{filled}/{total} məcburi məlumat doldurulub</p>
            {!done && (
              <>
                <p className="flex h-[46px] items-center justify-center rounded-[10px] bg-gray text-[13px]/[18px] font-semibold text-muted">Elan yerləşdirmək bağlıdır</p>
                <p className="text-[12px]/[17px] text-muted">Profil tamamlandıqdan sonra bu imkan aktiv olacaq.</p>
              </>
            )}
          </section>
          <section className="hidden flex-col gap-2.5 rounded-[14px] border border-line bg-white p-[18px] lg:flex">
            <h2 className="font-display text-[18px]/[25px] font-bold">Növbəti addım</h2>
            <p className="text-[14px]/[20px] text-muted">Məlumatlar saxlanıldıqdan sonra vakansiyalarınızı yarada və müraciətləri idarə edə biləcəksiniz.</p>
          </section>
        </aside>
        <CompanyForm
          className="lg:flex-1"
          values={values}
          onChange={(k, v) => {
            setValues((s) => ({ ...s, [k]: v }));
            setErrors((s) => ({ ...s, [k]: "" }));
          }}
          errors={errors}
          showErrors={tried}
          onSubmit={submit}
          actions={
            <>
              {problem && <p role="alert" className="self-center text-[13px]/[18px] text-danger">{problem}</p>}
              <Button type="submit" disabled={busy} className="w-full lg:w-60">{busy ? "Saxlanılır…" : "Profili tamamla və saxla"}</Button>
            </>
          }
        />
      </div>
    </main>
  );
}
