import Link from "next/link";
import { cx, Divider, Logo } from "./ui";

const seeker = [["Vakansiyalar", "/axtaris"], ["Xəritədə axtar", "/xerite"], ["Şirkətlər", "/sirketler"]];
const employer = [["İşəgötürən girişi", "/isegoturen"], ["Vakansiya yerləşdir", "/panel/vakansiyalar/yeni"]];
const saved = ["Saxlanılanlar", "/saxlanilanlar"];

function Column({ title, links, extra, className }: { title: string; links: string[][]; extra?: string[]; className?: string }) {
  return (
    <div className={cx("flex min-w-0 flex-col items-start gap-[11px] md:gap-2.5 lg:gap-[11px]", className)}>
      <p className="text-[14px]/[20px] font-semibold">{title}</p>
      {[...links, ...(extra ? [extra] : [])].map(([label, href]) => (
        <Link key={label} href={href} className={cx("text-[12px]/[17px] font-medium text-muted hover:text-blue md:text-[13px]/[18px]", label === extra?.[0] && "hidden md:block lg:hidden")}>
          {label}
        </Link>
      ))}
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="flex flex-col gap-4 border border-line bg-white px-[18px] pt-6 pb-5 md:gap-[22px] md:p-7 md:pb-[22px] lg:gap-6 lg:px-[72px] lg:pt-9 lg:pb-6">
      <div className="flex flex-col gap-5 md:flex-row md:gap-[22px] lg:gap-14">
        <div className="flex flex-col items-start gap-2.5 md:w-[278px] md:shrink-0 md:gap-2 lg:w-[430px] lg:shrink lg:gap-2.5">
          <Logo />
          <p className="text-[13px]/[18px] text-muted lg:text-[14px]/[20px]">Sənə uyğun işi, sənə yaxın yerdə tap.</p>
        </div>
        <div className="flex gap-3.5 md:gap-[22px] lg:w-[806px] lg:gap-[62px]">
          <Column title="İş axtaranlar" links={seeker} extra={saved} className="flex-1 md:w-[188px] md:flex-none lg:w-[202px] lg:flex-initial" />
          <Column title="İşəgötürənlər" links={employer} className="flex-1 md:w-[202px] md:flex-none lg:flex-initial" />
          <Column title="Asimos" links={[saved, ["Əlaqə", "mailto:info@asimos.az"]]} className="hidden lg:flex lg:w-[202px]" />
        </div>
      </div>
      <Divider />
      <div className="flex flex-col gap-2.5 text-[12px]/[17px] text-muted md:flex-row md:items-center md:justify-between">
        <p>© 2026 Asimos.<span className="md:hidden lg:inline"> Bütün hüquqlar qorunur.</span></p>
        <div className="flex gap-3.5 font-medium md:gap-4 lg:gap-6">
          <span>Məxfilik siyasəti</span>
          <span>İstifadə şərtləri</span>
        </div>
      </div>
    </footer>
  );
}
