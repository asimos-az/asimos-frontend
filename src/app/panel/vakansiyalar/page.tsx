import type { Metadata } from "next";
import { PostManager } from "@/components/post-manager";

/** Panel məzmunu yalnız brauzerdə, giriş yoxlanandan sonra çəkilir. */
export const instant = false;

export const metadata: Metadata = { title: "Vakansiyalarım" };

export default function PostsPage() {
  return <PostManager />;
}
