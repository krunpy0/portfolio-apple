"use client";

import { useLanguage } from "@/components/language";
import { useState } from "react";
import { List, LayoutGrid } from "lucide-react";

export function Work({ children }: {children: React.ReactNode}) {
  const { t } = useLanguage();
  const [compact, setCompact] = useState(false);
  return (
    <section id="projects" className="work">
      <div className="wrap">
        <div className="work-header">
          <h2>{t("Избранные проекты", "Selected projects")}</h2>
          <div className="view-mode" role="group" aria-label={t("Вид проектов", "Project view")}>
            <button aria-label={t("Карточки", "Cards")} title={t("Карточки", "Cards")} aria-pressed={!compact} onClick={() => setCompact(false)}>
              <LayoutGrid size={19} />
            </button>
            <button aria-label={t("Список", "List")} title={t("Список", "List")} aria-pressed={compact} onClick={() => setCompact(true)}>
              <List size={21} />
            </button>
          </div>
        </div>
        <div className={compact ? "works compact" : "works"}>{children}</div>
      </div>
    </section>
  );
}
