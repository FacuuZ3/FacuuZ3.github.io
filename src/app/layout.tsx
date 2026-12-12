import type { Metadata, Viewport } from "next";
import "./globals.css";
import { caveat, inter, plexMono } from "./fonts";
import { profile } from "@/content/site";
import { Providers } from "@/components/Providers";
import { Navbar } from "@/components/Navbar";
import { ContactOverlay } from "@/components/ContactOverlay";
import { Intro } from "@/components/Intro";
import { Cursor, SmoothScroll } from "@/components/Effects";

const description =
  "Facundo Ferreyra — Desarrollador Full-Stack (Next.js, TypeScript, PostgreSQL). Sistemas web completos para negocios reales, de la base de datos al deploy.";

export const metadata: Metadata = {
  metadataBase: new URL(profile.url),
  title: { default: "Facundo Ferreyra · Desarrollador Full-Stack", template: "%s · Facundo Ferreyra" },
  description,
  authors: [{ name: profile.name, url: profile.url }],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: profile.url,
    title: "Facundo Ferreyra · Desarrollador Full-Stack",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Facundo Ferreyra · Desarrollador Full-Stack" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export const viewport: Viewport = { themeColor: "#1f1d1a" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.short,
  jobTitle: "Desarrollador Full-Stack",
  url: profile.url,
  address: { "@type": "PostalAddress", addressLocality: "Reconquista", addressRegion: "Santa Fe", addressCountry: "AR" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "UTN Facultad Regional Reconquista" },
  knowsAbout: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "React"],
  sameAs: [profile.links.github, profile.links.linkedin].filter(Boolean),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" id="top" className={`${inter.variable} ${plexMono.variable} ${caveat.variable}`}>
      <body className="grain">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Providers>
          <a href="#contenido" className="sr-only z-[100] rounded-full bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:top-4 focus:left-4">
            Saltar al contenido
          </a>
          <SmoothScroll />
          <Cursor />
          <Intro />
          <Navbar />
          <main id="contenido">{children}</main>
          <ContactOverlay />
        </Providers>
      </body>
    </html>
  );
}
