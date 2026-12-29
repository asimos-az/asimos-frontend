import type { Metadata } from "next";
import { Suspense } from "react";
import { Loading } from "@/components/load-state";
import { PanelChrome } from "@/components/panel-chrome";

export const metadata: Metadata = { title: { default: "İşəgötürən paneli", template: "%s · Asimos" } };

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<Loading className="min-h-dvh" />}><PanelChrome>{children}</PanelChrome></Suspense>;
}
