import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="font-display text-[30px]/[42px] font-bold">Səhifə tapılmadı</h1>
      <p className="text-[14px]/[20px] text-muted">Axtardığın səhifə mövcud deyil və ya köçürülüb.</p>
      <ButtonLink href="/" className="w-[180px]">Ana səhifə</ButtonLink>
    </main>
  );
}
