"use client";

import { useLanguage } from "@/components/language";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Mark, SocialIcon } from "./icons";
import { contacts } from "@/projects";

export function Header() {
  const { t, english, toggleLanguage } = useLanguage();
  const navigation = [
    ["projects", t("Проекты", "Projects")],
    ["about", t("Обо мне", "About me")],
    ["contacts", t("Контакты", "Contact")],
  ];
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const home = usePathname() === "/";
  function close() {
    setOpen(false);
  }

  return (
    <header className={open ? "nav is-open" : "nav"}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) close(); }}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          close();
          toggle.current?.focus();
        }
      }}
    >
      <div className="nav-inner">
        <a href="#top" className="skip-link" onClick={close}>{t("К содержимому", "Skip to content")}</a>
        <Link className="brand" href={home ? "#top" : "/"} aria-label={t("krunpy, на главную", "krunpy, home")} onClick={close}>
          <Mark />
        </Link>
        <div className="nav-actions">
          <button type="button" className="language-switch" onClick={toggleLanguage}
            aria-label={english ? "Переключить на русский" : "Switch to English"} lang={english ? "ru" : "en"}>
            {english ? "RU" : "EN"}
          </button>
          <a className="github-link" href={contacts.github} target="_blank" rel="noopener noreferrer" onClick={close}>
            <SocialIcon name="github" size={19} /> GitHub <ArrowUpRight size={16} />
          </a>
          <button className="nav-toggle circle" ref={toggle} type="button" aria-controls="main-nav"
            aria-expanded={open} aria-label={open ? t("Закрыть меню", "Close menu") : t("Открыть меню", "Open menu")} onClick={() => setOpen((wasOpen) => !wasOpen)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav id="main-nav" aria-label={t("Основная навигация", "Main navigation")} className="nav__links">
          {navigation.map(([anchor, label]) => (
            <Link key={anchor} href={(home || anchor === "contacts" ? "#" : "/#") + anchor} onClick={close}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
