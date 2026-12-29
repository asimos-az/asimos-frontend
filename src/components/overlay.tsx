"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cx } from "./ui";

/** Burger və hesab menyuları üçün doğma <dialog> örtüyü. */
export function Overlay({ open, onClose, label, title, className, backdrop, children }: { open: boolean; onClose: () => void; label: string; title: string; className: string; backdrop: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    return () => d.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        // Örtüyə və ya hər hansı keçidə toxunduqda menyu bağlanır.
        if (e.target === e.currentTarget || (e.target as HTMLElement).closest("a")) onClose();
      }}
      className={cx("fixed m-0 ml-auto max-h-none max-w-none overflow-y-auto bg-white text-ink", backdrop, className)}
    >
      <div className="flex w-full items-center justify-between gap-2">
        <h2 className="font-display text-[22px]/[31px] font-bold text-navy">{title}</h2>
        <button type="button" aria-label="Menyunu bağla" onClick={onClose} className="flex size-11 items-center justify-center rounded-[10px] bg-gray text-[24px]/[34px] font-medium">×</button>
      </div>
      {children}
    </dialog>
  );
}
