# REFERENCIA: motor de "Je me présente" (parcours)

Sitio de referencia: https://luxury-hamster-b4c19a.netlify.app/
No se modificó nada del proyecto ni del sitio del parcours.

## 1. Dónde está la fuente

- **Disco local:** no se encontró. Se buscó cualquier `data.js` con "Je me présente" o "trepi", y cualquier `data.js`, `presenter.html` o carpeta `.netlify`, en Documents, OneDrive/Documents, Desktop, OneDrive/Desktop y Downloads (hasta 6 niveles).
- **GitHub:** entre los repos públicos de Alexcat84 no hay ninguno del parcours (circuit-engine, Blue-bin, final-lessons-learned-presentation, crypto-currency-impacts, smart-agriculture-technology, McKinsey-7S-Presentation, Risk-101-Presentation). Los repos privados no se pudieron listar porque `gh` no tenía sesión iniciada.
- **Copia usada:** se descargaron del sitio publicado `index.html`, `styles.css`, `data.js`, `app.js` y `presenter.html` (son públicos). Los medios no se copiaron.
  Netlify inyecta en el HTML servido un comentario y un `<script>` de "hud" (`/.netlify/scripts/hud`, site-id `e68453a1-daef-4713-a0bd-2c04bd9a1143`). No forman parte de la fuente y se quitaron.

## 2. Estructura del motor

Sitio estático sin build:

| Archivo | Papel |
|---|---|
| `index.html` | Esqueleto: `#aurora` (fondo), `#viewport > #world` (canvas con transformaciones), `#links` (SVG de conexiones), HUD (`#brand`, `#dock`, `#progress`, `#tools`), panel de notas `#notes`, ayuda `#help`. Carga `data.js` y luego `app.js`. |
| `styles.css` | Estilo: aurora teñida por `--accent`, Fraunces (títulos) + Outfit (interfaz), nodo = libro de 1600×1000 con páginas que giran (`flipOut`/`flipIn`), portada con polaroids, página de texto, HUD. |
| `data.js` | Todo el contenido en `window.PRESENTATION`: `title`, `author`, `subtitle`, `nodes[]` (id, emoji, kicker, title, subtitle, color, chips, script, pages[]), `closing.big`. |
| `app.js` | Motor (ver abajo). |
| `presenter.html` | Ventana de presentador: recibe el estado por `BroadcastChannel` y envía comandos (siguiente, anterior, vídeo, vista). Reloj y barra de progreso. |
| `media/` | Fotos JPG, vídeos MP4 y pósters `*-poster.jpg`. |

`app.js`, por bloques:
1. **Layout:** nodos en elipse alrededor de la tarjeta de título (`RX = 3500`, `RY = 2450`, ángulo inicial −145°, paso 360/N).
2. **Tarjeta de título:** cara `intro` y cara `outro` (se muestra en el paso final).
3. **Nodos:** portada (kicker, emoji, título, subtítulo, chips y 3 polaroids sacadas de las fotos o pósters) y páginas `image`, `video` y `text`.
4. **Conexiones:** radios punteados desde el centro y un "trail" curvo con degradado entre nodos.
5. **Pasos:** `overview`, todas las páginas de cada nodo y `end`.
6. **Cámara:** `fitBox`, `nodeView` y `overviewView`; `fly()` con easing y un "dip" (alejarse y acercarse) según la distancia.
7. **Carga diferida:** `hydrate(i)` pone `src` a las imágenes y vídeos del nodo i (y del siguiente) solo al entrar. Los vídeos usan `preload="none"` y póster.
8. **Libro:** `showPage()` con animación de página y puntos de progreso. El vídeo se reproduce al entrar en su página.
9. **Dock, progreso, notas y teclado:** → Espacio PgDn, ← PgUp, ↑ ↓, O/Échap, N, F, K/Entrée, ?, P, Inicio/Fin, 1 a 9.
10. **Ratón y táctil:** arrastrar, rueda para zoom, clic en un nodo, deslizar para pasar página.
11. **Presentador:** `BroadcastChannel`, `presenter.html` en una ventana nueva.

## 3. Textos y valores fijos en `app.js` (original)

