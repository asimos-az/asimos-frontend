import type { Metadata } from "next";
import { PanelChrome } from "@/components/panel-chrome";

export const metadata: Metadata = { title: { default: "İşəgötürən paneli", template: "%s · Asimos" } };

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return <PanelChrome>{children}</PanelChrome>;
}
