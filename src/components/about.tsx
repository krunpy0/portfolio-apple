"use client";

import { useLanguage } from "@/components/language";
import { useEffect, useRef } from "react";
import highlight from "@/motion/moment";
import * as motion from "@/motion/lib";

export function About() {
  const { t, english } = useLanguage();
  const statement = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const el = statement.current;
    if (!el || motion.reduced()) return;
    const initial = [...el.childNodes].map((node) => node.cloneNode(true));
    const animation = highlight(el, {}, motion);
    return () => {
      animation.destroy?.();
      el.replaceChildren(...initial);
    };
  }, [english]);

  return (
    <section id="about" className="about" data-moment="word-highlight">
      <div className="wrap">
        <h2>{t("Обо мне", "About me")}</h2>
        <p key={String(english)} ref={statement} className="mo-wh__text">
          {english ? (
            <>I build web apps and Telegram bots. I use <strong>Go (Gin)</strong> and <strong>Node.js (Express)</strong> for the backend, <strong>TypeScript</strong>, <strong>React</strong> and <strong>Next.js</strong> for the frontend, and <strong>PostgreSQL</strong> with <strong>Prisma</strong> for data storage.</>
          ) : (
            <>Разрабатываю веб-приложения и Telegram-ботов. Пишу бэкенд на <strong>Go (Gin)</strong> и <strong>Node.js (Express)</strong>. Для интерфейсов использую <strong>TypeScript</strong>, <strong>React</strong> и <strong>Next.js</strong>. Работаю с <strong>PostgreSQL</strong> и <strong>Prisma</strong>.</>
          )}
        </p>
      </div>
    </section>
  );
}
