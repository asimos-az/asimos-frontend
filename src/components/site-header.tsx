"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { useSignedIn } from "@/lib/signed-in";
import { MenuItem } from "./menu-item";
import { Overlay } from "./overlay";
import { ButtonLink, cx, Divider, Icon, Logo } from "./ui";

const nav = [
  { href: "/axtaris", label: "Vakansiyalar" },
  { href: "/xerite", label: "Xəritə" },
  { href: "/sirketler", label: "Şirkətlər" },
];

/** Dinamik ünvanlarda yol yalnız sorğu zamanı bilinir: menyu dərhal, aktiv bənd isə sonra görünür. */
export const SiteHeader = () => <Suspense fallback={<Header path="" />}><LiveHeader /></Suspense>;
export const MobileNav = () => <Suspense fallback={<Tabs path="" />}><LiveTabs /></Suspense>;
const LiveHeader = () => <Header path={usePathname()} />;
const LiveTabs = () => <Tabs path={usePathname()} />;

function Header({ path }: { path: string }) {
  const [open, setOpen] = useState(false);
  const signedIn = useSignedIn();
  const current = nav.find((n) => n.href !== "/axtaris" && path.startsWith(n.href)) ?? nav[0];
  return (
    <header className="sticky top-0 z-30 flex h-[68px] shrink-0 items-center justify-between bg-white px-[18px] lg:static lg:h-[82px] lg:px-[72px]">
      <Logo />
      <nav aria-label="Əsas menyu" className="hidden gap-[30px] text-[14px]/[20px] lg:flex">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} aria-current={n === current ? "page" : undefined} className={cx("hover:text-blue", n === current ? "font-semibold text-blue" : "font-medium text-muted")}>
            {n.label}
          </Link>
        ))}
      </nav>
      <div className="hidden items-center gap-[18px] lg:flex">
        <span className="text-[13px]/[18px] font-medium whitespace-pre text-muted">AZ  ⌄</span>
        <Link href="/saxlanilanlar" aria-label="Saxlanılanlar"><Icon name="bookmark" size={22} /></Link>
        {signedIn
          ? <Link href="/panel" aria-label="Kabinetim" title="Kabinetim" className="flex size-[46px] items-center justify-center rounded-full bg-sky transition-colors hover:bg-line"><Icon name="account" size={24} /></Link>
          : <ButtonLink href="/isegoturen" variant="secondary" className="w-[120px]">Daxil ol</ButtonLink>}
      </div>
      <div className="flex items-center gap-2 lg:hidden">
        {signedIn
          ? <Link href="/panel" aria-label="Kabinetim" className="flex size-11 items-center justify-center rounded-full bg-sky"><Icon name="account" size={22} /></Link>
          : <Link href="/isegoturen" className="flex h-11 items-center rounded-[10px] bg-sky px-3.5 text-[13px]/[18px] font-semibold text-navy">Daxil ol</Link>}
        <button type="button" aria-label="Menyunu aç" aria-haspopup="dialog" onClick={() => setOpen(true)} className="flex size-11 items-center justify-center rounded-[10px] border border-line bg-white">
          <Icon name="menu" size={22} />
        </button>
      </div>
      <Overlay
        open={open}
        onClose={() => setOpen(false)}
        label="Menyu"
        title="Menyu"
        backdrop="backdrop:bg-navy/44"
        className="h-dvh w-[336px] flex-col items-start gap-[18px] p-[18px] open:flex md:w-[356px]"
      >
        <p className="text-[12px]/[17px] font-semibold text-muted">İş axtaranlar</p>
        <MenuItem href="/" icon="home">Ana səhifə</MenuItem>
        <MenuItem href="/axtaris" icon="search">Vakansiyalar</MenuItem>
        <MenuItem href="/xerite" icon="location">Xəritə</MenuItem>
        <MenuItem href="/sirketler" icon="briefcase">Şirkətlər</MenuItem>
        <Divider />
        <p className="text-[12px]/[17px] font-semibold text-muted">Məkan</p>
        <MenuItem href="/mekan-icazesi" icon="location" note="Yaxındakı işləri tapmaq üçün">Məkan icazəsi</MenuItem>
        <Divider />
        <div className="flex w-full flex-col gap-2 rounded-xl bg-sky p-3.5">
          <p className="text-[15px]/[21px] font-semibold text-navy">{signedIn ? "Kabinetim" : "Hesabına daxil ol"}</p>
          <p className="text-[13px]/[18px] text-muted">{signedIn ? "Elanlarını və müraciətləri idarə et." : "Elan yerləşdirmək və müraciətləri idarə etmək üçün."}</p>
          <ButtonLink href={signedIn ? "/panel" : "/isegoturen"} className="leading-5!">{signedIn ? "Kabinetə keç" : "Daxil ol"}</ButtonLink>
        </div>
        <p className="text-[12px]/[17px] text-muted">İş axtarmaq üçün hesab lazım deyil.</p>
      </Overlay>
    </header>
  );
}

function Tabs({ path }: { path: string }) {
  const searching = path === "/" || path.startsWith("/axtaris") || path.startsWith("/vakansiyalar");
  const tabs = [
    { href: "/axtaris", label: "Axtar", icon: "search", on: searching },
    { href: "/xerite", label: "Xəritə", icon: "location", on: path.startsWith("/xerite") },
    { href: "/saxlanilanlar", label: "Saxlanılanlar", icon: "bookmark", on: path.startsWith("/saxlanilanlar") },
  ] as const;
  return (
    <nav aria-label="Alt menyu" className="sticky bottom-0 z-30 flex h-[76px] shrink-0 items-center gap-1.5 border-t border-line bg-white px-3 lg:hidden">
      {tabs.map((t) => (
        <Link key={t.href} href={t.href} aria-current={t.on ? "page" : undefined} className={cx("flex h-[58px] flex-1 flex-col items-center justify-center gap-1 rounded-[10px] text-[12px]/[17px]", t.on ? "bg-sky font-semibold text-blue" : "font-medium text-muted")}>
          <Icon name={t.icon} size={22} />
          {t.label}
        </Link>
      ))}
    </nav>
  );
}
