"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { usePathname } from "next/navigation";

const Language = createContext({ english: false, toggleLanguage: () => {} });

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  return () => window.removeEventListener("storage", listener);
}

function savedEnglish() {
  try {
    return localStorage.getItem("language") === "en";
  } catch {
    return false;
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const saved = useSyncExternalStore(subscribe, savedEnglish, () => false);
  const [temporary, setTemporary] = useState<boolean>();
  const english = temporary ?? saved;
  const path = usePathname();

  useEffect(() => {
    document.documentElement.lang = english ? "en" : "ru";
    if (path === "/") document.title = english ? "krunpy | Full-stack developer" : "krunpy | Fullstack-разработчик";
  }, [english, path]);

  function toggleLanguage() {
    try {
      localStorage.setItem("language", english ? "ru" : "en");
      setTemporary(undefined);
      window.dispatchEvent(new StorageEvent("storage", { key: "language" }));
    } catch {
      setTemporary(!english);
    }
  }

  return <Language.Provider value={{ english, toggleLanguage }}>{children}</Language.Provider>;
}

export function useLanguage() {
  const language = useContext(Language);
  return { ...language, t: (ru: string, en: string) => language.english ? en : ru };
}
