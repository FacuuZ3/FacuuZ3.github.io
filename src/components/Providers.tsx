"use client";

import { createContext, useCallback, useContext, useEffect, useState, useSyncExternalStore } from "react";
import { dictionaries, type Dict, type Lang } from "@/content/site";

type Ctx = {
  lang: Lang;
  t: Dict;
  setLang: (l: Lang) => void;
  contactOpen: boolean;
  openContact: () => void;
  closeContact: () => void;
};

const SiteContext = createContext<Ctx | null>(null);

// Idioma guardado en localStorage, leído como store externo
const LANG_EVENT = "lang-change";
function readLang(): Lang {
  try {
    return localStorage.getItem("lang") === "en" ? "en" : "es";
  } catch {
    return "es";
  }
}
function subscribeLang(cb: () => void) {
  window.addEventListener(LANG_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(LANG_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function Providers({ children }: { children: React.ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, readLang, () => "es" as Lang);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    try {
      localStorage.setItem("lang", l);
    } catch {}
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return (
    <SiteContext.Provider
      value={{
        lang,
        t: dictionaries[lang],
        setLang,
        contactOpen,
        openContact: () => setContactOpen(true),
        closeContact: () => setContactOpen(false),
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite fuera de <Providers>");
  return ctx;
}
