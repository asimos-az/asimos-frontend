"use client";

import { useSavedJobs } from "@/lib/saved-jobs";
import { Button, cx, Icon } from "./ui";

/** plain: kart ikonu · box: AI nəticə kartı (40×40, Default/Saved) · text: detallar səhifəsi */
export function SaveButton({ slug, title, kind = "plain", size = 22, sample }: { slug: string; title: string; kind?: "plain" | "box" | "text"; size?: number; sample?: boolean }) {
  const { saved, toggle } = useSavedJobs({ sample });
  // Saxlanılanlar səhifəsində ikon dizayndakı kimi kontur qalır.
  const on = saved.includes(slug);
  const label = on ? `${title} — saxlanılanlardan çıxar` : `${title} — saxla`;
  if (kind === "text")
    return (
      <Button variant="secondary" className="w-[110px]" aria-pressed={on} onClick={() => toggle(slug)}>
        {on ? "Saxlanılıb" : "Saxla"}
      </Button>
    );
  return (
    <button
      type="button"
      aria-pressed={on}
      aria-label={label}
      onClick={() => toggle(slug)}
      className={cx(
        "flex shrink-0 items-center justify-center",
        kind === "box"
          ? cx("size-10 rounded-[10px] border", on ? "border-[#304a94] bg-[#e8edfc]" : "border-[#dbe0eb] bg-white")
          : "relative after:absolute after:-inset-3",
      )}
    >
      <Icon name={on && !sample ? "bookmark-filled" : "bookmark"} size={kind === "box" ? 20 : size} />
    </button>
  );
}
