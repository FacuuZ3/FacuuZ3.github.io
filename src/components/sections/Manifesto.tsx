"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useSite } from "../Providers";

/** Texto manifiesto que se revela palabra por palabra con el scroll. */
export function Manifesto() {
  const { t } = useSite();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = t.manifesto.text.split(" ");
  const [c1, c2, c3] = t.manifesto.chips;

  return (
    <section className="relative bg-cream px-6 py-32 md:py-44">
      <p className="mb-10 text-center font-mono text-[11px] tracking-[0.25em] text-muted uppercase">{t.manifesto.label}</p>
      <div ref={ref} className="relative mx-auto max-w-4xl">
        <Chip className="-top-8 left-0 -rotate-6 md:-left-10">{c1}</Chip>
        <Chip className="top-1/2 -right-2 rotate-3 md:-right-16">{c2}</Chip>
        <Chip className="-bottom-10 left-1/3 -rotate-2">{c3}</Chip>
        <p className="text-center font-mono text-2xl leading-[1.45] font-medium text-ink sm:text-3xl md:text-[2.6rem]">
          {words.map((w, i) => (
            <Word key={`${w}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} still={!!reduce}>
              {w}
            </Word>
          ))}
        </p>
      </div>
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  still,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  still: boolean;
}) {
  const opacity = useTransform(progress, range, [0.15, 1]);
  return (
    <motion.span style={{ opacity: still ? 1 : opacity }} className="mr-[0.6ch] inline-block">
      {children}
    </motion.span>
  );
}

function Chip({ children, className = "" }: { children: string; className?: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`absolute z-10 rounded-full border border-accent/60 bg-bone px-3 py-1 font-mono text-[11px] tracking-wide text-accent-ink shadow-[var(--shadow-soft)] ${className}`}
    >
      {children}
    </motion.span>
  );
}
