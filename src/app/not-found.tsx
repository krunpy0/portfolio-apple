"use client";

import { useLanguage } from "@/components/language";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <div className="wrap missing">
      <h1>{t("Страница не найдена", "Page not found")}</h1>
      <Link className="btn btn--primary" href="/"><ArrowLeft size={18} />{t("На главную", "Home")}</Link>
    </div>
  );
}
