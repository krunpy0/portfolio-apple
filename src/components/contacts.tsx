"use client";

import { useLanguage } from "@/components/language";
import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { contacts } from "@/projects";
import { SocialIcon } from "./icons";

export function Contacts() {
  const { t } = useLanguage();
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(null);
  const email = useRef<HTMLSpanElement>(null);

  async function copyEmail() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contacts.email);
      setStatus("copied");
    } catch {
      if (email.current) window.getSelection()?.selectAllChildren(email.current);
      setStatus("manual");
    }
    timer.current = setTimeout(() => setStatus(""), 2400);
  }

  return (
    <footer id="contacts" className="closing">
      <div className="wrap">
        <div className="contact-grid">
          <h2>{t("Контакты", "Contact")}</h2>
          <div className="contact-links">
            <a href={contacts.telegram} target="_blank" rel="noopener noreferrer">
              <SocialIcon name="telegram" size={24} />@krunpy<ArrowUpRight />
            </a>
            <a href={contacts.github} target="_blank" rel="noopener noreferrer">
              <SocialIcon name="github" size={24} />krunpy0<ArrowUpRight />
            </a>
            <div className="email-row">
              <a href={"mailto:" + contacts.email}>
                <Mail /><span ref={email}>{contacts.email}</span>
              </a>
              <button type="button" className="copy" onClick={copyEmail} aria-label={t("Скопировать почту", "Copy email address")} title={t("Скопировать почту", "Copy email address")}>
                {status === "copied" ? <Check size={20} /> : <Copy size={20} />}
              </button>
              <span role="status" className="copy-status">{status && (status === "copied" ? t("Адрес скопирован", "Email copied") : t("Скопируйте выделенный адрес", "Copy the selected address"))}</span>
            </div>
          </div>
        </div>
        <div className="bottom-line">
          <span>© {new Date().getFullYear()} krunpy</span>
          <a href="#top">{t("Наверх", "Back to top")} <ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
