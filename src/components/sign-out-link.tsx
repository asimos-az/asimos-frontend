"use client";

import { signOut } from "@/lib/session";
import { ButtonLink } from "./ui";

export const SignOutLink = () => <ButtonLink href="/isegoturen" onClick={signOut} variant="secondary" className="w-[83px] lg:w-[110px]">Çıxış</ButtonLink>;
