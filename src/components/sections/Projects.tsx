"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/content/projects";
import { useSite } from "../Providers";

/** Grilla full-bleed: un recuadro por proyecto. */
export function Projects() {
  const { t, lang } = useSite();
  const [hover, setHover] = useState<string | null>(null);

  return (
    <section id="proyectos" className="bg-cream pt-28">
      <div className="mx-auto mb-12 flex max-w-6xl flex-col gap-3 px-6 md:flex-row md:items-end md:justify-between">
        <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">{t.projects.title}</h2>
        <p className="max-w-xs text-muted md:text-right">{t.projects.subtitle}</p>
      </div>

      <ul className="grid grid-cols-1 md:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link
              href={`/proyectos/${p.slug}/`}
              onPointerEnter={() => setHover(p.slug)}
              onPointerLeave={() => setHover(null)}
              className="group relative block aspect-[16/11] overflow-hidden bg-charcoal md:aspect-auto md:h-[62vh]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.cover}
                alt={p.title}
                loading="lazy"
                width={1280}
                height={800}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <motion.div
                aria-hidden
                className="absolute inset-0 bg-charcoal"
                animate={{ opacity: hover && hover !== p.slug ? 0.55 : 0 }}
                transition={{ duration: 0.4 }}
              />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-charcoal/85 via-charcoal/30 to-transparent p-6 pt-24 text-cream">
                <div>
                  <p className="text-lg font-semibold">{p.title}</p>
                  <p className="text-sm text-cream/70">{p.category[lang]}</p>
                </div>
                <span className="flex shrink-0 items-center gap-1 rounded-full bg-cream/10 px-3 py-1.5 text-xs backdrop-blur transition-colors group-hover:bg-accent">
                  {t.projects.view}
                  <ArrowUpRight size={14} />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
