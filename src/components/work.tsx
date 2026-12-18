"use client";

import { useState } from "react";
import { List, LayoutGrid } from "lucide-react";

export function Work({ children }: {children: React.ReactNode}) {
  const [compact, setCompact] = useState(false);
  return (
    <section id="projects" className="work">
      <div className="wrap">
        <div className="work-header">
          <h2>Избранные проекты</h2>
          <div className="view-mode" role="group" aria-label="Вид проектов">
            <button aria-label="Карточки" title="Карточки" aria-pressed={!compact} onClick={() => setCompact(false)}>
              <LayoutGrid size={19} />
            </button>
            <button aria-label="Список" title="Список" aria-pressed={compact} onClick={() => setCompact(true)}>
              <List size={21} />
            </button>
          </div>
        </div>
        <div className={compact ? "works compact" : "works"}>{children}</div>
      </div>
    </section>
  );
}
