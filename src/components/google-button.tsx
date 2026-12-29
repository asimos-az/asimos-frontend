"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { errorText } from "@/lib/api";
import { getSession, signInWithGoogle } from "@/lib/session";
import { Button } from "./ui";

export function GoogleButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const enter = async () => {
    setBusy(true);
    setError("");
    try {
      if (await getSession()) router.push("/qeydiyyat");
      else await signInWithGoogle();
    } catch (e) {
      setError(errorText(e));
    } finally {
      setBusy(false);
    }
  };
  return (
    <>
      <Button onClick={enter} disabled={busy} variant="secondary" className="h-[52px]! w-full gap-2.5! lg:h-[54px]! lg:gap-3.5! lg:rounded-xl!">
        <span aria-hidden className="text-[22px]/[31px] font-bold text-blue">G</span>
        <span className="text-[14px]/[20px] lg:text-[15px]/[21px]">Google ilə davam et</span>
      </Button>
      {error && <p role="alert" className="text-[13px]/[18px] text-danger">{error}</p>}
    </>
  );
}