| Qué | Dónde (original) | Valor fijo | En el proyecto nuevo |
|---|---|---|---|
| Eyebrow de la portada | tarjeta de título | `Thème de la semaine` | `data.js: eyebrow` |
| Ruta de la portada | tarjeta de título | `🇸🇻 Salvador → Canada 🇨🇦` + barra azul-blanco-rojo | `data.js: route` = `["🇭🇳 Honduras", "+", "Salvador 🇸🇻"]` (el "+" va en un círculo) |
| Canal del presentador | `new BroadcastChannel(...)` en `app.js` y en `presenter.html` | `presentation-alexis` | `data.js: channel` = `presentation-tapis-semaine-sainte` (presenter.html también lee `data.js`) |
| Ayuda de teclado | `index.html` | `1`–`6` (app.js la corregía con N) | `1 à 8`, y app.js la rellena con el número real de nodos |
| Radio de la elipse | `RX = 3500, RY = 2450` fijos | pensado para 6 nodos | se calcula la escala mínima en la que ningún nodo (con su etiqueta) choca con otro ni con la tarjeta central, +5 % de margen |
| Guion de la vista general | `updateChrome()` | "Bonjour ! Aujourd'hui je vais me présenter en N chapitres…" | `data.js: intro.script` + `intro.speaker` |
| Guion final | `updateChrome()` | "Merci beaucoup de votre attention !" | `data.js: closing.script` + `closing.speaker` |
| Texto de página en notas | `updateChrome()` y `broadcast()` | `Page X / N — légende`, `— fin —` (guion largo) | `Page X / N : légende`, `Fin` |
| Título de la pestaña | `index.html` | `Je me présente — Alexis` | `Deux pays, une tradition : les tapis de la Semaine sainte` |
| Fuentes | `index.html` | Google Fonts en línea | copias locales en `fonts/` (OFL), para funcionar sin internet |
| Botones del dock | `buildDock()` | Accueil, nodos, Merci | se construyen desde la lista de pasos (incluye el nodo de fuentes después de Merci) |

## 4. Cambios al motor en el proyecto nuevo

- `speaker` opcional por nodo (y en `intro` y `closing`): "Eugenia", "Alexis" o "Ensemble". Se ve en las notas (N) y en el modo presentador (P). El presentador también avisa del relevo ("Ensuite, relais : Alexis") cuando el siguiente paso lo dice otra persona.
- `points`: viñetas de la portada del capítulo (los textos de cada diapositiva). `mark`: texto grande junto al emoji ("H + S", "1963").
- `appendix: true`: el nodo va después del "Merci" (diapositiva 10, fuentes). ↑ ↓ y el dock siguen el orden real.
- Página `list`: lista con enlaces que se pueden pulsar (fuentes y créditos).
- Placeholders: si un archivo no está en `media/disponibles.js`, la página muestra un placeholder con el color del capítulo, un patrón de alfombra, un icono, el texto de la foto que falta y el nombre de archivo esperado. Así no hay peticiones 404 ni errores en la consola.
- Banderas: Windows no dibuja los emojis de bandera. El motor cambia 🇭🇳 y 🇸🇻 por `media/flags/hn.svg` y `sv.svg`.
- `links` por nodo: enlaces de YouTube que se ven solo en las notas y en el presentador. Nunca se descargan.
- Paso final: la cámara se acerca a la tarjeta central para que se lea el cierre (antes volvía a la vista general).
- Sin internet: `sw.js` (service worker) guarda en caché páginas, fuentes y todos los medios. Además, después de cargar, el motor precarga los capítulos uno por uno.
- Los vídeos se reproducen sin sonido (`muted`), porque se procesan sin audio.
- Colores por capítulo inspirados en el aserrín teñido: azul (las dos banderas), morado, ocre, rojo, verde, naranja y fucsia.

### 4b. Tema «Semaine sainte» y pantalla completa (diciembre 2026)

- **Sin HUD visible:** el nombre, la barra de progreso y los botones están ocultos. Aparecen al acercar el ratón al borde de arriba; con `U` quedan fijos. El dock (la cinta de capítulos de abajo) se eliminó a petición de Alexis; para saltar de capítulo se usan las teclas `1` a `8`, `↑` / `↓` y `O`.
- **Capítulos en 16:9** (`NODE_H` 900) y título 2400x1350: `fitBox` ya no reserva márgenes, así que cada capítulo, la portada y el «Merci» llenan la pantalla. El paso 0 encuadra la portada; `O` sigue mostrando la vista general.
- **La portada y el cierre son una alfombra de aserrín** dibujada en SVG (`carpetSVG`), con un mandala que gira en su propia capa.
- **Las líneas punteadas se sustituyen por una alfombra procesional:** un lazo cerrado que pasa por todos los capítulos.
- **Fondo:**
  - aurora morada, rayos de luz y brasas de incienso en un canvas; las brasas solo se ven en la portada, el cierre y la vista general;
  - los capítulos inactivos se oscurecen con `filter: brightness`, para que la alfombra no se vea a través de ellos.
- **Paleta:** oro, morado nazareno, carmesí, naranja aserrín, verde palma, lila, fucsia e índigo. Los mapas y las ilustraciones usan el mismo fondo morado.

### 4c. Página `type: "youtube"`

Es un reproductor de YouTube incrustado, nunca descargado, con estos campos: `id`, `start`, `end`, `poster`, `caption`.

