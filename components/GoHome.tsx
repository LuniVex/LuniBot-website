"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Sends the visitor to the home page after `seconds`, unless they leave first. */
export function GoHome({ seconds }: { seconds: number }) {
  const router = useRouter();
  useEffect(() => {
    const t = setTimeout(() => router.replace("/"), seconds * 1000);
    return () => clearTimeout(t);
  }, [router, seconds]);
  return null;
}
