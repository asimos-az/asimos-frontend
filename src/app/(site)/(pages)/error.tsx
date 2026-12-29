"use client";

import { LoadError } from "@/components/load-state";

export default function PagesError({ retry }: { error: Error & { digest?: string }; retry: () => void }) {
  return (
    <div className="p-[18px] lg:px-[72px] lg:py-8">
      <LoadError message="Məlumat yüklənmədi. Bir az sonra yenidən yoxla." onRetry={retry} />
    </div>
  );
}
