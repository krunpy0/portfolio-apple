"use client";

import type { PointerEvent } from "react";

export function IntroTitle() {
  function highlightLetters(event: PointerEvent<HTMLHeadingElement>) {
    if (event.pointerType !== "mouse") return;

    const title = event.currentTarget;
    const x = event.clientX - title.getBoundingClientRect().left;

    for (const letter of title.querySelectorAll<HTMLElement>(".intro-letter")) {
      const left = letter.offsetLeft;
      const width = letter.offsetWidth;
      const distance = Math.max(left - x, x - left - width, 0);
      const intensity = Math.max(0, 1 - distance / (width * .35));
      letter.style.setProperty("--letter-intensity", String(intensity));
    }
  }

  function clearHighlight(event: PointerEvent<HTMLHeadingElement>) {
    for (const letter of event.currentTarget.querySelectorAll<HTMLElement>(".intro-letter")) {
      letter.style.removeProperty("--letter-intensity");
    }
  }

  return (
    <h1 aria-label="krunpy" onPointerMove={highlightLetters} onPointerLeave={clearHighlight}>
      {Array.from("krunpy", (letter) => (
        <span className="intro-letter" aria-hidden="true" key={letter}>{letter}</span>
      ))}
    </h1>
  );
}
