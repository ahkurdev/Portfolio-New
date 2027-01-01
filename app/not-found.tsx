"use client";
import Link from "next/link";
import { useLanguage } from "@/components/language";
export default function NotFound() {
  const { t } = useLanguage();
  return (
    <main className="wrap" style={{ paddingBlock: 120 }}>
      <p className="eyebrow">404</p>
      <h1 style={{ fontSize: "clamp(2rem,5vw,4rem)", marginBottom: 30 }}>
        {t.missing[0]}
      </h1>
      <Link className="primary-action" href="/">
        {t.missing[1]}
      </Link>
    </main>
  );
}
