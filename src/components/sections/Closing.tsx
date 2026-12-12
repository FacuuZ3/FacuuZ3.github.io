"use client";

import { motion } from "motion/react";
import { ArrowUp } from "lucide-react";
import { profile } from "@/content/site";
import { BrandIcon } from "../BrandIcon";
import { useSite } from "../Providers";

/** Testimonios: se ocultan solos si no hay ninguno cargado en content/site.ts */
export function Testimonials() {
  const { t } = useSite();
  if (!t.testimonials.items.length) return null;
  return (
    <section className="bg-sand px-6 py-28">
      <h2 className="mb-14 text-center text-5xl font-semibold tracking-tight md:text-7xl">{t.testimonials.title}</h2>
      <ul className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {t.testimonials.items.map((item, i) => {
          const dark = i % 2 === 1;
          return (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0, rotate: [-1.5, 1, -0.5][i % 3] }}
              viewport={{ once: true }}
              className={`rounded-[var(--radius-card)] p-8 shadow-[var(--shadow-soft)] ${dark ? "bg-charcoal text-cream" : "border border-sand bg-bone"}`}
            >
              <span aria-hidden className="block font-serif text-6xl leading-none text-accent">
                “
              </span>
              <blockquote className="mt-2 leading-relaxed">{item.quote}</blockquote>
              <p className="mt-6 font-semibold">{item.name}</p>
              <p className={`text-sm ${dark ? "text-cream/60" : "text-muted"}`}>{item.business}</p>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

export function Cta() {
  const { t, openContact } = useSite();
  return (
    <section className="flex flex-col items-center bg-cream px-6 py-32 text-center md:py-44">
      <p className="mb-10 font-mono text-xs tracking-[0.2em] text-muted uppercase">{t.cta.pre}</p>
      <motion.button
        onClick={openContact}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        className="rounded-full bg-charcoal px-12 py-6 text-5xl font-semibold tracking-tight text-cream shadow-[var(--shadow-lift)] transition-colors hover:bg-accent sm:text-7xl md:px-20 md:py-10 md:text-9xl"
      >
        {t.cta.button}
      </motion.button>
    </section>
  );
}

export function Footer() {
  const { t } = useSite();
  return (
    <footer className="border-t border-sand bg-cream px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-sm text-muted md:flex-row">
        <p>
          © {new Date().getFullYear()} · {t.footer.made}
        </p>
        <div className="flex items-center gap-4">
          <a href={profile.links.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-ink">
            <BrandIcon name="siGithub" size={18} />
          </a>
          {profile.links.linkedin && (
            <a href={profile.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-ink">
              <BrandIcon name="linkedin" size={18} />
            </a>
          )}
          <a href="#top" className="inline-flex items-center gap-1 hover:text-ink">
            {t.footer.top} <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
