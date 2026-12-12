// Todo el texto del sitio vive acá. Editá estos valores sin tocar componentes.
// Los datos marcados con COMPLETAR se ocultan o quedan como placeholder hasta cargarlos.

export type Lang = "es" | "en";

export const profile = {
  name: "Facundo Ferreyra",
  short: "Facu",
  location: "Reconquista, Santa Fe, Argentina",
  url: "https://facuuz3.github.io",
  links: {
    github: "https://github.com/FacuuZ3",
    linkedin: "https://www.linkedin.com/in/facundo-ferreyra-dev",
    email: "facuferreyrazz3@gmail.com",
    whatsapp: "", // COMPLETAR: solo números con código de país, ej. 5493482000000
    cv: "/cv.pdf", // subí tu CV a public/cv.pdf
  },
  // COMPLETAR: clave de Web3Forms (https://web3forms.com). Sin clave, el formulario abre tu mail.
  web3formsKey: "",
};

export const stack = [
  { name: "Next.js", icon: "siNextdotjs" },
  { name: "React", icon: "siReact" },
  { name: "TypeScript", icon: "siTypescript" },
  { name: "PostgreSQL", icon: "siPostgresql" },
  { name: "Prisma", icon: "siPrisma" },
  { name: "Auth.js", icon: "" },
  { name: "Zod", icon: "siZod" },
  { name: "TanStack Query", icon: "siReactquery" },
  { name: "Tailwind CSS", icon: "siTailwindcss" },
  { name: "Vercel", icon: "siVercel" },
  { name: "Git / GitHub", icon: "siGithub" },
  { name: "C# · Java · C++ · SQL", icon: "" },
] as const;

export type Testimonial = { quote: string; name: string; business: string };

const es = {
  nav: { projects: "Proyectos", services: "Servicios", stack: "Stack", about: "Sobre mí", talk: "Hablemos", home: "Inicio" },
  intro: { skip: "Click para saltear" },
  hero: {
    eyebrow: "Desarrollador Full-Stack · Next.js · TypeScript · PostgreSQL",
    phrase: "TODO SISTEMA EMPIEZA CON UN PROBLEMA REAL.",
    available: "Disponible para proyectos",
    ctaProjects: "Ver proyectos",
    ctaCv: "Descargar CV",
  },
  manifesto: {
    label: "Manifiesto",
    text: "SOY FACU. DESARROLLO SISTEMAS WEB COMPLETOS, DE LA BASE DE DATOS AL DEPLOY, PARA NEGOCIOS QUE NECESITAN ORDENAR SU DÍA A DÍA.",
    chips: ["full-stack", "Next.js", "en producción"],
  },
  services: {
    title: "Servicios",
    subtitle: "Lo que construyo para que un negocio funcione mejor.",
    items: [
      { title: "Sistemas de gestión", text: "Ventas, stock, clientes y caja en un solo lugar, a medida del negocio." },
      { title: "Sitios web y landings", text: "Rápidos, claros y pensados para que te contacten." },
      { title: "Turnos y reservas online", text: "Agenda que se llena sola, con confirmaciones y recordatorios." },
      { title: "Integraciones", text: "Pagos con Mercado Pago, facturación electrónica y avisos por WhatsApp." },
      { title: "Mantenimiento y hosting", text: "Me ocupo de que siga andando: deploys, backups y mejoras." },
    ],
  },
  projects: { title: "Proyectos", subtitle: "Software real, usado por gente real.", view: "Ver proyecto" },
  stackSection: { title: "Stack", subtitle: "Las herramientas con las que trabajo todos los días." },
  testimonials: { title: "Testimonios", items: [] as Testimonial[] },
  cta: { pre: "¿Tenés una idea o un problema para resolver?", button: "HABLEMOS" },
  contact: {
    title: "TODO GRAN SISTEMA EMPEZÓ CON UNA CHARLA.",
    name: "Nombre",
    email: "Email",
    message: "Contame qué necesitás",
    send: "Enviar",
    sending: "Enviando…",
    sent: "¡Gracias! Te respondo pronto.",
    error: "No se pudo enviar. Escribime directo por mail.",
    close: "Cerrar",
    location: "Reconquista, Santa Fe · trabajo remoto",
  },
  footer: { made: "Diseñado y desarrollado por Facundo Ferreyra.", top: "Volver arriba" },
  about: {
    heroPhrase: "ENTENDER EL PROBLEMA ES LA MITAD DEL CÓDIGO.",
    hello: "Hola, soy Facu",
    // Bio en primera persona. Editala a gusto.
    bio: [
      "Soy Técnico Universitario en Programación (UTN Facultad Regional Reconquista) y Técnico en Equipos e Instalaciones Electromecánicas. Desarrollo sistemas web completos para negocios reales: desde el modelo de datos hasta el deploy y el soporte.",
      "También trabajo en gestión operativa y de caja. Todos los días veo cómo se cierran cajas, se controla stock y se atiende a decenas de clientes, así que conozco de primera mano los procesos que el software tiene que resolver.",
      "Me gusta el código prolijo, las arquitecturas simples y entregar cosas que se usan. Busco un puesto de desarrollo y tomo proyectos freelance, también en remoto.",
    ],
    facts: [
      { k: "Base", v: "Reconquista, Santa Fe" },
      { k: "Formación", v: "TUP · UTN FRRq" },
      { k: "Idiomas", v: "Español nativo · inglés intermedio" },
    ],
    valuesTitle: "Valores",
    values: ["RESOLVER", "APRENDER", "CUMPLIR"],
    photoAlt: "Foto de Facundo Ferreyra",
    photoPending: "Tu foto va acá (public/facu.jpg)",
  },
  project: {
    back: "Todos los proyectos",
    problem: "Problema",
    solution: "Solución",
    role: "Rol",
    stack: "Stack",
    features: "Qué hace",
    links: "Links",
    privateCode: "Código privado",
    repo: "Repositorio",
    site: "Sitio",
    next: "Siguiente proyecto",
  },
};

