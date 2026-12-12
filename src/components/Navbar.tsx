"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useSite } from "./Providers";

export function Navbar() {
  const { t, lang, setLang, openContact } = useSite();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const home = pathname === "/";
  const h = (id: string) => (home ? `#${id}` : `/#${id}`);

  const links = [
    { href: h("proyectos"), label: t.nav.projects },
    { href: h("servicios"), label: t.nav.services },
    { href: h("stack"), label: t.nav.stack },
    { href: "/sobre-mi/", label: t.nav.about },
  ];

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav
        aria-label="Principal"
        className="flex w-full max-w-3xl items-center gap-2 rounded-full border border-white/10 bg-charcoal/90 py-2 pr-2 pl-5 text-cream shadow-[var(--shadow-lift)] backdrop-blur-md"
      >
        <Link href="/" className="mr-auto font-script text-2xl leading-none font-bold" aria-label="Facu, inicio">
          Facu<span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="rounded-full px-3 py-1.5 text-[13px] text-cream/75 transition-colors hover:bg-white/10 hover:text-cream"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <LangToggle lang={lang} setLang={setLang} />

        <button
          onClick={openContact}
          className="hidden rounded-full bg-accent px-4 py-2 text-[13px] font-medium text-bone transition-transform hover:scale-[1.03] active:scale-95 sm:block"
        >
          {t.nav.talk}
        </button>

        <button
          className="grid h-9 w-9 place-items-center rounded-full hover:bg-white/10 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label="Menú"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute inset-x-4 top-16 rounded-3xl bg-charcoal p-3 text-cream shadow-[var(--shadow-lift)] md:hidden"
          >
            <ul className="flex flex-col">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg hover:bg-white/10">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    setOpen(false);
                    openContact();
                  }}
                  className="mt-2 w-full rounded-2xl bg-accent px-4 py-3 text-left text-lg font-medium text-bone"
                >
                  {t.nav.talk}
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function LangToggle({ lang, setLang }: { lang: "es" | "en"; setLang: (l: "es" | "en") => void }) {
  return (
    <div role="group" aria-label="Idioma" className="flex rounded-full border border-white/15 p-0.5 font-mono text-[11px]">
      {(["es", "en"] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2 py-1 uppercase transition-colors ${lang === l ? "bg-cream text-ink" : "text-cream/60 hover:text-cream"}`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
