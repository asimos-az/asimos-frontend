import type { Metadata } from "next";
import { PostManager } from "@/components/post-manager";

export const metadata: Metadata = { title: "Vakansiyalarım" };

export default function PostsPage() {
  return <PostManager />;
}
