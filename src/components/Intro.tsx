"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSite } from "./Providers";

/** Firma "Facu" que se dibuja al entrar. Solo la primera visita de la sesión. */
export function Intro() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (reduce) return;
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
    if (seen) return;
    const start = requestAnimationFrame(() => setShow(true));
    const id = setTimeout(() => setShow(false), 2600);
    return () => {
      cancelAnimationFrame(start);
      clearTimeout(id);
    };
  }, [reduce]);

  useEffect(() => {
    document.documentElement.style.overflow = show ? "hidden" : "";
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          role="presentation"
          onClick={() => setShow(false)}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-charcoal text-cream"
          exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] } }}
        >
          <svg viewBox="0 0 420 200" className="w-[min(70vw,420px)]" aria-label="Facu">
            <motion.text
              x="50%"
              y="62%"
              textAnchor="middle"
              className="font-script"
              fontSize="150"
              fontWeight={700}
              fill="var(--cream)"
              stroke="var(--cream)"
              strokeWidth={1.4}
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ strokeDasharray: 900, strokeDashoffset: 900, fillOpacity: 0 }}
              animate={{ strokeDashoffset: 0, fillOpacity: 1 }}
              transition={{
                strokeDashoffset: { duration: 1.6, ease: [0.65, 0, 0.35, 1] },
                fillOpacity: { delay: 1.3, duration: 0.6 },
              }}
            >
              Facu
            </motion.text>
            <motion.path
              d="M120 168 C 190 150, 260 150, 330 162"
              fill="none"
              stroke="var(--accent)"
              strokeWidth={3}
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
            />
          </svg>
          <p className="absolute bottom-8 font-mono text-xs tracking-widest text-cream/50 uppercase">{t.intro.skip}</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
