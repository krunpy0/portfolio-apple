"use client";

import { useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { contacts } from "@/projects";
import { SocialIcon } from "./icons";

export function Contacts() {
  const [status, setStatus] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(null);
  const email = useRef<HTMLSpanElement>(null);

  async function copyEmail() {
    if (timer.current) clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(contacts.email);
      setStatus("Адрес скопирован");
    } catch {
      if (email.current) window.getSelection()?.selectAllChildren(email.current);
      setStatus("Скопируйте выделенный адрес");
    }
    timer.current = setTimeout(() => setStatus(""), 2400);
  }

  return (
    <footer id="contacts" className="closing">
      <div className="wrap">
        <div className="contact-grid">
          <h2>Контакты</h2>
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
              <button type="button" className="copy" onClick={copyEmail} aria-label="Скопировать почту" title="Скопировать почту">
                {status === "Адрес скопирован" ? <Check size={20} /> : <Copy size={20} />}
              </button>
              <span role="status" className="copy-status">{status}</span>
            </div>
          </div>
        </div>
        <div className="bottom-line">
          <span>© {new Date().getFullYear()} krunpy</span>
          <a href="#top">Наверх <ArrowUp size={17} /></a>
        </div>
      </div>
    </footer>
  );
}
