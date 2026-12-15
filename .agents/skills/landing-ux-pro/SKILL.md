---
name: landing-ux-pro
description: Disena, construye y verifica desde terminal frontends y landing pages de alta conversion con UX moderno, accesibilidad WCAG 2.2 AA y estetica distintiva. Usar cuando el usuario pida crear, redisenar, mejorar o auditar una landing page, sitio web corporativo, interfaz SaaS o frontend orientado a conversion.
---

# Landing & UX Pro (Warp Edition)

Construye frontends y landing pages con estetica de produccion, foco en conversion (CRO) y validacion tecnica y visual automatizable desde terminal.

## Fase 1: Estrategia y direccion visual (antes de editar archivos)

Antes de generar codigo, presenta un plan corto con:

1. **Objetivo unico de conversion:** CTA primario (ej. agendar demo, registro, compra) y accion secundaria de baja friccion.
2. **Direccion visual concreta:** Elige una estetica definida para el rubro (editorial minimalista, tecnico oscuro de alta precision, corporativo limpio de alto contraste o bento modular). Evita el estilo generico de IA (gradientes morado/azul repetitivos, tarjetas identicas sin jerarquia, copy vacio).
3. **Tokens semanticos:** Define variables CSS desde el inicio (`--bg-canvas`, `--bg-surface`, `--text-primary`, `--text-muted`, `--accent`, `--accent-hover`, `--border-subtle`) bajo proporcion 60-30-10 y contraste minimo 4.5:1 para texto normal (3:1 para texto grande e iconos).
4. **Tipografia:** Combina una fuente con caracter para headings y una altamente legible para cuerpo. Usa escala fluida con `clamp()` y limita el ancho de lectura a 55-70 caracteres (`max-w-prose`).

## Fase 2: Arquitectura de Landing Page (CRO + UX)

Estructura la pagina para comunicar valor en menos de 5 segundos:

1. **Navbar limpia:** Logo, maximo 4-5 enlaces claros y 1 CTA principal visible. Menu mobile accesible con soporte de teclado y cierre con `Escape`.
2. **Hero (Above the Fold):**
   - Titular de beneficio concreto (maximo 10 palabras).
   - Subtitulo que aclare para quien es y que problema resuelve.
   - CTA primario de alto contraste + microcopy reductor de friccion (ej. "Sin tarjeta", "Demo en 15 min").
   - Visual real del producto: mockup interactivo, vista de interfaz o diagrama funcional (sin stock generico).
3. **Prueba social inmediata:** Logos, metricas verificables o caso de uso resumido justo debajo del hero.
4. **Propuesta de valor (Bento o bloques asimetricos):** Resultados de negocio escaneables, nunca muros de texto.
5. **Flujo en 3 pasos:** Explica como funciona de principio a fin para eliminar friccion.
6. **Confianza y objeciones:** Testimonios especificos (rol, empresa, resultado), comparativa clara y FAQ accesible (`<details>` o acordeon con atributos ARIA).
7. **Cierre y Footer:** CTA final enfocado y estructura limpia.

## Fase 3: Implementacion moderna

- **Deteccion de stack:** Respeta el stack existente del repositorio. Si es un proyecto nuevo, prioriza TypeScript + React (Next.js, Vite o Astro para landings estaticas) + Tailwind CSS v4 + primitivas accesibles (Radix UI / shadcn/ui). Si se pide entrega sin build, usa HTML5 semantico + CSS moderno (Grid, Subgrid, Container Queries, `:has()`, variables CSS) + JS vanilla limpio.
- **Mobile-first estricto:** Disena desde 375px hacia arriba. Areas tactiles minimas de 44x44px en movil.
- **Interactividad y motion:** Estados visibles para `:hover`, `:focus-visible`, `:active` y `disabled`. Anima solo `transform` y `opacity`, respetando `@media (prefers-reduced-motion: reduce)`.
- **Rendimiento y SEO:** Un unico `<h1>`, encabezados sin saltos de nivel, etiquetas semanticas (`<header>`, `<main>`, `<section>`, `<footer>`), `width`/`height` explicitos para evitar CLS, `fetchpriority="high"` en el recurso hero y `loading="lazy"` fuera del fold.
- **Formularios con buen UX:** Labels reales vinculados (nunca solo `placeholder`), validacion clara en linea y estados de envio, exito y error.

## Fase 4: Verificacion obligatoria desde terminal en Warp

Antes de dar la tarea por terminada, ejecuta estas comprobaciones en orden:

1. **Validacion estatica:** Corre los scripts disponibles del proyecto (`typecheck` / `tsc --noEmit`, `lint` y `build`) y corrige cualquier error o warning bloqueante.
2. **Arranque y smoke check:** Levanta el servidor local si no esta corriendo y verifica que responda HTTP 200 sin errores de compilacion ni imports rotos.
3. **Auditoria de navegador (si hay Playwright, Playwright MCP o Lighthouse disponible):**
   - Inspecciona **Desktop (1440x900)** y **Mobile (390x844)**.
   - Verifica cero errores en consola y cero scroll horizontal en mobile (`document.documentElement.scrollWidth <= window.innerWidth`).
   - Confirma que titular y CTA primario queden visibles above the fold en ambos viewports y que menu mobile, tabs y FAQ funcionen con clic y teclado.
4. **Si no hay navegador headless instalado:** Verifica directamente en el codigo las reglas criticas (overflow en 375px, contraste de tokens, atributos `aria-*`, foco visible y metadatos SEO) y entrega la URL local lista para revisar.

## Antipatrones prohibidos

- Carruseles automaticos en el hero.
- Scroll-hijacking o animaciones que bloqueen la lectura inicial.
- Botones genericos ("Enviar", "Ver mas", "Click aqui") en vez de acciones orientadas a valor.
- Tarjetas saturadas con sombras pesadas, bordes redundantes o iconos decorativos sin funcion.
