import type { Metadata } from "next";
import { Suspense } from "react";
import { AiChat, Conversation } from "@/components/ai-chat";

export const metadata: Metadata = { title: "AI iş axtarışı" };

export default function SearchPage() {
  return (
    <Suspense fallback={<Conversation />}>
      <AiChat />
    </Suspense>
  );
}
