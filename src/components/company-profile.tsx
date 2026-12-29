"use client";

import { useState } from "react";
import { allFields, filledCount, sampleCompany } from "@/lib/company-form";
import { CompanyForm, Notice } from "./company-form";
import { CvEntry, PanelPage } from "./panel-ui";
import { Button, ButtonLink, PageTitle } from "./ui";

export function CompanyProfile() {
  const [values, setValues] = useState(sampleCompany);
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
          setSaved(false);
        }}
        showErrors={tried}
        onSubmit={() => {
          setTried(true);
          setSaved(done);
        }}
        actions={
          <>
            <Button type="submit" className="w-full lg:w-60">{saved ? "Saxlanıldı ✓" : "Dəyişiklikləri saxla"}</Button>
            <ButtonLink href="/panel" variant="secondary" className="w-full lg:w-[220px]">İdarəetmə panelinə keç</ButtonLink>
          </>
        }
      />
    </PanelPage>
  );
}
