# Despliegue (Cloudflare Workers)

Cómo se construye y se despliega el sitio en Cloudflare Workers.

> [!IMPORTANT]
> **El sitio ya está publicado y en línea:**
> - Dominio oficial: **https://iglesiadivinoredentorkimbila.com/**
> - Dirección técnica del mismo Worker: https://tanstack-start-app.el-divino-redentor-kimbila.workers.dev
>
> Las dos sirven **el mismo Worker** (`tanstack-start-app`): un solo `wrangler deploy` actualiza ambas.
>
> Se despliega desde la rama `main`. Cada `npx wrangler deploy` **reemplaza la versión en vivo**, así que solo se ejecuta cuando el cambio está revisado y aprobado.

## Cómo publicar una actualización

```bash
git switch main            # el despliegue sale siempre de main
npm run lint               # 1. revisar
npm run build              # 2. compilar
npx wrangler deploy        # 3. publicar
```

Al terminar, Wrangler imprime la URL `workers.dev` y el *Version ID*. No menciona el dominio, pero también queda actualizado. Abre **https://iglesiadivinoredentorkimbila.com/** y revisa la sección que cambiaste. Si ves la versión anterior, recarga con **Ctrl + Shift + R**.

Para comprobarlo desde la terminal (ejemplo con un evento nuevo):

```bash
curl -s https://iglesiadivinoredentorkimbila.com/ | grep -a -o "Título del evento"
```

### Si algo sale mal: volver a la versión anterior

```bash
npx wrangler deployments list                 # ver el historial y copiar el Version ID bueno
npx wrangler rollback --version-id <ID>       # volver a esa versión
```

El *rollback* es inmediato y no requiere recompilar.

## Cómo está configurado

- El sitio usa **SSR** con TanStack Start. El entry de servidor es `src/server.ts`.
- `@cloudflare/vite-plugin` (incluido en el preset de Vite) empaqueta ese entry para **Cloudflare Workers**.
- La configuración del Worker está en `wrangler.jsonc`:
  - `name`: nombre del Worker.
  - `compatibility_date` y `compatibility_flags: ["nodejs_compat"]`: necesarios para que el runtime de Node funcione en Workers.
  - `main: "src/server.ts"`.

## Comandos principales

```bash
npm install         # Instalar dependencias
npm run dev         # Desarrollo local
npm run lint        # Revisar el código
npm run build       # Build de producción (genera el bundle del Worker)
npx wrangler deploy # Publicar en Cloudflare (solo desde main y con el cambio aprobado)
```

> La primera vez que uses Wrangler necesitarás autenticarte con la cuenta de Cloudflare de la iglesia:
> ```bash
> npx wrangler login
> ```
> (En Claude Code puedes escribir `! npx wrangler login` para ejecutarlo tú directamente. El `!` debe ir **al inicio**, sin espacios antes; si no, se toma como texto. También puedes pedirle a Claude que lo lance: se abre el navegador y solo tienes que aceptar.)

### Si el deploy falla con "Failed to fetch auth token"

La sesión de Cloudflare **vence** después de un tiempo sin usarse. El error se ve así:

```
X [ERROR] Failed to fetch auth token: 400 Bad Request
X [ERROR] In a non-interactive environment, it's necessary to set a CLOUDFLARE_API_TOKEN ...
```

No es un problema del código. La solución es correr `npx wrangler login`, aceptar en el navegador (**Allow**) y repetir `npx wrangler deploy`.

Justo después de desplegar, algunos servidores de Cloudflare pueden servir la versión anterior unos segundos (por ejemplo, un banner nuevo da 404). Es normal: recarga y en poco tiempo responde bien en todos.

## Qué revisar antes de desplegar

1. `npm run lint` y `npm run build` pasan sin errores.
2. El contenido en `src/data/church.ts` está actualizado y revisado (incluida la **privacidad** de personas).
3. El número de **WhatsApp** y el enlace de **Google Maps** son los reales (no los placeholders).
4. No hay secretos ni archivos `.env` versionados por error.
5. El `name` del Worker en `wrangler.jsonc` es el correcto para el entorno de destino.
6. Probaste el build localmente:
   ```bash
   npm run build
   npm run preview
   ```

(Lista completa en [CHECKLIST.md](CHECKLIST.md).)

## Consideraciones de Cloudflare Workers

- **Runtime, no Node completo**: Workers corre en un runtime tipo V8, no en Node estándar. Por eso se usa `nodejs_compat`. Evita depender de APIs de Node que no estén soportadas.
- **SSR en el edge**: el sitio se renderiza en los servidores de Cloudflare. Mantener las respuestas ligeras y las imágenes optimizadas (ver [IMAGES-GUIDE.md](IMAGES-GUIDE.md)) mejora el rendimiento.
- **Variables de entorno y secretos**: no se ponen en el código. En local van en `.dev.vars` (ignorado por Git); en producción se configuran con `npx wrangler secret put <NOMBRE>` o en el panel de Cloudflare.
- **Logs**: tras desplegar puedes ver la actividad con `npx wrangler tail`.

## Dominio propio

El dominio **iglesiadivinoredentorkimbila.com** ya está conectado al Worker desde el panel de Cloudflare (Custom Domain). Esa conexión **no** vive en `wrangler.jsonc`, así que no hay que tocar nada del código para mantenerla.

Si algún día se cambia o se agrega otro dominio:

1. En el panel de Cloudflare, agrega el dominio (o usa uno ya gestionado por Cloudflare).
2. Asocia el Worker al dominio mediante una **ruta personalizada (Custom Domain / Route)** en la configuración del Worker.
3. Verifica que el DNS apunte a Cloudflare (los registros se gestionan desde el mismo panel).
4. Prueba el dominio una vez propagado y actualiza la URL en `README.md`, este documento y `CLAUDE.md`.

## Si el SSL tarda en activarse

Es normal que el certificado SSL/TLS tarde un poco tras agregar un dominio:

- La emisión del certificado puede tardar desde **unos minutos hasta ~24 horas**.
- Verifica que el modo SSL/TLS en Cloudflare esté en **"Full"** (o "Full (strict)" si el origen tiene certificado válido).
- Confirma que el DNS esté correctamente propagado y con el proxy de Cloudflare activado (nube naranja).
- Si tras 24 horas sigue sin activarse, revisa el estado del certificado en **SSL/TLS → Edge Certificates** del panel.
- Mientras tanto, accede por la URL `*.workers.dev` que Cloudflare asigna al Worker para verificar que la app funciona.

## Recordatorio final

Despliega **solo desde `main`** y solo cuando el cambio esté revisado en local y aprobado. Cada deploy reemplaza lo que ven los visitantes (ver [WORKFLOW.md](WORKFLOW.md) y [CHECKLIST.md](CHECKLIST.md)).
