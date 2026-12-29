"use client";

import { useId, type ComponentProps } from "react";
import { cx } from "./ui";

type Base = { label: string; error?: string; className?: string };
const box = "h-10 w-full shrink-0 rounded-lg border bg-white px-4 text-[16px] leading-none text-field placeholder:text-field-hint placeholder:opacity-100";

function Shell({ id, label, error, className, children }: Base & { id: string; children: React.ReactNode }) {
  return (
    <div className={cx("flex min-w-0 flex-col gap-2 text-[16px]/[22px]", error ? "h-[94px]" : "h-[72px]", className)}>
      <label htmlFor={id} className="text-field">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="shrink-0 truncate text-field-error">{error}</p>}
    </div>
  );
}

export function TextField({ label, error, className, ...props }: Base & Omit<ComponentProps<"input">, "className">) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, className }}>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cx(box, error ? "border-field-error" : "border-field-line")}
        {...props}
      />
    </Shell>
  );
}

type SelectProps = Base & {
  value: string;
  onValue: (v: string) => void;
  options: string[];
  placeholder?: string;
  caret?: boolean;
  name?: string;
};

/** Görünən mətn Figma-dakı kimidir, üzərində isə şəffaf doğma select durur. */
export function SelectField({ label, error, className, value, onValue, options, placeholder = "", caret = true, name }: SelectProps) {
  const id = useId();
  return (
    <Shell {...{ id, label, error, className }}>
      <div className="relative shrink-0">
        <select
          id={id}
          name={name}
          value={value}
          onChange={(e) => onValue(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className="peer absolute inset-0 h-full w-full opacity-0"
        >
          <option value="" disabled>{placeholder || label}</option>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <div aria-hidden className={cx(box, "flex items-center whitespace-pre peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-blue", error ? "border-field-error" : "border-field-line", !value && "text-field-hint")}>
          <span className="truncate">{value || placeholder}</span>
          {caret && <span className="hidden lg:inline">{"  ⌄"}</span>}
        </div>
      </div>
    </Shell>
  );
}