- El iframe (youtube-nocookie) se crea en `enterPage` y se elimina en `stopVideos`.
- Una capa transparente encima deja los clics y el teclado a la presentación.
- `K` manda `pauseVideo` / `playVideo` por `postMessage` (`enablejsapi=1`).
- Sin red no se carga nada y aparece un aviso.

### 4d. Página `type: "zoom"` y campo `flag`

- **`type: "zoom"`:** mapa animado del nodo 1, con los campos `poster` (imagen fija para la portada), `caption` y `zoom` (`s`, `sm`, `hn`, `sv`). Los valores los imprime `tools/generar-mapa-zoom.py`.
  - Son cinco capas SVG centradas en Centroamérica: A (América), M (México y el Caribe), B (Centroamérica), HN y SV.
  - `zoomSet(t)` calcula todo con un solo número, el zoom de A (de 1 a `s`). M se dibuja a z/`sm` y B a z/`s`; cada capa aparece cuando ya cubre la página.
  - Al final entran Honduras y El Salvador desde lados opuestos, luego saltan las banderas y, con un fundido corto, aparecen Comayagua y Sonsonate (`zoom-villes.svg`, mismo estilo y posiciones que `carte-villes.svg`).
  - La animación arranca en `enterPage` (0,9 s de espera y 5,2 s de zoom) y se reinicia cada vez que se entra en la página. Con «reducir movimiento» se muestra directamente el final.
- **`flag: "hn"` o `"sv"`:** en una página `image` o `youtube`, muestra arriba a la izquierda la bandera y el nombre del país de esa foto.

### 4e. Portadas de capítulo propias (ya no las del parcours)

La portada ya no copia la del parcours, que tenía texto a la izquierda, chips en cápsulas, polaroids y emoji. Tampoco repite ninguna foto del capítulo.
- **Imagen de fondo:** cada portada es una alfombra de aserrín dibujada, `media/portada-<id>.svg`, generada por `tools/generar-portadas.py` con el color del capítulo.
  - Tiene el mismo borde que la portada principal.
  - A la derecha lleva un medallón de pétalos con un motivo propio: los dos países, el cordero de 1963, la calle con tapis, el molde, el IHS, las andas con cucuruchos, los peces y panes, la paloma con el corazón y el libro.
- **Texto en HTML encima, a la izquierda:**
  - las banderas con el nombre del país (capítulos de un país) o el tema en cursiva (capítulos generales);
  - el título;
  - las viñetas (`bullets`, máximo 5) con rombos del color del capítulo; si un nodo no tiene `bullets`, las palabras clave (`chips`) en lista, con rombos dorados.
  - Con viñetas, la columna de texto es más ancha (910 px) y el título más pequeño; con 5 viñetas, todo un poco más compacto (`dense`). El medallón está al 80 % y algo más a la derecha (`MPOS`, `MS` en `tools/generar-portadas.py`).
- **Si falta `portada-<id>.svg`**, se usa la versión anterior: franja de alfombra (`runnerSVG`, `medalSVG`) y la primera foto del capítulo a la derecha.
- Para cambiar un motivo, se edita su función en `tools/generar-portadas.py`; luego se ejecutan ese script y `tools/procesar-medios.py`.

## 5. Cómo se desplegaba el parcours

Comprobado con la CLI de Netlify (`netlify api listSites` y `listSiteDeploys`):
- `luxury-hamster-b4c19a` está en el equipo **alexcat84** (Symphony, plan Free) y **no tiene repo enlazado** (sin `repo_url` ni build command).
- Su único despliegue (2026-11-06, producción) tiene `deploy_source: drop` y `manual_deploy: true`: **se subió arrastrando la carpeta a Netlify Drop**.
- Las otras presentaciones del equipo (final-lessons-learned, crypto-currency-impacts, smart-agriculture-technology, mckinsey-7s-presentation, risk-101-presentation) sí despliegan desde GitHub con build de React. Este motor no necesita build.
- Alexis indica que la fuente también está en su GitHub. No aparece entre los repos públicos de Alexcat84, así que, si está, es privado.

## 6. Cómo se despliega este proyecto

Mismo método que el parcours (subida manual, sin despliegue continuo):
- Código: https://github.com/Alexcat84/presentation-orale-niveau-4 (rama `main`).
- Sitio: `tapis-semaine-sainte` en el equipo alexcat84, https://tapis-semaine-sainte.netlify.app (Project ID `89f196c9-6aa1-48de-998b-0cfb1ea173a3`).
- `python tools/desplegar.py "mensaje"` exporta del último commit solo los archivos de la web (`index.html`, `presenter.html`, `styles.css`, `data.js`, `app.js`, `sw.js`, `fonts/`, `media/`) y ejecuta `netlify deploy --prod`. Nunca sube `media-crudos/`.
- Si en algún momento preferís despliegue continuo desde GitHub, se puede enlazar el repo en Netlify ("Link repository", sin build command, publish directory `.`). Entonces cada push a `main` publica.
