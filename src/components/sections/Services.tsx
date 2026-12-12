"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useSite } from "../Providers";

const TONES = ["bg-bone text-ink", "bg-cream text-ink", "bg-charcoal text-cream"];

/**
 * Cards colgadas de un hilo. En desktop el carrusel avanza en horizontal con el scroll
 * (sección "pegajosa"); en mobile se recorre con swipe.
 */
export function Services() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["4%", "-38%"]);

  return (
    <section id="servicios" className="bg-sand">
      {/* Desktop: scroll horizontal pegajoso */}
      <div ref={wrap} className="relative hidden h-[220vh] md:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <Header title={t.services.title} subtitle={t.services.subtitle} />
          <motion.div style={{ x: reduce ? 0 : x }} className="relative mt-16 w-max">
            <Rope />
            <ul className="relative flex gap-10 px-10">
              {t.services.items.map((s, i) => (
                <ServiceCard key={s.title} i={i} title={s.title} text={s.text} />
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Mobile: swipe */}
      <div className="py-24 md:hidden">
        <Header title={t.services.title} subtitle={t.services.subtitle} />
        <div className="relative mt-12 overflow-x-auto pb-8 [scrollbar-width:none]" data-lenis-prevent>
          <div className="relative w-max">
            <Rope />
            <ul className="relative flex snap-x snap-mandatory gap-6 px-6">
              {t.services.items.map((s, i) => (
                <ServiceCard key={s.title} i={i} title={s.title} text={s.text} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="px-6 text-center">
      <h2 className="text-5xl font-semibold tracking-tight text-ink md:text-7xl">{title}</h2>
      <p className="mt-4 text-muted">{subtitle}</p>
    </div>
  );
}

/** Hilo: curva SVG que pasa por los ganchos de las cards. */
function Rope() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-24 w-full" preserveAspectRatio="none" viewBox="0 0 1000 100">
      <path d="M0 18 Q 125 60 250 22 T 500 22 T 750 22 T 1000 22" fill="none" stroke="var(--ink)" strokeOpacity="0.55" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function ServiceCard({ i, title, text }: { i: number; title: string; text: string }) {
  const reduce = useReducedMotion();
  const tone = TONES[i % TONES.length];
  const dark = tone.includes("charcoal");
  return (
    <li className="snap-center pt-6">
      <motion.div
        style={{ transformOrigin: "50% -24px" }}
        initial={{ rotate: i % 2 ? 4 : -4, opacity: 0, y: -20 }}
        whileInView={{ rotate: reduce ? 0 : [i % 2 ? 3 : -3, i % 2 ? -1.5 : 1.5, i % 2 ? 3 : -3], opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-10%" }}
        transition={{
          opacity: { duration: 0.6 },
          y: { duration: 0.6 },
          rotate: { duration: 5 + (i % 3), repeat: Infinity, ease: "easeInOut" },
        }}
        whileHover={{ y: -6 }}
        data-cursor="grow"
        className={`relative flex h-[300px] w-[240px] flex-col rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-soft)] md:h-[330px] md:w-[270px] ${tone} ${dark ? "" : "border border-sand"}`}
      >
        {/* gancho */}
        <span aria-hidden className="absolute -top-6 left-1/2 h-6 w-px -translate-x-1/2 bg-ink/50" />
        <span aria-hidden className={`hang-hole mx-auto mb-6 h-3 w-3 rounded-full ${dark ? "bg-cream/20" : "bg-sand"}`} />
        <span className={`font-mono text-xs ${dark ? "text-cream/50" : "text-muted"}`}>{String(i + 1).padStart(2, "0")}</span>
        <h3 className="mt-auto text-xl leading-tight font-semibold tracking-tight">{title}</h3>
        <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-cream/70" : "text-muted"}`}>{text}</p>
      </motion.div>
    </li>
  );
}
