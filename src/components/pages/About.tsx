"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { projects } from "@/content/projects";
import { useSite } from "../Providers";
import { Cta, Footer } from "../sections/Closing";

const collage = projects.flatMap((p) => [p.cover, ...p.gallery]);

export function About() {
  const { t } = useSite();
  return (
    <>
      {/* Hero con collage oscurecido */}
      <section className="relative flex min-h-[80svh] items-center justify-center overflow-hidden bg-charcoal px-6 text-cream">
        <div aria-hidden className="absolute inset-0 grid -rotate-3 scale-110 grid-cols-3 gap-3 opacity-35 md:grid-cols-5">
          {Array.from({ length: 15 }).map((_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={collage[i % collage.length]} alt="" width={640} height={400} className="h-full w-full rounded-lg object-cover" />
          ))}
        </div>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(31_29_26/0.6),var(--charcoal)_75%)]" />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative max-w-3xl text-center font-mono text-3xl leading-tight font-medium text-balance md:text-5xl"
        >
          {t.about.heroPhrase}
        </motion.h1>
      </section>

      {/* Foto + bio */}
      <section className="bg-cream px-6 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl items-start gap-14 md:grid-cols-[0.9fr_1.1fr]">
          <Photo alt={t.about.photoAlt} pending={t.about.photoPending} />
          <div>
            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">{t.about.hello}</h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/80">
              {t.about.bio.map((p) => (
                <p key={p.slice(0, 20)}>{p}</p>
              ))}
            </div>
            <dl className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-sand bg-sand sm:grid-cols-3">
              {t.about.facts.map((f) => (
                <div key={f.k} className="bg-bone p-4">
                  <dt className="font-mono text-[11px] tracking-wider text-muted uppercase">{f.k}</dt>
                  <dd className="mt-1 text-sm font-medium">{f.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-sand px-6 py-24 md:py-32">
        <div className="mx-auto max-w-6xl">
          <p className="mb-8 font-mono text-xs tracking-[0.2em] text-muted uppercase">{t.about.valuesTitle}</p>
          <ul>
            {t.about.values.map((v, i) => (
              <motion.li
                key={v}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group flex items-center gap-6 border-b border-ink/15 py-6"
              >
                <span className="h-3 w-3 rounded-full border-2 border-ink/40 transition-colors group-hover:border-accent group-hover:bg-accent" />
                <span className="text-5xl font-semibold tracking-tight text-ink/85 transition-colors group-hover:text-accent md:text-8xl">
                  {v}
                </span>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <Cta />
      <Footer />
    </>
  );
}

/** Usa public/facu.jpg si existe; si no, muestra un placeholder. */
function Photo({ alt, pending }: { alt: string; pending: string }) {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    const img = new Image();
    img.onload = () => setOk(true);
    img.onerror = () => setOk(false);
    img.src = "/facu.jpg";
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, rotate: -4, y: 30 }}
      whileInView={{ opacity: 1, rotate: -2, y: 0 }}
      viewport={{ once: true }}
      className="relative mx-auto w-full max-w-sm rounded-[18px] border border-sand bg-bone p-3 pb-12 shadow-[var(--shadow-lift)]"
    >
      <div className="aspect-[4/5] overflow-hidden rounded-xl bg-sand">
        {ok ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src="/facu.jpg" alt={alt} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center font-mono text-xs text-muted">{ok === false ? pending : ""}</div>
        )}
      </div>
      <span className="absolute bottom-3 left-0 w-full text-center font-script text-2xl font-bold text-ink/80">Facu</span>
      <span aria-hidden className="absolute -top-3 left-1/2 h-6 w-20 -translate-x-1/2 rotate-2 bg-sand/80 shadow-sm" />
    </motion.div>
  );
}
