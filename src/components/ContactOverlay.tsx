"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Mail, MessageCircle, X } from "lucide-react";
import { BrandIcon } from "./BrandIcon";
import { profile } from "@/content/site";
import { useSite } from "./Providers";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactOverlay() {
  const { t, contactOpen, closeContact } = useSite();
  const panel = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<Status>("idle");

  // Esc para cerrar, focus trap y bloqueo de scroll
  useEffect(() => {
    if (!contactOpen) return;
    const prev = document.activeElement as HTMLElement | null;
    document.documentElement.style.overflow = "hidden";
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    const focusables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>("a[href], button, input, textarea") ?? []);
    setTimeout(() => focusables()[1]?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeContact();
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      prev?.focus();
    };
  }, [contactOpen, closeContact]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    if (!profile.web3formsKey) {
      // Sin clave: abre el cliente de mail con el mensaje armado
      const to = profile.links.email;
      const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href = `mailto:${to}?subject=${encodeURIComponent("Contacto desde el portfolio")}&body=${body}`;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: profile.web3formsKey,
          subject: "Contacto desde el portfolio",
          name,
          email,
          message,
        }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  const { links } = profile;
  const contacts = [
    links.email && { href: `mailto:${links.email}`, label: links.email, icon: Mail },
    links.whatsapp && { href: `https://wa.me/${links.whatsapp}`, label: "WhatsApp", icon: MessageCircle },
    links.github && { href: links.github, label: "GitHub", icon: (p: { size?: number; className?: string }) => <BrandIcon name="siGithub" {...p} /> },
    links.linkedin && { href: links.linkedin, label: "LinkedIn", icon: (p: { size?: number; className?: string }) => <BrandIcon name="linkedin" {...p} /> },
  ].filter(Boolean) as { href: string; label: string; icon: (p: { size?: number; className?: string }) => React.ReactNode }[];

  return (
    <AnimatePresence>
      {contactOpen && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-title"
          data-lenis-prevent
          className="fixed inset-0 z-[80] overflow-y-auto bg-charcoal text-cream"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="flex items-center justify-between px-6 py-5 md:px-10">
            <span className="font-script text-2xl font-bold">
              Facu<span className="text-accent">.</span>
            </span>
            <button
              onClick={closeContact}
              aria-label={t.contact.close}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 transition-colors hover:bg-white/10"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mx-auto grid max-w-6xl gap-14 px-6 pt-6 pb-16 md:grid-cols-[1.1fr_1fr] md:px-10 md:pt-16">
            <motion.form
              onSubmit={onSubmit}
              className="order-2 flex flex-col gap-4 md:order-1"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <Field name="name" label={t.contact.name} autoComplete="name" />
              <Field name="email" type="email" label={t.contact.email} autoComplete="email" />
              <Field name="message" label={t.contact.message} textarea />
              <div className="flex items-center gap-4">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-bone transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60"
                >
                  {status === "sending" ? t.contact.sending : t.contact.send}
                  <ArrowUpRight size={18} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <p aria-live="polite" className="text-sm text-cream/70">
                  {status === "sent" && t.contact.sent}
                  {status === "error" && t.contact.error}
                </p>
              </div>
            </motion.form>

            <motion.div
              className="order-1 md:order-2"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.6 }}
            >
              <h2 id="contact-title" className="text-4xl leading-[1.05] font-semibold tracking-tight text-balance md:text-6xl">
                {t.contact.title}
              </h2>
              <ul className="mt-10 flex flex-col gap-1">
                {contacts.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <a
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      className="group flex items-center gap-3 border-b border-white/10 py-3 text-cream/85 transition-colors hover:text-cream"
                    >
                      <Icon size={18} className="text-accent" />
                      <span>{label}</span>
                      <ArrowUpRight size={16} className="ml-auto opacity-40 transition-all group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-6 font-mono text-xs tracking-wider text-cream/50 uppercase">{t.contact.location}</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  name,
  label,
  type = "text",
  textarea,
  autoComplete,
}: {
  name: string;
  label: string;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
}) {
  const cls =
    "w-full rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-cream placeholder:text-cream/40 transition-colors focus:border-accent focus:bg-white/[0.07] focus:outline-none";
  return (
    <label className="flex flex-col gap-2">
      <span className="font-mono text-xs tracking-wider text-cream/60 uppercase">{label}</span>
      {textarea ? (
        <textarea name={name} required rows={5} className={`${cls} resize-none`} />
      ) : (
        <input name={name} type={type} required autoComplete={autoComplete} className={cls} />
      )}
    </label>
  );
}
