import type { Metadata } from "next";
import { Suspense } from "react";
import { CandidateView } from "@/components/candidate-profile";
import { Loading } from "@/components/load-state";

export const metadata: Metadata = { title: "Namizəd detalları" };

export default function CandidatePage() {
  return <Suspense fallback={<Loading className="min-h-[60dvh]" />}><CandidateView /></Suspense>;
}
