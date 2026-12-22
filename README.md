# Iglesia El Divino Redentor — Sitio web

Landing page institucional de la **Iglesia Nacional Presbiteriana El Divino Redentor**, ubicada en Kimbilá, Izamal, Yucatán, México.

🌐 **Sitio oficial:** https://iglesiadivinoredentorkimbila.com/

(Dirección técnica del mismo Worker: https://tanstack-start-app.el-divino-redentor-kimbila.workers.dev — muestra exactamente lo mismo.)

## ¿Qué es este proyecto?

Es un sitio web de una página principal más `/historia`, que presenta la información pública de la iglesia: historia, estadísticas de la congregación, testimonios, liderazgo, ministerios, horarios de culto, eventos, galería fotográfica y datos de contacto.

**Secciones de la página**, en orden: Inicio · Estadísticas · Testimonios · Liderazgo · Ministerios · Eventos (franja "Nuestra semana" + eventos especiales) · Galería · Contacto.

**Tema de temporada:** en Navidad el sitio cambia solo de portada, logo y colores, y después vuelve al diseño general. Las fechas están en `CHRISTMAS` (`src/data/church.ts`).

### Objetivo del sitio

- **Informar** a visitantes y miembros sobre la iglesia, sus organizaciones y sus actividades.
- **Invitar** a conocer la congregación y asistir a los cultos.
- **Facilitar el contacto**, principalmente a través de WhatsApp (también Facebook e Instagram).

El sitio está pensado para ser fácil de mantener: **todo el contenido vive en un solo archivo de datos** (`src/data/church.ts`), de modo que actualizar textos, eventos o liderazgo no requiere tocar el diseño ni la lógica.

## Stack tecnológico

| Capa | Tecnología |
|------|-----------|
| Framework | [TanStack Start](https://tanstack.com/start) (React 19 + TanStack Router v1, con SSR) |
| Build | Vite 7 + `@lovable.dev/vite-tanstack-config` (incluye el plugin de Cloudflare) |
| Estilos | Tailwind CSS v4 + tokens CSS personalizados (`src/styles.css`) |
| Componentes UI | [shadcn/ui](https://ui.shadcn.com) (sobre primitivas Radix UI) |
| Iconos | lucide-react |
| Lenguaje | TypeScript 5 |
| Destino de despliegue | Cloudflare Workers (vía Wrangler) |
| Lint / Formato | ESLint + Prettier |

## Estructura principal

```
.
├── public/
│   ├── gallery/           # Fotos de la galería (se enlazan como /gallery/...)
│   └── events/            # Banners de eventos (se enlazan como /events/...)
├── src/
│   ├── assets/            # Imágenes estáticas del diseño (logo, hero) — vía import
│   ├── components/
│   │   ├── ui/            # Componentes base shadcn/ui — NO modificar
│   │   └── site/          # Componentes propios del sitio
│   ├── data/
│   │   └── church.ts      # FUENTE ÚNICA DE VERDAD de todo el contenido
│   ├── hooks/             # Hooks personalizados
│   ├── lib/               # Utilidades
│   ├── routes/
│   │   ├── __root.tsx     # Layout raíz (head, SSR shell, errores)
│   │   ├── index.tsx      # Página principal (compone sus secciones)
│   │   └── historia.tsx   # Página de Historia (/historia)
│   ├── server.ts          # Entry SSR para Cloudflare Workers
│   └── styles.css         # Estilos globales y tokens de color
├── docs/                  # Documentación del proyecto (ver abajo)
├── wrangler.jsonc         # Configuración de Cloudflare Workers
├── vite.config.ts         # Configuración de Vite
└── CLAUDE.md              # Guía para asistentes de IA (Claude Code)
```

## Documentación

| Documento | Para qué sirve |
|-----------|----------------|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Cómo está diseñado el proyecto y por qué |
| [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) | Cómo editar textos, eventos, liderazgo, ministerios y horarios |
| [docs/IMAGES-GUIDE.md](docs/IMAGES-GUIDE.md) | Cómo agregar y optimizar fotos correctamente |
| [docs/WORKFLOW.md](docs/WORKFLOW.md) | Flujo de trabajo con Git (ramas, commits, pull requests) |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | Cómo publicar actualizaciones en Cloudflare y volver atrás |
| [docs/CHECKLIST.md](docs/CHECKLIST.md) | Listas de verificación antes de commitear, subir o desplegar |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | Historial de cambios y pendientes para mejoras futuras |

## Requisitos previos

- **Node.js 20 o superior** (recomendado LTS).
- npm (incluido con Node). El repositorio incluye `package-lock.json`.

## Instalación

```bash
npm install
```

## Comandos

```bash
npm run dev       # Servidor de desarrollo (http://localhost:8080 por defecto)
npm run build     # Build de producción (target: Cloudflare Workers)
npm run preview   # Previsualiza el build de producción localmente
npm run lint      # Revisa el código con ESLint
npm run format    # Formatea el código con Prettier
```

Para desarrollo del día a día basta con `npm run dev`. Antes de subir cambios, corre `npm run lint` y `npm run build` (ver [docs/WORKFLOW.md](docs/WORKFLOW.md)).

## Estado del repositorio y ramas

> [!IMPORTANT]
> - **`main`** es la rama **oficial y publicada**: lo que está aquí es lo que ven los visitantes. Se despliega desde ella.
> - Cada cambio se hace en una rama **`feat/*`** o **`fix/*`** creada desde `main`, se revisa en local y se fusiona a `main` cuando está aprobado.
> - **`version-general`** y **`version-navidad`** guardan el diseño común y el navideño. Son de referencia: no se publican directamente.
> - **`develop`** ya no se usa (quedó atrás de `main`); no trabajes sobre ella sin ponerla al día primero.
>
> Ver [docs/WORKFLOW.md](docs/WORKFLOW.md).

## Despliegue (resumen)

El sitio está publicado en **Cloudflare Workers** y se ve en **https://iglesiadivinoredentorkimbila.com/**. Para subir una actualización, desde `main`:

```bash
npm run lint && npm run build
npx wrangler deploy
```

Cada despliegue reemplaza la versión en vivo. Si algo sale mal, se vuelve atrás con `npx wrangler rollback`. Detalles completos en [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Licencia y uso

Proyecto institucional de uso privado para la Iglesia Nacional Presbiteriana El Divino Redentor. El contenido (textos, datos de personas, fotos) es propiedad de la congregación.
