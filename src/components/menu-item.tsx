import Link from "next/link";
import { cx, Icon, type IconName } from "./ui";

export function MenuItem({ href, icon, children, note, danger }: { href: string; icon: IconName; children: string; note?: string; danger?: boolean }) {
  return (
    <Link href={href} className={cx("flex w-full shrink-0 items-center gap-3 rounded-[9px] px-3 transition-colors", note ? "h-[60px]" : "h-12", danger ? "bg-danger-soft text-danger" : "bg-white hover:bg-canvas")}>
      <Icon name={icon} size={20} />
      <span className="flex flex-col gap-[3px]">
        <span className="text-[14px]/[20px] font-semibold">{children}</span>
        {note && <span className="text-[12px]/[17px] text-muted">{note}</span>}
      </span>
    </Link>
  );
}
