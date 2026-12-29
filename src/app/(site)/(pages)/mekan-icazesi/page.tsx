import type { Metadata } from "next";
import { LocationConsent } from "@/components/location-consent";

export const metadata: Metadata = { title: "Məkan icazəsi" };

export default function LocationPage() {
  return (
    <div className="flex min-h-[730px] items-center justify-center p-6 lg:min-h-[680px] lg:p-[72px]">
      <LocationConsent />
    </div>
  );
}
