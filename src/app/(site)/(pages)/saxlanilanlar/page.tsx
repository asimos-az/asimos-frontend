import type { Metadata } from "next";
import { SavedList } from "@/components/saved-list";

export const metadata: Metadata = { title: "Saxlanılan vakansiyalar" };

export default function SavedPage() {
  return <SavedList />;
}
