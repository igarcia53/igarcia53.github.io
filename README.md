# Portafolio de Ivan Garcia Vega

Sitio personal en Astro 7, salida estática. Toolchain con **Bun**. La versión publicada anterior queda en `legacy-v1/` y el build la copia a `dist/legacy-v1/` para que siga disponible en `/legacy-v1`.

Explicación pública del stack: [/site/](https://igarcia53.github.io/site/). Caso de producto: [/qorasuite/](https://igarcia53.github.io/qorasuite/).

## Requisitos

- Bun 1.1 o superior (desarrollo y CI).
- Node.js 22 o superior (compatible con el toolchain de Astro).

## Comandos

```bash
bun install
bun run check    # genera los tipos de Astro y luego ejecuta tsc
bun run dev      # http://localhost:4321
bun run build    # genera dist/ y copia legacy-v1
bun run preview  # sirve dist/ en local
```

`bun run check` ejecuta `astro sync` antes de `tsc`. En un checkout limpio esa carpeta `.astro/` no existe, y sin ella las colecciones quedan sin tipo.

## Arquitectura

1. **Contenido** en `src/content/`, validado en `src/content.config.ts` (Zod).
2. **Páginas** Astro en `src/pages/` leen colecciones vía `src/lib/content.ts`.
3. **Build** estático → `dist/`; GitHub Actions publica solo ese directorio.

Colecciones:

- `work`: trayectoria
- `projects`: proyectos (`draft: true` no genera página)
- `blog`: notas (`draft: true` fuera del listado y del RSS)
- `courses` y `lessons`: hub EdTech en `/learn` (campo opcional `videoUrl`)
- `videos`: clips TikTok/YouTube en `/media` (solo URL)

Páginas dedicadas (no son colecciones): `/qorasuite/`, `/site/`.

Las etiquetas tienen página propia (`/projects/etiqueta/...` y `/blog/etiqueta/...`). No hay buscador: el archivo publicado no justifica un índice aparte.

## Deploy

El workflow de GitHub Actions, en cada push a `master`, instala con Bun (`bun install --frozen-lockfile`), ejecuta `bun run check` y `bun run build`, y publica `dist/` en GitHub Pages. La raíz del sitio reemplaza https://igarcia53.github.io/ y el archivo anterior queda en https://igarcia53.github.io/legacy-v1/.
