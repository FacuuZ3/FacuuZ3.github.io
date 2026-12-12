"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Lock } from "lucide-react";
import { getProject, projects } from "@/content/projects";
import { useSite } from "../Providers";
import { Cta, Footer } from "../sections/Closing";

export function ProjectDetail({ slug }: { slug: string }) {
  const { t, lang } = useSite();
  const p = getProject(slug)!;
  const idx = projects.findIndex((x) => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <>
      {/* Portada: título sobre carbón y captura enmarcada que se monta sobre la sección siguiente */}
      <section className="bg-charcoal px-6 pt-32 pb-40 text-cream md:pt-40 md:pb-56">
        <div className="mx-auto max-w-6xl">
          <Link href="/#proyectos" className="mb-8 inline-flex items-center gap-2 text-sm text-cream/70 hover:text-cream">
            <ArrowLeft size={16} /> {t.project.back}
          </Link>
          <p className="font-mono text-xs tracking-[0.2em] text-cream/60 uppercase">
            {p.category[lang]} · {p.year}
          </p>
          <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-7xl">{p.title}</h1>
            <span className="h-fit w-fit rounded-full border border-white/20 px-3 py-1 font-mono text-[11px] tracking-wider uppercase">
              {p.status[lang]}
            </span>
          </div>
        </div>
      </section>
      <div className="-mt-28 bg-[linear-gradient(to_bottom,transparent_50%,var(--cream)_50%)] px-4 md:-mt-44">
        <motion.img
          src={p.cover}
          alt={p.title}
          width={1600}
          height={1000}
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="relative mx-auto w-full max-w-6xl rounded-2xl border border-white/10 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)]"
        />
      </div>

      {/* Ficha */}
      <section className="bg-cream px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-[1.4fr_1fr]">
          <div className="space-y-10">
            <Block title={t.project.problem}>{p.problem[lang]}</Block>
            <Block title={t.project.solution}>{p.solution[lang]}</Block>
            <div>
              <Label>{t.project.features}</Label>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {p.features[lang].map((f) => (
                  <li key={f} className="flex gap-3 rounded-xl border border-sand bg-bone p-4 text-sm leading-relaxed">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="h-fit space-y-8 rounded-[var(--radius-card)] border border-sand bg-bone p-7 shadow-[var(--shadow-soft)] md:sticky md:top-28">
            <Block title={t.project.role}>{p.role[lang]}</Block>
            {p.stack.length > 0 && (
              <div>
                <Label>{t.project.stack}</Label>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-sand bg-cream px-3 py-1 font-mono text-xs">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {(p.privateCode || p.repo || p.site) && (
              <div>
                <Label>{t.project.links}</Label>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.privateCode && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-charcoal px-3 py-1.5 text-xs text-cream">
                      <Lock size={12} /> {t.project.privateCode}
                    </span>
                  )}
                  {p.repo && <ExtLink href={p.repo}>{t.project.repo}</ExtLink>}
                  {p.site && <ExtLink href={p.site}>{t.project.site}</ExtLink>}
                </div>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Galería: alterna ancho completo y pares */}
      <section className="bg-cream px-3 pb-3 md:px-4 md:pb-4">
        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {p.gallery.map((src, i) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.7 }}
              className={`overflow-hidden rounded-xl bg-sand ${i % 3 === 0 ? "md:col-span-2" : ""}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`${p.title} — captura ${i + 1}`} loading="lazy" width={1600} height={1000} className="w-full" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Siguiente */}
      {next.slug !== p.slug && (
        <Link href={`/proyectos/${next.slug}/`} className="group block bg-charcoal px-6 py-20 text-cream">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
            <div>
              <p className="font-mono text-xs tracking-[0.2em] text-cream/50 uppercase">{t.project.next}</p>
              <p className="mt-3 text-3xl font-semibold tracking-tight md:text-6xl">{next.title}</p>
            </div>
            <ArrowRight className="shrink-0 transition-transform group-hover:translate-x-2" size={40} />
          </div>
        </Link>
      )}

      <Cta />
      <Footer />
    </>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <p className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{children}</p>;
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <Label>{title}</Label>
      <p className="mt-3 text-lg leading-relaxed text-ink/85">{children}</p>
    </div>
  );
}

function ExtLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-1 rounded-full border border-ink/20 px-3 py-1.5 text-xs transition-colors hover:border-accent hover:text-accent-ink"
    >
      {children} <ArrowUpRight size={12} />
    </a>
  );
}
