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
          Я krunpy. Делаю веб-приложения и Telegram-ботов. Пишу бэкенд на <strong>Go</strong> и <strong>Python</strong>, работаю с <strong>PostgreSQL</strong>. Для интерфейсов использую <strong>React</strong> и <strong>Next.js</strong>.
        </p>
      </div>
    </section>
  );
}
