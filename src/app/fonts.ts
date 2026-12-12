import localFont from "next/font/local";

// Fuentes self-hosted desde paquetes de @fontsource (no dependen de Google en el build)
export const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-inter",
  weight: "100 900",
  display: "swap",
});

export const plexMono = localFont({
  src: [
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2", weight: "400" },
    { path: "../../node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const caveat = localFont({
  src: "../../node_modules/@fontsource/caveat/files/caveat-latin-700-normal.woff2",
  variable: "--font-caveat",
  weight: "700",
  display: "swap",
});
