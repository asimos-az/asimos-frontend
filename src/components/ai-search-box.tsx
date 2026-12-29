"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { searchHref } from "@/lib/data";
import { Button, Icon } from "./ui";

export function AiSearchBox() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  return (
    <section aria-labelledby="ai-search" className="flex flex-col gap-[9px] rounded-2xl border border-line bg-white p-4">
      <h2 id="ai-search" className="flex items-center gap-2 font-display text-[18px]/[26px] font-bold text-navy md:text-[23px]/[33px]">
        <span aria-hidden className="flex size-7 items-center justify-center rounded-lg bg-navy text-[16px]/[23px] text-white">a.</span>
        <span>AI ilə iş axtar</span>
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          router.push(searchHref(query.trim()));
        }}
        className="flex flex-col gap-2 rounded-xl border border-line bg-canvas p-3 focus-within:border-blue"
      >
        <textarea
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }
          }}
          aria-label="İş axtarışı"
          placeholder="Məs.: Bakıda 2 000 ₼ maaşlı hibrid frontend işi axtarıram."
          className="h-10 w-full resize-none text-[14px]/[20px] outline-none placeholder:text-muted placeholder:opacity-100 md:h-5"
        />
        <div className="flex items-center justify-between gap-2">
          <p className="flex items-center gap-[5px] text-[12px]/[17px] font-medium text-muted">
            <Icon name="location" size={16} />
            <span>Bakı, Azərbaycan</span>
          </p>
          <Button type="submit" size="sm" className="h-[42px] w-[94px] md:w-[132px]">Axtar ↑</Button>
        </div>
      </form>
      <p className="text-[12px]/[17px] text-muted">Vəzifəni, maaşı və istədiyin iş rejimini öz sözlərinlə yaz.</p>
    </section>
  );
}
