# Portafolio Técnico — Oscar Quintana Moya

Sitio web estático construido con **Astro** y **Tailwind CSS**, diseñado con estética sobria de documentación técnica de ingeniería y preparado para desplegarse en **Cloudflare Pages**.

## Comandos locales

> En PowerShell con ejecución de scripts restringida, usa `npm.cmd` en lugar de `npm`.

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo local (http://localhost:4321)
npm run dev

# Generar compilación estática de producción en /dist
npm run build

# Previsualizar la compilación estática localmente
npm run preview
```

## Estructura principal

- `src/data/perfil.ts`: Textos de portada, sectores, marcos de referencia y pilares de trabajo.
- `src/content/proyectos/*.md`: Colección de casos de estudio en Markdown. Cada archivo `.md` nuevo se publica automáticamente en `/proyectos` y en la lista reciente de la portada.
- `src/data/herramientas.ts`: Catálogo de utilidades prácticas que se muestran en `/herramientas`.
- `src/layouts/BaseLayout.astro`: Estructura base, navegación responsive y selector de tema claro/oscuro.

## Cómo agregar un nuevo caso de estudio

Crea un archivo `.md` dentro de `src/content/proyectos/` con el siguiente encabezado:

```markdown
---
title: "Título del caso de estudio"
date: "2026-12-15"
category: "Continuidad Operacional"
summary: "Resumen breve del problema y resultado."
stack: ["ITIL 4", "Fibra Óptica", "Switches"]
---

## El problema
...
```

## Despliegue futuro en Cloudflare Pages

Cuando conectes este repositorio a Cloudflare Pages:
- **Framework preset:** Astro
- **Build command:** `npm run build`
- **Build output directory:** `dist`
