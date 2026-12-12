# Portfolio · Facundo Ferreyra

Next.js (App Router) + TypeScript + Tailwind + Motion + Lenis. Export estático para GitHub Pages → https://facuuz3.github.io

## Correr en local

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # genera ./out (sitio estático)
```

## Editar contenido (sin tocar componentes)

- `src/content/site.ts` → links, textos ES/EN, servicios, stack, testimonios, bio.
- `src/content/projects.ts` → proyectos (problema, solución, features, stack, links, imágenes).
- Colores y tipografías → tokens al principio de `src/app/globals.css`.

## Pendientes ([COMPLETAR])

1. `site.ts`: WhatsApp (opcional) y clave de Web3Forms para que el formulario envíe directo (sin clave abre tu mail).
2. `public/cv.pdf`: tu CV (el botón "Descargar CV" apunta ahí).
3. `public/facu.jpg`: tu foto para "Sobre mí" (formato vertical 4:5).
5. Capturas reales (con datos de prueba) en `public/projects/<slug>/` reemplazando los `.svg` de ejemplo. Tamaño recomendado 1600×1000.
6. Testimonios: agregalos en `site.ts` (`testimonials.items`, ES y EN). Si está vacío, la sección no se muestra.

## Publicar

1. Subí este proyecto al repo `FacuuZ3.github.io` (rama `main`).
2. En GitHub: Settings → Pages → Source: **GitHub Actions**.
3. Cada push a `main` despliega solo (`.github/workflows/deploy.yml`).
