# Historial de cambios

Qué se ha hecho en el sitio, cuándo y por qué, más lo que queda pendiente. Lo más reciente va arriba.
El detalle técnico de cada cambio está en `git log`.

---

## Pendientes y mejoras futuras

| Tema | Estado | Notas |
|------|--------|-------|
| **Versión en inglés** | Pausada desde 2026-09-06 | Para visitantes de Estados Unidos que llegan al pueblo. Diagnóstico hecho, sin código todavía. Plan de 4 fases: 1) preparar los datos (día como número, horas en 24h, locale variable, plurales con `Intl.PluralRules`); 2) extraer ~144 textos de interfaz a un diccionario propio, sin librerías nuevas; 3) ruta `/en` con selector en el Navbar y `hreflang`; 4) traducir primero lo esencial (horarios, ubicación, contacto). Historia y testimonios, después y por alguien bilingüe de la congregación. Falta decidir el alcance y qué nombres se quedan en español (Consistorio, EFC, coros). |
| **Rama `develop`** | En desuso | Quedó atrás de `main`. Si se retoma: `git switch develop && git merge main`. Si no, se puede borrar. |
| **Fotos reales en los banners** | Opcional | Los banners de eventos usan fotos de Unsplash. Si la iglesia tiene fotos propias (con permiso de quienes aparecen), basta con reemplazar el archivo en `public/events/`. |
| **Revisar el fin de la temporada** | 7 de enero de 2027 | Confirmar que el sitio volvió solo al diseño general. |
| **`pesebre.webp` sin uso** | Opcional | `src/assets/navidad/pesebre.webp` quedó de la primera versión del tema. No se publica porque nada lo importa; se puede borrar. |

---

## 2026-12-21 — Tema navideño e Historia en su propia página