export type Dict = typeof es;

const en: Dict = {
  nav: { projects: "Projects", services: "Services", stack: "Stack", about: "About", talk: "Let's talk", home: "Home" },
  intro: { skip: "Click to skip" },
  hero: {
    eyebrow: "Full-Stack Developer · Next.js · TypeScript · PostgreSQL",
    phrase: "EVERY SYSTEM STARTS WITH A REAL PROBLEM.",
    available: "Open to projects",
    ctaProjects: "See projects",
    ctaCv: "Download CV",
  },
  manifesto: {
    label: "Manifesto",
    text: "I'M FACU. I BUILD COMPLETE WEB SYSTEMS, FROM THE DATABASE TO DEPLOYMENT, FOR BUSINESSES THAT NEED THEIR DAY-TO-DAY IN ORDER.",
    chips: ["full-stack", "Next.js", "in production"],
  },
  services: {
    title: "Services",
    subtitle: "What I build so a business runs better.",
    items: [
      { title: "Management systems", text: "Sales, stock, clients and cash in one place, tailored to the business." },
      { title: "Websites & landing pages", text: "Fast, clear and built to get you contacted." },
      { title: "Online booking", text: "A calendar that fills itself, with confirmations and reminders." },
      { title: "Integrations", text: "Mercado Pago payments, electronic invoicing and WhatsApp notifications." },
      { title: "Maintenance & hosting", text: "I keep it running: deploys, backups and improvements." },
    ],
  },
  projects: { title: "Projects", subtitle: "Real software, used by real people.", view: "View project" },
  stackSection: { title: "Stack", subtitle: "The tools I work with every day." },
  testimonials: { title: "Testimonials", items: [] as Testimonial[] },
  cta: { pre: "Got an idea or a problem to solve?", button: "LET'S TALK" },
  contact: {
    title: "EVERY GREAT SYSTEM STARTED WITH A CONVERSATION.",
    name: "Name",
    email: "Email",
    message: "Tell me what you need",
    send: "Send",
    sending: "Sending…",
    sent: "Thanks! I'll get back to you soon.",
    error: "Couldn't send it. Email me directly instead.",
    close: "Close",
    location: "Reconquista, Argentina · remote work",
  },
  footer: { made: "Designed and built by Facundo Ferreyra.", top: "Back to top" },
  about: {
    heroPhrase: "UNDERSTANDING THE PROBLEM IS HALF THE CODE.",
    hello: "Hi, I'm Facu",
    bio: [
      "I hold a university degree in Programming (UTN, Reconquista) and a technical degree in Electromechanical Equipment and Installations. I build complete web systems for real businesses: from the data model to deployment and support.",
      "I also work in operations and cash management. Every day I see how registers are closed, stock is tracked and dozens of customers are served, so I know first-hand the processes software has to solve.",
      "I like clean code, simple architectures and shipping things people actually use. I'm looking for a developer role and take on freelance projects, remote included.",
    ],
    facts: [
      { k: "Based in", v: "Reconquista, Argentina" },
      { k: "Education", v: "Programming degree · UTN" },
      { k: "Languages", v: "Native Spanish · intermediate English" },
    ],
    valuesTitle: "Values",
    values: ["SOLVE", "LEARN", "DELIVER"],
    photoAlt: "Photo of Facundo Ferreyra",
    photoPending: "Your photo goes here (public/facu.jpg)",
  },
  project: {
    back: "All projects",
    problem: "Problem",
    solution: "Solution",
    role: "Role",
    stack: "Stack",
    features: "What it does",
    links: "Links",
    privateCode: "Private code",
    repo: "Repository",
    site: "Website",
    next: "Next project",
  },
};

export const dictionaries: Record<Lang, Dict> = { es, en };
