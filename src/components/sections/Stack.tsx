"use client";

import { motion } from "motion/react";
import { stack } from "@/content/site";
import { BrandIcon } from "../BrandIcon";
import { useSite } from "../Providers";

const ROT = [-4, 3, -2, 5, -3, 2, -5, 4, -1, 3, -4, 2];

/** Cards de tecnologías levemente rotadas con un pin, que se enderezan en hover. */
export function Stack() {
  const { t } = useSite();
  return (
    <section id="stack" className="bg-cream px-6 py-28 md:py-36">
      <div className="mx-auto max-w-6xl">
        <div className="mb-16 text-center">
          <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">{t.stackSection.title}</h2>
          <p className="mt-4 text-muted">{t.stackSection.subtitle}</p>
        </div>
        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
          {stack.map((s, i) => (
            <motion.li
              key={s.name}
              initial={{ opacity: 0, y: 30, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: ROT[i % ROT.length] }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: (i % 6) * 0.06, type: "spring", stiffness: 160, damping: 18 }}
              whileHover={{ rotate: 0, y: -8, scale: 1.04 }}
              data-cursor="grow"
              className="group relative flex aspect-[4/5] flex-col items-center justify-center gap-4 rounded-[var(--radius-card)] border border-sand bg-bone p-4 text-center shadow-[var(--shadow-soft)] transition-shadow hover:shadow-[var(--shadow-lift)]"
            >
              {/* pin */}
              <span aria-hidden className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-accent shadow-[inset_-2px_-2px_3px_rgb(0_0_0/0.25),0_2px_3px_rgb(0_0_0/0.2)]" />
              {s.icon ? (
                <BrandIcon name={s.icon} size={34} className="text-ink/80 transition-colors group-hover:text-accent" />
              ) : (
                <span className="font-mono text-2xl text-ink/70 transition-colors group-hover:text-accent">{"</>"}</span>
              )}
              <span className="text-sm font-medium text-ink">{s.name}</span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
