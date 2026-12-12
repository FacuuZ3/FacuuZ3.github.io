"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowDown, Download } from "lucide-react";
import { projects } from "@/content/projects";
import { profile } from "@/content/site";
import { useSite } from "../Providers";

// Posición de cada card flotante: x/y en %, profundidad, rotaciones y ancho
const SLOTS = [
  { x: 3, y: 14, z: 60, rx: 8, ry: 22, rz: -6, w: 19, d: 9 },
  { x: 14, y: 62, z: -20, rx: -6, ry: 16, rz: 4, w: 17, d: 11 },
  { x: 72, y: 10, z: 20, rx: 10, ry: -20, rz: 5, w: 20, d: 10 },
  { x: 78, y: 58, z: 80, rx: -8, ry: -26, rz: -4, w: 18, d: 8 },
  { x: 40, y: 2, z: -120, rx: 14, ry: 0, rz: -2, w: 14, d: 12 },
  { x: 44, y: 78, z: -90, rx: -12, ry: 8, rz: 3, w: 15, d: 13 },
];

const images = projects.flatMap((p) => [p.cover, ...p.gallery]);

export function Hero() {
  const { t } = useSite();
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const rotY = useTransform(sx, [-1, 1], [-6, 6]);
  const rotX = useTransform(sy, [-1, 1], [5, -5]);

  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-charcoal text-cream"
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      {/* Cards flotantes en perspectiva */}
      <div aria-hidden className="pointer-events-none absolute inset-0 [perspective:1200px]">
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: rotX, rotateY: rotY }}>
          {SLOTS.map((s, i) => (
            <div
              key={i}
              className={`absolute [transform-style:preserve-3d] ${i > 3 ? "hidden md:block" : ""}`}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                width: `max(${s.w}vw, 120px)`,
                transform: `translateZ(${s.z}px) rotateX(${s.rx}deg) rotateY(${s.ry}deg) rotateZ(${s.rz}deg)`,
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={reduce ? { opacity: 0.9, y: 0 } : { opacity: 0.9, y: [0, -14, 0] }}
                transition={
                  reduce
                    ? { duration: 0 }
                    : {
                        opacity: { delay: 0.2 + i * 0.08, duration: 0.9 },
                        y: { duration: s.d, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 },
                      }
                }
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[i % images.length]}
                  alt=""
                  width={640}
                  height={400}
                  className="w-full rounded-xl border border-white/10 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.7)]"
                />
              </motion.div>
            </div>
          ))}
        </motion.div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_center,rgb(31_29_26/0.92)_0%,rgb(31_29_26/0.55)_60%,rgb(31_29_26/0.2)_100%)]" />
      </div>

      <div className="relative z-10 flex max-w-4xl flex-col items-center px-6 text-center">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[11px] tracking-wider text-cream/80 uppercase backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {t.hero.available}
        </motion.span>

        <h1 className="sr-only">
          {profile.name} — {t.hero.eyebrow}
        </h1>
        <Typewriter key={t.hero.phrase} text={t.hero.phrase} />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-8 max-w-xl text-sm text-cream/65 md:text-base"
        >
          <span className="text-cream">{profile.name}</span> · {t.hero.eyebrow}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#proyectos"
            className="inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-medium text-ink transition-transform hover:scale-[1.03] active:scale-95"
          >
            {t.hero.ctaProjects}
            <ArrowDown size={16} />
          </a>
          <a
            href={profile.links.cv}
            download
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-white/10"
          >
            {t.hero.ctaCv}
            <Download size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/** Frase que se tipea letra por letra en monoespaciada. */
function Typewriter({ text }: { text: string }) {
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);

  useEffect(() => {
    if (reduce) return;
    let i = 0;
    let id: ReturnType<typeof setTimeout>;
    const tick = () => {
      i++;
      setN(i);
      if (i < text.length) id = setTimeout(tick, text[i - 1] === " " ? 90 : 55);
    };
    id = setTimeout(tick, 700);
    return () => clearTimeout(id);
  }, [text, reduce]);

  const shown = reduce ? text : text.slice(0, n);
  return (
    <p aria-label={text} className="font-mono text-3xl leading-tight font-medium tracking-tight text-balance sm:text-4xl md:text-6xl">
      <span aria-hidden>{shown}</span>
      <span aria-hidden className="caret text-accent">
        _
      </span>
      <span aria-hidden className="invisible">
        {reduce ? "" : text.slice(n)}
      </span>
    </p>
  );
}
