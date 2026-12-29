"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MenuItem } from "./menu-item";
import { letterOf, toneOf } from "@/lib/format";
import { signOut } from "@/lib/session";
import { Overlay } from "./overlay";
import { PanelProvider, usePanelAccess } from "./panel-context";
import { cx, Divider, Icon, Logo, Monogram, type IconName } from "./ui";

const sections: { href: string; label: string; icon: IconName; also?: string }[] = [
  { href: "/panel", label: "İcmal", icon: "nav-grid" },
  { href: "/panel/vakansiyalar", label: "Vakansiyalar", icon: "nav-briefcase" },
  { href: "/panel/muracietler", label: "Müraciətlər", icon: "nav-users", also: "/panel/cv-analiz" },
  { href: "/panel/profil", label: "Şirkət profili", icon: "nav-home" },
  { href: "/panel/tenzimlemeler", label: "Tənzimləmələr", icon: "nav-settings" },
];
const tabs = [
  { href: "/panel", label: "İcmal", size: "text-[11px]/[15px]" },
  { href: "/panel/vakansiyalar", label: "Elanlar", size: "text-[11px]/[15px]" },
  { href: "/panel/muracietler", label: "Müraciətlər", size: "text-[11px]/[15px]" },
  { href: "/panel/cv-analiz", label: "CV analizi", size: "text-[12px]/[17px]" },
];
const matches = (path: string, href: string) => (href === "/panel" ? path === href : path.startsWith(href));

export function PanelChrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const access = usePanelAccess();
  const name = access.company?.name ?? "Hesab";
  const mark = { letter: letterOf(name), tone: access.company ? toneOf(access.company.slug) : ("navy" as const) };
  const current = sections.find((s) => matches(path, s.href) || (s.also && path.startsWith(s.also))) ?? sections[0];
  const account = { type: "button" as const, "aria-haspopup": "dialog" as const, "aria-label": `${name} — hesab menyusu`, onClick: () => setOpen(true) };

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Mobil və planşet */}
      <header className="bg-white lg:hidden">
        <div className="flex h-[68px] items-center justify-between px-[18px]">
          <Logo href="/panel" />
          <button {...account} className="flex h-11 items-center w-36 gap-2 rounded-[10px] bg-sky px-[7px]">
            <Monogram {...mark} className="size-[34px] text-[15.3px]/[21px]" />
            <span className="text-[12px]/[17px] min-w-0 flex-1 truncate text-left font-semibold">{name}</span>
            <span aria-hidden className="w-[9px] text-[16px]/[23px] font-bold text-navy">⌄</span>
          </button>
        </div>
        <nav aria-label="Panel menyusu" className="flex h-[54px] items-center px-2">
          {tabs.map((t) => {
            const on = matches(path, t.href);
            return (
              <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={cx("flex h-9 flex-1 items-center justify-center rounded-lg", t.size, on ? "bg-sky font-semibold text-blue" : t === tabs[2] && path.startsWith(tabs[3].href) ? "font-semibold text-muted" : "font-medium text-muted")}>
                {t.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Desktop */}
      <aside className="hidden w-[258px] shrink-0 bg-white lg:block">
        <div className="sticky top-0 flex flex-col items-start gap-3 p-6">
          <Logo href="/panel" />
          <p className="text-[12px]/[17px] font-medium text-muted">İşəgötürən paneli</p>
          <nav aria-label="Panel menyusu" className="mt-[34px] flex w-full flex-col gap-3">
            {sections.map((s) => (
              <Link key={s.href} href={s.href} aria-current={s === current ? "page" : undefined} className={cx("flex h-12 items-center gap-3 rounded-[10px] px-3.5 text-[14px]/[20px] transition-colors", s === current ? "bg-sky font-semibold text-blue" : "font-medium hover:bg-canvas")}>
                <Icon name={s.icon} size={18} />
                {s.label}
              </Link>
            ))}
          </nav>
          <div className="flex w-full flex-col items-start gap-3 text-[13px]/[18px] font-medium text-muted">
            <Divider />
            <a href="mailto:info@asimos.az" className="hover:text-blue">Yardım mərkəzi</a>
            <Link href="/" className="hover:text-blue">← Sayta qayıt</Link>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="hidden h-[76px] shrink-0 items-center justify-between bg-white px-6 lg:flex">
          <p className="text-[16px]/[22px] font-semibold">{current.label}</p>
          <button {...account} className="flex h-[46px] w-[188px] items-center gap-3 rounded-[10px] bg-sky px-2 text-left">
            <Monogram {...mark} className="size-9 text-[16.2px]/[23px]" />
            <span className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="text-[13px]/[18px] truncate font-semibold">{name}</span>
              <span className="text-[11px]/[15px] text-muted">İşəgötürən</span>
            </span>
            <span aria-hidden className="text-[16px]/[23px] font-bold text-navy">⌄</span>
          </button>
        </div>
        <main className="flex-1"><PanelProvider access={access}>{children}</PanelProvider></main>
      </div>

      <Overlay
        open={open}
        onClose={() => setOpen(false)}
        label="Hesabım"
        title="Hesabım"
        backdrop="backdrop:bg-ink/10"
        className="mt-[72px]! mr-3.5! w-[310px] flex-col items-start gap-2.5 rounded-[14px] border border-line p-3.5 open:flex md:w-80"
      >
        <div className="flex w-full items-center gap-2.5 rounded-[10px] bg-sky p-2.5">
          <Monogram {...mark} className="size-[42px] rounded-xl! font-sans! text-[18px]/[26px]" />
          <div className="flex min-w-0 flex-col gap-[3px]">
            <p className="text-[15px]/[21px] font-semibold break-words text-navy">{name}</p>
            <p className="text-[12px]/[17px] text-muted">İşəgötürən hesabı</p>
          </div>
        </div>
        <MenuItem href="/panel/profil" icon="account">Şirkət profili</MenuItem>
        <MenuItem href="/panel/tenzimlemeler" icon="settings">Hesab tənzimləmələri</MenuItem>
        <MenuItem href="/panel/cv-analiz" icon="briefcase">CV analiz mərkəzi</MenuItem>
        <MenuItem href="/" icon="home">Sayta qayıt</MenuItem>
        <Divider />
        <MenuItem href="/isegoturen" icon="account" danger onClick={signOut}>Hesabdan çıx</MenuItem>
      </Overlay>
    </div>
  );
}
