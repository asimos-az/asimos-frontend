"use client";

import { useRouter } from "next/navigation";
import { createContext, use, type ReactNode } from "react";
import { getOwnCompany, getSession, useLoad, type OwnCompany } from "@/lib/session";
import { LoadError, Loading } from "./load-state";

type Panel = { company?: OwnCompany; email: string; setCompany: (c: OwnCompany) => void };
type Loaded = { company: OwnCompany | null; email: string } | null;
const Context = createContext<Panel | null>(null);

/** Panel yalnız giriş etmiş və profilini tamamlamış şirkətə açılır. Əsas yoxlama API və bazadadır. */
export function usePanelAccess() {
  const router = useRouter();
  const access = useLoad<Loaded>("panel", async () => {
    const session = await getSession();
    return session && { company: await getOwnCompany(), email: session.user.email ?? "" };
  }, {
    onFresh: (fresh) => {
      if (!fresh) router.replace("/isegoturen");
      else if (!fresh.company?.complete) router.replace("/qeydiyyat");
    },
  });
  const company = access.data?.company;
  return { ...access, company: company?.complete ? company : undefined };
}

export function PanelProvider({ access, children }: { access: ReturnType<typeof usePanelAccess>; children: ReactNode }) {
  const { company, data, error, reload, setData } = access;
  if (!company) return error ? <div className="p-[18px] lg:p-8"><LoadError message={error} onRetry={reload} /></div> : <Loading className="min-h-[60dvh]" />;
  const email = data?.email ?? "";
  return <Context value={{ company, email, setCompany: (c) => setData({ company: c, email }) }}>{children}</Context>;
}

export function usePanel() {
  const panel = use(Context);
  if (!panel?.company) throw new Error("usePanel yalnız panel daxilində işləyir");
  return { ...panel, company: panel.company };
}
