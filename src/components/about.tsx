"use client";

import { useEffect, useRef } from "react";
import highlight from "@/motion/moment";
import * as motion from "@/motion/lib";

export function About() {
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
  }, []);

  return (
    <section id="about" className="about" data-moment="word-highlight">
      <div className="wrap">
        <h2>Обо мне</h2>
        <p ref={statement} className="mo-wh__text">
          Разрабатываю веб-приложения и Telegram-ботов. Пишу бэкенд на Go и Python. Данные храню в PostgreSQL. Интерфейсы делаю на React и Next.js.
        </p>
      </div>
    </section>
  );
}
