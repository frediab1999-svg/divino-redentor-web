# Flujo de trabajo (Git)

Cómo trabajar de forma ordenada en este repositorio: ramas, commits, validación y publicación.

## Modelo de ramas

| Rama | Propósito | Estado |
|------|-----------|--------|
| **`main`** | Versión **oficial y publicada**: es lo que se ve en https://iglesiadivinoredentorkimbila.com/. | Activa. El despliegue sale siempre de aquí. |
| **`version-general`** | Copia del diseño general, tal como estaba publicado antes de la Navidad de 2026 (Historia dentro de la página principal). | Referencia: no se trabaja en ella. |
| **`version-navidad`** | Tema navideño y página `/historia`. | El tema se apaga solo al pasar la fecha `to` de `CHRISTMAS` en `church.ts`. |
| **`feat/*`** / **`fix/*`** | Una rama por cambio (ej. `feat/eventos-octubre`). | Se crean desde `main`, se revisan en local y se fusionan a `main` al aprobarse. |
| **`develop`** | Rama de trabajo de la etapa de preparación. | **En desuso**: quedó atrás de `main`. Si se retoma, primero ponerla al día (`git switch develop && git merge main`). |

> [!IMPORTANT]
> **Para volver al diseño general no hay que cambiar de rama:** el tema navideño se apaga solo (ver [CONTENT-GUIDE.md](CONTENT-GUIDE.md#temporada-navideña)). No publiques `version-general` directamente: es una copia del 21 de diciembre de 2026 y borraría del sitio los eventos y cambios agregados después en `main`.

> El sitio ya está publicado: el día a día es **rama `feat/*` desde `main` → revisar en local → fusionar a `main` → desplegar**.

## Primera vez: inicializar y subir

Si el repositorio aún no está inicializado:

```bash
git init
git add .
git commit -m "chore: estructura inicial y documentación del proyecto"

# Subir la rama principal
git branch -M main
git remote add origin <URL-del-repo-en-GitHub>
git push -u origin main
```

> Verifica que `.gitignore` esté funcionando: `node_modules`, `dist`, `.wrangler` y archivos `.env` **no** deben aparecer en `git status`.

## Crear una rama para cada cambio

Incluso un cambio pequeño, como agregar eventos, va en su propia rama. Así se puede revisar en local sin tocar lo publicado:

```bash
git switch main
git switch -c feat/eventos-noviembre    # parte de main
npm run dev                             # revisar en http://localhost:8080
# ...trabajas y haces commits...
```

Nombres sugeridos: `feat/eventos-noviembre`, `feat/galeria-fotos`, `fix/horario-juvenil`.

**Un commit por pieza visual.** Si un cambio tiene partes que se podrían querer deshacer por separado (ej. agregar eventos y, aparte, ponerles banner), cada una va en su propio commit. Así, con `git revert <commit>`, se quita solo la parte que no gustó.

## Commits claros

- Un commit = **un cambio con sentido propio**. No mezcles "agregué fotos" con "cambié el color del navbar".
- Mensaje en presente, breve y descriptivo. Convención sugerida (Conventional Commits):

| Prefijo | Para qué |
|---------|----------|
| `feat:` | Funcionalidad o contenido nuevo |
| `fix:` | Corrección |
| `docs:` | Solo documentación |
| `style:` | Formato/estilos sin cambio de lógica |
| `chore:` | Mantenimiento (configuración, limpieza) |

Ejemplos:

```
feat: agregar eventos de 2026
fix: corregir número de WhatsApp
docs: ampliar guía de contenido
content: actualizar liderazgo de la Sociedad Juvenil
```

## Validar SIEMPRE antes de subir

Antes de cada `git push`, corre:

```bash
npm run lint
npm run build
```

- `lint` detecta errores de código y formato.
- `build` confirma que el sitio compila para producción. Si el build falla, **no subas**: arregla primero.

Solo después de que ambos pasen, sube los cambios. (Lista completa en [CHECKLIST.md](CHECKLIST.md).)

> [!NOTE]
> **En Windows, `npm run lint` muestra cientos de errores `prettier/prettier` "Delete ␍"** en todos los archivos, incluso en los que no tocaste. No son errores reales: Git guarda los archivos con saltos de línea de Windows (CRLF) y Prettier espera LF. **No corras `npm run format` para "arreglarlo"**, porque genera un diff gigante sin sentido. Para validar de verdad:
>
> ```bash
> npm run build                                        # compila: si falla, hay un error real
> npx prettier --check --end-of-line auto <archivos>   # formato de lo que tocaste
> ```

## Cómo revisar cambios antes de aceptar

Antes de commitear, revisa qué vas a incluir:

```bash
git status        # qué archivos cambiaron
git diff          # qué cambió exactamente (sin --staged)
git diff --staged # qué cambió en lo que ya agregaste con git add
```

- Confirma que **no** se cuela nada que no deba versionarse (archivos de entorno, builds, secretos).
- Revisa que los cambios de contenido respeten la **privacidad de las personas** (ver [CONTENT-GUIDE.md](CONTENT-GUIDE.md)).
- Si usas Pull Requests, revisa el diff completo en GitHub antes de fusionar.

## Publicar: de la rama a `main` y al sitio

Cuando el cambio se revisó en local y está aprobado:

```bash
git switch main
git merge --no-ff feat/eventos-noviembre   # deja el "Merge branch ..." en el historial
npm run build                              # validar otra vez ya en main
git push origin main                       # respaldo en GitHub
npx wrangler deploy                        # publicar (ver DEPLOYMENT.md)
```

Después, abre https://iglesiadivinoredentorkimbila.com/ y revisa el cambio. Si algo salió mal, se vuelve atrás con `npx wrangler rollback` (ver [DEPLOYMENT.md](DEPLOYMENT.md)).

> Si se trabaja con varias personas, se puede usar un Pull Request en GitHub (`feat/*` → `main`) en lugar del `merge` local, para que otro revise el diff antes de fusionar.

## Resumen visual

```
feat/* ──(revisar en local, aprobar)──▶ main ──(wrangler deploy)──▶ iglesiadivinoredentorkimbila.com
  │                                      │
un cambio, commits separados       versión oficial
(npm run dev para verlo)           (build + push antes de desplegar)
```
