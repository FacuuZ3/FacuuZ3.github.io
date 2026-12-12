import type { Lang } from "./site";

// Proyectos. Las imágenes van en public/projects/<slug>/.
// Reemplazá los .svg de ejemplo por capturas reales (con datos de prueba) y actualizá las rutas.

type L = Record<Lang, string>;

export type Project = {
  slug: string;
  title: string;
  category: L;
  year: string;
  status: L;
  cover: string;
  gallery: string[];
  problem: L;
  solution: L;
  role: L;
  features: Record<Lang, string[]>;
  stack: string[];
  privateCode?: boolean; // muestra el badge "Código privado"
  repo?: string;
  site?: string;
};

export const projects: Project[] = [
  {
    slug: "sistema-peluqueria",
    title: "Sistema de gestión para peluquería",
    category: { es: "Sistema de gestión · Cliente real", en: "Management system · Real client" },
    year: "2026",
    status: { es: "En producción", en: "In production" },
    cover: "/projects/peluqueria/cover.svg",
    gallery: [
      "/projects/peluqueria/dashboard.svg",
      "/projects/peluqueria/catalogo.svg",
      "/projects/peluqueria/ventas.svg",
    ],
    problem: {
      es: "La peluquería manejaba turnos, ventas, señas y stock con cuaderno, planillas y mensajes sueltos. No había forma de saber cuánto se vendía, qué insumos se gastaban ni quién debía plata.",
      en: "The salon handled appointments, sales, deposits and stock with notebooks, spreadsheets and scattered messages. There was no way to know what was sold, which supplies were used or who owed money.",
    },
    solution: {
      es: "Un sistema web con sitio público de catálogo y un back-office que centraliza ventas, cobros, facturación y stock, con integraciones de pago y avisos automáticos.",
      en: "A web system with a public catalog site and a back-office that centralizes sales, payments, invoicing and stock, with payment integrations and automatic notifications.",
    },
    role: {
      es: "Desarrollo full-stack de punta a punta: relevamiento con la clienta, modelo de datos, backend, frontend, deploy y soporte.",
      en: "End-to-end full-stack development: requirements with the client, data model, backend, frontend, deployment and support.",
    },
    features: {
      es: [
        "Ventas con pagos parciales y anulación",
        "Señas online con Mercado Pago",
        "Facturación electrónica (API de TusFacturas)",
        "Avisos automáticos por WhatsApp",
        "Planes y membresías",
        "Control de gastos e insumos por servicio",
        "Arquitectura en capas: route handler → service → repository, con Zod y tests",
      ],
      en: [
        "Sales with partial payments and voids",
        "Online deposits with Mercado Pago",
        "Electronic invoicing (TusFacturas API)",
        "Automatic WhatsApp notifications",
        "Plans and memberships",
        "Expense and per-service supply tracking",
        "Layered architecture: route handler → service → repository, with Zod and tests",
      ],
    },
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Auth.js", "Zod", "TanStack Query", "Tailwind", "Vercel"],
    privateCode: true,
    repo: "",
    site: "", // COMPLETAR si la clienta está de acuerdo
  },
  {
    slug: "padel-turnos",
    title: "Pádel Turnos",
    category: { es: "Reservas online · Proyecto final UTN", en: "Online booking · UTN final project" },
    year: "2026",
    status: { es: "Proyecto final TUP", en: "Final degree project" },
    cover: "/projects/padel/cover.svg",
    gallery: ["/projects/padel/reservas.svg", "/projects/padel/admin.svg"],
    problem: {
      es: "Reservar una cancha de pádel suele depender de llamadas y mensajes: turnos superpuestos, horarios que nadie confirma y dos personas reservando el mismo hueco.",
      en: "Booking a padel court usually depends on calls and messages: overlapping slots, unconfirmed times and two people booking the same slot.",
    },
    solution: {
      es: "Una plataforma web de reserva de canchas con disponibilidad en tiempo real, cuentas verificadas y control de concurrencia para que un turno nunca se reserve dos veces. Proyecto final de la Tecnicatura Universitaria en Programación (UTN FRRq).",
      en: "A court booking web platform with real-time availability, verified accounts and concurrency control so a slot can never be booked twice. Final project of the Programming degree (UTN Reconquista).",
    },
    role: {
      es: "Análisis, diseño, desarrollo full-stack y documentación del sistema.",
      en: "Analysis, design, full-stack development and documentation of the system.",
    },
    features: {
      es: [
        "Reserva de canchas por día y horario",
        "Autenticación con JWT y verificación por email",
        "Control de concurrencia con transacciones: sin reservas dobles",
        "Monorepo con backend en NestJS + Prisma y frontend en Next.js",
        "Panel de administración de turnos",
      ],
      en: [
        "Court booking by day and time",
        "JWT authentication with email verification",
        "Transactional concurrency control: no double bookings",
        "Monorepo with a NestJS + Prisma backend and a Next.js frontend",
        "Booking admin panel",
      ],
    },
    stack: ["NestJS", "Prisma", "Next.js", "TypeScript", "shadcn/ui", "JWT"],
    repo: "https://github.com/FacuuZ3/GestionTurnos",
    site: "",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
