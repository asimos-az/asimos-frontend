import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Tone } from "@/lib/data";

export const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

export type IconName =
  | "account" | "bookmark" | "bookmark-filled" | "briefcase" | "home" | "location" | "menu" | "search" | "settings" | "user"
  | "nav-grid" | "nav-briefcase" | "nav-users" | "nav-home" | "nav-settings";

export function Icon({ name, size }: { name: IconName; size: number }) {
  return <Image src={`/icons/${name}.svg`} alt="" width={size} height={size} className="shrink-0" />;
}

export function Logo({ href = "/", small }: { href?: string; small?: boolean }) {
  return (
    <Link
      href={href}
      className={cx(
        "font-display font-extrabold tracking-[-0.05em] text-navy",
        small ? "text-[28px]/[39px]" : "text-[28px]/[39px] lg:text-[34px]/[48px]",
      )}
    >
      asimos.
    </Link>
  );
}

const variants = {
  primary: "bg-blue text-white hover:bg-navy",
  secondary: "border border-line bg-white text-ink hover:bg-canvas",
  plain: "bg-white text-ink hover:bg-canvas",
  chat: "border border-line bg-white text-navy hover:bg-canvas",
  chatMuted: "border border-line bg-gray text-navy",
};

type ButtonProps = {
  variant?: keyof typeof variants;
  /** md: 46px, 14px mətn · sm: AI söhbət düymələri, 13px mətn */
  size?: "md" | "sm";
  className?: string;
  children: ReactNode;
};

const buttonClass = ({ variant = "primary", size = "md", className }: Omit<ButtonProps, "children">) =>
  cx(
    "btn shrink-0 items-center justify-center rounded-[10px] text-center font-semibold transition-colors disabled:opacity-60",
    size === "md" ? "h-[46px] gap-2 px-3 text-[14px] leading-none" : "gap-[7px] px-2 text-[13px]/[19px]",
    variants[variant],
    className,
  );

export function ButtonLink({ variant, size, className, ...props }: ButtonProps & ComponentProps<typeof Link>) {
  return <Link className={buttonClass({ variant, size, className })} {...props} />;
}

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps & ComponentProps<"button">) {
  return <button type={type} className={buttonClass({ variant, size, className })} {...props} />;
}

const tones: Record<Tone, string> = { navy: "bg-navy", purple: "bg-purple", orange: "bg-orange", blue: "bg-blue" };

/** Şirkət monoqramı — hərf ölçüsü qutunun 45%-idir. */
export function Monogram({ letter, tone, className }: { letter: string; tone: Tone; className: string }) {
  return (
    <span aria-hidden className={cx("flex shrink-0 items-center justify-center rounded-[12px] font-display font-bold text-white", tones[tone], className)}>
      {letter}
    </span>
  );
}

export function Chip({ children, active }: { children: ReactNode; active?: boolean }) {
  return (
    <span className={cx("inline-flex h-[31px] items-center rounded-full px-3 text-[12px]/[17px] font-medium whitespace-nowrap", active ? "bg-sky text-blue" : "bg-gray text-muted")}>
      {children}
    </span>
  );
}

export const Divider = () => <hr className="h-px w-full shrink-0 border-0 bg-line" />;

export function OfficePhoto({ className, sizes, priority }: { className: string; sizes: string; priority?: boolean }) {
  return (
    <div className={cx("relative shrink-0 overflow-hidden", className)}>
      <Image src="/images/office.png" alt="Ofisdə söhbət edən iki əməkdaş" fill sizes={sizes} preload={priority} className="object-cover" />
    </div>
  );
}

/** Solda açıqlama, sağda dəyər. */
export function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex w-full items-center justify-between gap-2 text-[13px]/[18px]">
      <dt className="text-muted">{label}</dt>
      <dd className="font-semibold">{value}</dd>
    </div>
  );
}

export function PageTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h1 className={cx("font-display text-[28px]/[39px] font-bold lg:text-[30px]/[42px]", className)}>{children}</h1>;
}
