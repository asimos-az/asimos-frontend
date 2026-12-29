"use client";

import { useRouter } from "next/navigation";
import { createContext, use, type ReactNode } from "react";
import { getOwnCompany, getSession, useLoad, type OwnCompany } from "@/lib/session";
import { Notice } from "./company-form";
import { LoadError, Loading } from "./load-state";
import { PanelPage } from "./panel-ui";
import { ButtonLink, PageTitle } from "./ui";

type Panel = { company?: OwnCompany; email: string; setCompany: (c: OwnCompany) => void };
type Loaded = { company: OwnCompany | null; email: string } | null;
const Context = createContext<Panel | null>(null);

/** Panel yalnız giriş etmiş istifadəçiyə açılır. Əsas yoxlama API və bazadadır. */
export function usePanelAccess() {
  const router = useRouter();
  const access = useLoad<Loaded>("panel", async () => {
    const session = await getSession();
    return session && { company: await getOwnCompany(), email: session.user.email ?? "" };
  }, {
    onFresh: (fresh) => {
      if (!fresh) router.replace("/isegoturen");
    },
  });
  const company = access.data?.company;
  return { ...access, company: company?.complete ? company : undefined };
}

export function PanelProvider({ access, children }: { access: ReturnType<typeof usePanelAccess>; children: ReactNode }) {
  const { company, data, error, reload, setData } = access;
  if (!data) return error ? <div className="p-[18px] lg:p-8"><LoadError message={error} onRetry={reload} /></div> : <Loading className="min-h-[60dvh]" />;
  const { email } = data;
  return <Context value={{ company, email, setCompany: (c) => setData({ company: c, email }) }}>{children}</Context>;
}

/** company yalnız şirkət profili tamamlanandan sonra olur; o vaxta qədər elan yerləşdirmək bağlıdır. */
export function usePanel() {
  const panel = use(Context);
  if (!panel) throw new Error("usePanel yalnız panel daxilində işləyir");
  return panel;
}

/** Yalnız profili tamamlanmış şirkət üçün olan səhifələr. */
export function CompanyOnly({ title, children }: { title: string; children: ReactNode }) {
  return usePanel().company ? children : <PanelPage><PageTitle>{title}</PageTitle><ProfileNeeded /></PanelPage>;
}

/** Profil tamamlanana qədər formaya aparan bildiriş; tamamlananda görünmür. */
export function ProfileNeeded() {
  if (usePanel().company) return null;
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="w-full">
        <Notice tone="todo" title="Profilin tamamlanması məcburidir">Şirkət və məsul şəxs haqqında bütün məcburi xanaları doldurmadan vakansiya yerləşdirə bilməzsiniz.</Notice>
      </div>
      <ButtonLink href="/panel/profil" className="w-full lg:w-60">Şirkət profilini doldur</ButtonLink>
    </div>
  );
}