- **Tema de temporada:** azul noche, crema y dorado (prototipo "Belén", elegido entre tres; sustituye a la primera versión en rojo vino). Solo redefine los colores en `styles.css` (`[data-theme="navidad"]`); el diseño general no cambia.
- **Fechas automáticas:** se activa entre `from` y `to` de `CHRISTMAS` en `church.ts` (hasta el 6 de enero de 2027, hora de Yucatán) y después vuelve solo al diseño general. Los textos de la portada también están ahí.
- **Portada navideña** (`ChristmasHero`): une los dos prototipos «Belén». Titular «Nos ha nacido un Salvador», tarjeta de invitación con el próximo culto (cambia sola al pasar la fecha) sobre vidrio difuminado, la estrella que apunta a la tarjeta, los demás cultos en fila y el pueblo iluminado. Los cultos salen de `EVENTS`. Los accesos rápidos quedan debajo. Foto de Unsplash `photo-1530787939902-2cf0531f2148`; `belen-movil.webp` es un recorte con el cielo ampliado.
- **Logo navideño** (rojo y dorado) en el menú y el pie de página durante la temporada.
- **Animación de la portada:** estrellas que parpadean (con posiciones propias en celular); al entrar aparece la estrella de Belén, su luz baja y la tarjeta se ilumina una vez. Solo CSS; se desactiva con movimiento reducido.
- **Historia en su propia página** (`/historia`), fuera de la página principal. Los enlaces internos usan `SiteLink`, que funciona desde ambas páginas.
- **Menú:** entre 1024 y 1100 px el botón de WhatsApp se salía de la pantalla; se redujeron los espacios en ese rango.
- **Corrección:** el estado de los eventos usa la fecha de Yucatán. Antes, desde las 6 PM el servidor daba por finalizados los eventos de esa noche.
- **Ramas:** `version-general` guarda el sitio como estaba antes de este cambio y `version-navidad` el tema navideño (ver [WORKFLOW.md](WORKFLOW.md)).
- **Contenido:** se comparó el texto con el de producción. Solo cambian la portada, durante la temporada, y el lugar de Historia.
- **Publicado** en el dominio oficial (versión `494a494b`; la anterior, sin tema navideño, es `f265080c`).
- Cómo cambiar textos y fechas, o reutilizarlo otro año: [CONTENT-GUIDE.md](CONTENT-GUIDE.md#temporada-navideña).

## 2026-12-05 — Agenda completa de diciembre

- **Eventos nuevos, todos con banner:** Noche de Alabanza de la Sociedad Femenil (sáb 12, 6 pm), Visita del coro del seminario (dom 13, 6 pm), Actividad de la Sociedad Juvenil en San Francisco Tzon (sáb 19, 9 am), Culto de Nochebuena (jue 24, 7 pm), Santa Comunión (dom 27, 6 pm) y Culto de fin de año (jue 31, 8 pm).
- **Culto de Zona en Hoctún:** la descripción ahora menciona la participación del grupo de alabanza. Iglesia Emanuel y Cantata ya estaban.
- **Banners:** fotos nuevas de Unsplash en `public/events/` (`noche-alabanza`, `coro-seminario`, `juvenil-campo`, `nochebuena`, `fin-de-ano`). La Comunión reutiliza `recepcion.jpg`, como en noviembre. Para el coro se eligió un grupo cantando en escenario oscuro, para que no se viera igual que la Noche de Alabanza del día anterior.
- Se usa la grafía del sitio, **San Francisco Tzon** (la lista decía «Dzon»).
- **Publicado** en el dominio oficial (versión `f265080c`).

## 2026-11-27 — Eventos de noviembre y diciembre

- **Eventos nuevos, todos con banner:** Santa Comunión y recepción de los hermanos (dom 29 nov, 6 pm), Culto de Zona en Hoctún (sáb 5 dic, 6 pm), Culto en la Iglesia Emanuel (sáb 19 dic, 6 pm, toda la iglesia invitada) y Cantata de Navidad del Coro Iglesia Canto de Libertad (vie 25 dic, 7 pm).
- **Banners:** la Comunión reutiliza `recepcion.jpg` (el abrazo). Fotos nuevas de Unsplash: `culto-zona.jpg`, `iglesia-emanuel.jpg` y `cantata.jpg`. Detalle en `docs/IMAGES-GUIDE.md`.
  - Para la Iglesia Emanuel se descartó la foto de un templo antiguo porque parecía iglesia católica; se eligió una escena de alabanza. También se descartó una foto de cáliz y pan para la Comunión.
  - La Cantata no lleva `featured`: el borde extra la desalineaba de la tarjeta vecina.
- **Publicado** en el dominio oficial.

## 2026-10-15 — Eventos de octubre con banner · documentación al día

- **Eventos nuevos:** Bautismo (dom 18 oct, 6 pm), Recepción hnos. Tekantó (dom 25 oct, 6 pm) y Reunión de Consistorio (lun 26 oct, 8 pm).
- **Banner en las tarjetas de evento:** si el evento trae `image`, la foto va arriba con la fecha como sello. Lleva un velo navy suave y saturación reducida para que combine con el sitio. Los eventos sin imagen se ven igual que antes.
  - Primero se probaron ilustraciones SVG propias (gota, personas, mesa redonda). Se descartaron en favor de fotos reales de Unsplash.
  - La primera foto del bautismo (un bebé recibiendo agua) se cambió por una gota de agua sobre agua azul.
- **Publicado** en el dominio oficial https://iglesiadivinoredentorkimbila.com/.
- **Documentación:** dominio oficial, qué hacer cuando vence la sesión de Cloudflare, guía de banners de eventos, flujo real de ramas (`feat/*` → `main`), aviso del lint con CRLF en Windows y este historial.

## 2026-09-06 — "Nuestra semana", Instagram y publicación

- **Franja navy "Nuestra semana"** al inicio de Eventos: los 5 cultos en columnas y el día en curso marcado. Separa lo semanal de los eventos con fecha.
- **Horarios agrupados por día** en Contacto. Los ensayos de coro van solo ahí (decisión: la franja responde "¿cuándo puedo visitar?").
- **Instagram** en Contacto y en el pie de página.
- **Ministerios:** la X dentro de un subgrupo regresa al selector en vez de cerrar todo.
- **El sitio se publicó** en Cloudflare Workers por primera vez.

## 2026-08-29 — Ministerios, eventos y testimonios

- Grupo de Alabanza y Equipo de Audio.
- Ajustes de eventos y testimonios.
- El contador de ministerios muestra 4.

## 2026-08-20 — Escudo e historia

- Escudo oficial de la INPM en el hero.
- Historia de los inicios de la congregación.
- Horario de la noche de oración.

## 2026-07-14 / 15 — Contenido real y móvil

- Contenido real de la iglesia, galería con fotos y navegación de modales con el botón "Atrás".
- Ministerios agrupados (Música y Logística), ajustes de cargos de liderazgo y campos.
- Junta de Diáconos y corrección de personas duplicadas.
- Arreglos de diseño en móvil (sin scroll horizontal en el hero, tarjetas y paneles).
- Culto dominical a las 6:00 PM.

## 2026-05-30 — Inicio

- Estructura inicial del proyecto y documentación (`docs/`).
