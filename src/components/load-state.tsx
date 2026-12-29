"use client";

import { Button } from "./ui";

export const Loading = ({ className = "min-h-[200px]" }: { className?: string }) => (
  <p role="status" className={`flex w-full items-center justify-center p-6 text-[14px]/[20px] text-muted ${className}`}>Yüklənir…</p>
);

export function LoadError({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section role="alert" className="flex w-full flex-col items-start gap-3 rounded-2xl border border-line bg-white p-5">
      <p className="text-[14px]/[20px] text-muted">{message}</p>
      <Button variant="secondary" className="w-[180px]" onClick={onRetry}>Yenidən yoxla</Button>
    </section>
  );
}
