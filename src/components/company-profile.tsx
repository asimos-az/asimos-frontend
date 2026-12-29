"use client";

import { useState } from "react";
import { ApiError, errorText } from "@/lib/api";
import { allFields, filledCount, type CompanyValues } from "@/lib/company-form";
import { me, type OwnCompany } from "@/lib/session";
import { CompanyForm, Notice } from "./company-form";
import { usePanel } from "./panel-context";
import { CvEntry, PanelPage } from "./panel-ui";
import { Button, ButtonLink, cx, PageTitle } from "./ui";

/** Profil ilk dəfə saxlanandan sonra forma yeni məlumatla yenidən açılır. */
export function CompanyProfile() {
  const { company } = usePanel();
  return <ProfileForm key={company ? "saved" : "new"} />;
}

function ProfileForm() {
  const { company, setCompany } = usePanel();
  const [values, setValues] = useState<CompanyValues>(() => Object.fromEntries(allFields.map((f) => [f.key, String(company?.[f.key] ?? "")])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [saved, setSaved] = useState(false);
  const filled = filledCount(values);
  const done = filled === allFields.length;
  return (
    <PanelPage>
      <PageTitle>{company ? "Şirkət profili" : "Şirkət profilini tamamla"}</PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Vakansiya yerləşdirmək üçün tələb olunan məlumatlar.</p>
      {!company && !tried ? (
        <Notice tone="todo" title="Profilin tamamlanması məcburidir">Şirkət və məsul şəxs haqqında bütün məcburi xanaları doldurmadan vakansiya yerləşdirə bilməzsiniz.</Notice>
      ) : !company && done ? (
        <Notice tone="ok" title="Profil məlumatları tamamlanıb">Bütün xanalar doldurulub. Məlumatları saxladıqdan sonra vakansiya yerləşdirə bilərsiniz.</Notice>
      ) : done ? (
        <Notice tone="ok" title="Profil məlumatları tamamlanıb">Bütün tələb olunan məlumatlar saxlanılıb. Vakansiya yerləşdirə bilərsiniz.</Notice>
      ) : (
        <Notice tone="error" title="Məcburi məlumatlar tamamlanmayıb">Bütün 12 məcburi xananı doldurun. Məlumatlar tamamlanana qədər vakansiya yerləşdirilə bilməz.</Notice>
      )}
      {!company && <Progress filled={filled} total={allFields.length} />}
      {company && <div className="max-lg:order-1">
        <CvEntry title="CV analiz aləti" text="Şirkətinizə gələn CV-ləri vakansiya tələbləri ilə müqayisə edin." href="/panel/cv-analiz" action="CV analizinə keç" />
      </div>}
      <CompanyForm
        values={values}
        onChange={(k, v) => {
          setValues((s) => ({ ...s, [k]: v }));
          setErrors((s) => ({ ...s, [k]: "" }));
          setSaved(false);
        }}
        showErrors={tried}
        errors={errors}
        onSubmit={async () => {
          setTried(true);
          if (busy) return;
          if (!done) return company ? undefined : window.scrollTo({ top: 0, behavior: "smooth" });
          setBusy(true);
          setProblem("");
          try {
            setCompany((await me<{ company: OwnCompany }>("/company", "PUT", values)).company);
            setSaved(true);
            if (!company) window.scrollTo({ top: 0 });
          } catch (e) {
            if (e instanceof ApiError) setErrors(e.fields);
            setProblem(e instanceof ApiError && Object.keys(e.fields).length ? "Qeyd olunan xanaları düzəldin." : errorText(e));
          } finally {
            setBusy(false);
          }
        }}
        actions={
          <>
            {problem && <p role="alert" className="self-center text-[13px]/[18px] text-danger">{problem}</p>}
            <Button type="submit" disabled={busy} className="w-full lg:w-60">{busy ? "Saxlanılır…" : saved ? "Saxlanıldı ✓" : company ? "Dəyişiklikləri saxla" : "Profili tamamla və saxla"}</Button>
            {company && <ButtonLink href="/panel" variant="secondary" className="w-full lg:w-[220px]">İdarəetmə panelinə keç</ButtonLink>}
          </>
        }
      />
    </PanelPage>
  );
}

function Progress({ filled, total }: { filled: number; total: number }) {
  const percent = Math.round((filled / total) * 100);
  return (
    <section className="flex flex-col gap-3 rounded-[14px] border border-line bg-white p-[18px]">
      <div className="flex items-center justify-between text-[14px]/[20px]">
        <h2 className="font-semibold">Profilin tamamlanması</h2>
        <span className={cx("font-bold", filled === total ? "text-blue" : "text-orange")}>{percent}%</span>
      </div>
      <div role="progressbar" aria-label="Profilin tamamlanması" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100} className="h-2 overflow-hidden rounded bg-gray">
        <div className="h-full rounded bg-blue transition-[width]" style={{ width: `${percent}%` }} />
      </div>
      <p className="text-[12px]/[17px] font-medium text-muted">{filled}/{total} məcburi məlumat doldurulub</p>
    </section>
  );
}
