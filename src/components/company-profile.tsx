"use client";

import { useState } from "react";
import { ApiError, errorText } from "@/lib/api";
import { allFields, filledCount, type CompanyValues } from "@/lib/company-form";
import { me, type OwnCompany } from "@/lib/session";
import { CompanyForm, Notice } from "./company-form";
import { usePanel } from "./panel-context";
import { CvEntry, PanelPage } from "./panel-ui";
import { Button, ButtonLink, PageTitle } from "./ui";

export function CompanyProfile() {
  const { company, setCompany } = usePanel();
  const [values, setValues] = useState<CompanyValues>(() => Object.fromEntries(allFields.map((f) => [f.key, String(company[f.key] ?? "")])));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState("");
  const [busy, setBusy] = useState(false);
  const [tried, setTried] = useState(false);
  const [saved, setSaved] = useState(false);
  const done = filledCount(values) === allFields.length;
  return (
    <PanelPage>
      <PageTitle>Şirkət profili</PageTitle>
      <p className="hidden text-[14px]/[20px] text-muted lg:block">Vakansiya yerləşdirmək üçün tələb olunan məlumatlar.</p>
      {done ? (
        <Notice tone="ok" title="Profil məlumatları tamamlanıb">Bütün tələb olunan məlumatlar saxlanılıb. Vakansiya yerləşdirə bilərsiniz.</Notice>
      ) : (
        <Notice tone="error" title="Məcburi məlumatlar tamamlanmayıb">Bütün 12 məcburi xananı doldurun. Məlumatlar tamamlanana qədər vakansiya yerləşdirilə bilməz.</Notice>
      )}
      <div className="max-lg:order-1">
        <CvEntry title="CV analiz aləti" text="Şirkətinizə gələn CV-ləri vakansiya tələbləri ilə müqayisə edin." href="/panel/cv-analiz" action="CV analizinə keç" />
      </div>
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
          if (!done || busy) return;
          setBusy(true);
          setProblem("");
          try {
            setCompany((await me<{ company: OwnCompany }>("/company", "PUT", values)).company);
            setSaved(true);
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
            <Button type="submit" disabled={busy} className="w-full lg:w-60">{busy ? "Saxlanılır…" : saved ? "Saxlanıldı ✓" : "Dəyişiklikləri saxla"}</Button>
            <ButtonLink href="/panel" variant="secondary" className="w-full lg:w-[220px]">İdarəetmə panelinə keç</ButtonLink>
          </>
        }
      />
    </PanelPage>
  );
}
