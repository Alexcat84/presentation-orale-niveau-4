# MEDIOS: huecos, archivos y créditos

## Cómo añadir vuestras fotos y vídeos

1. Copiad el archivo crudo (tal como sale del celular: .jpg, .heic, .mov, .mp4…) en la carpeta de su hueco, dentro de `media-crudos/`. Ejemplo: `media-crudos/torrejas/IMG_2034.jpg`. El nombre no importa.
2. Doble clic en `tools/procesar-medios.cmd` (o `python tools/procesar-medios.py`).
3. El script genera el archivo final en `media/` con el nombre correcto y actualiza `media/disponibles.js`. El placeholder desaparece solo, sin tocar `data.js`.

`media-crudos/` no se sube ni a GitHub ni a Netlify (está en `.gitignore`). Cada subcarpeta tiene un `LEEME.txt` que dice qué va dentro.

Pipeline (igual que el del parcours):
- **Fotos:** se corrige la rotación del celular, ancho máximo 1920 px, formato WebP (calidad 82).
- **Vídeos:** MP4 H.264, lado corto 720 px, 30 fps, sin audio (salvo `--con-audio`), `ffmpeg -preset veryfast`, objetivo de 1 a 5 MB. Si pasa de 5 MB se vuelve a comprimir. Póster JPG tomado al 85 % del vídeo, cuando la alfombra ya está casi terminada.
- Si grabáis en vídeo normal en vez de timelapse: `python tools/procesar-medios.py --acelerar 8` (8 veces más rápido).

## Huecos pendientes

Ninguno. La diapositiva «Les grands jours» muestra solo la ilustración de los tres días y el vídeo (sin fotos, a petición de Alexis). Si más adelante queréis añadir una foto: cread una carpeta en `media-crudos/`, añadid su hueco en `tools/medios.json` y su página en `data.js`.

## Imágenes que nos pasasteis (carpeta `Images`)

Son 10 PNG de 1448×1086 sin datos de cámara. Varias tienen detalles típicos de imágenes generadas por IA, por ejemplo un letrero con letras deformadas en IMG_7342 o iglesias genéricas. Por eso se usan como **ilustraciones generales**, en los nodos sin bandera, y nunca para decir «esto es la iglesia de tal ciudad». Para los lugares concretos se mantienen las fotos reales de Wikimedia. Crédito puesto: «Images d'illustration : fournies par Eugenia et Alexis».

| Original | Archivo en `media/` | Nodo y texto |
|---|---|---|
| IMG_7340 | `fabrication-sciure.webp` | 4. «On prépare la sciure colorée et les pochoirs» |
| IMG_7342 | `fabrication-remplir.webp` | 4. «On remplit les motifs avec la sciure» |
| IMG_7339 | `tapis-termine.webp` | 4. «Le tapis est terminé avant la procession» |
| IMG_7343 | `familles-tapis.webp` | 8. «Toute la famille travaille ensemble, même les enfants» |
| IMG_7341 | `procession-violette.webp` | 6. «Les cucuruchos en violet» |
| IMG_7344 | (ya no se usa, borrada) | Antes en 8. «La foi des croyants» |
| IMG_7348 | `poisson-forrado.webp` | 7. «Le poisson « forrado », en soupe» |
| IMG_7346 | `soupe-poisson.webp` | 7. «La soupe de poisson» |
| IMG_7345 | `torrejas.webp` | 7. «Les torrejas, avec du sirop et de la cannelle» |
| IMG_7347 | (no se usa) | Segunda foto de torrejas, casi igual a la 7345 |

## Medios ya listos (externos, licencia libre, o creados para la presentación)

Fotos de Wikimedia Commons, solo con licencia que lo permite (CC0, CC BY o CC BY-SA). Los créditos están en la página «Photos et cartes» del nodo de fuentes.

| Nodo | Archivo | Qué es | Autor y licencia | Fuente |
|---|---|---|---|---|
| Todas las portadas | `portada-<id>.svg` (9) | Alfombra dibujada con el motivo de cada capítulo; no repite ninguna foto | Creadas para esta presentación (las siluetas de los países, de Natural Earth) | `tools/generar-portadas.py` |
| 1. Nos deux pays | `zoom-a.svg`, `zoom-m.svg`, `zoom-b.svg`, `zoom-hn.svg`, `zoom-sv.svg` | Mapa animado: América, luego Centroamérica, luego Honduras y El Salvador con sus banderas | Creado para esta presentación (Natural Earth, dominio público) | `tools/generar-mapa-zoom.py` |
| 1. Nos deux pays | `carte-pays.svg` | Imagen fija del mapa (polaroid de la portada) | Creado para esta presentación (Natural Earth) | `tools/generar-mapas.py` |
| 2. L'origine | `comayagua-cathedrale.webp` | Catedral de Comayagua (bandera HN), sin decoración navideña | Montebrujo1, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:CATEDRAL_DE_COMAYAGUA_circa_2008.JPG |
| 2. L'origine | `sonsonate-cathedrale.webp` | Catedral de Sonsonate (bandera SV) | Xnia, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:CATEDRAL_DE_SONSONATE.JPG |
| 3. Quand et où ? | `carte-villes.svg` | Mapa con Comayagua y Sonsonate | Creado para esta presentación (Natural Earth) | `tools/generar-mapas.py` |
| 3. Quand et où ? | `comayagua-rue.webp` | Calle de Comayagua con alfombras (HN) | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Saw_dust_Carpet_Comayagua_Honduras_(2).jpg |
| 3. Quand et où ? | `sonsonate-nazareno.webp` | Jesús Nazareno en Sonsonate (SV) | Tatiana Flores de Constante, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:20230403_Jes%C3%BAs_Nazareno_Sonsonate.jpg |
| 5. Les grands jours | `semaine-sainte-jours.svg` | Ilustración: Viernes Santo, Sábado de Gloria y Domingo de Ramos | Creada para esta presentación | `tools/generar-ilustraciones.py` |
| 6. Les participants | `comayagua-pochoirs.webp` | Jóvenes rellenan una alfombra con moldes en Comayagua (HN) | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Saw_dust_carpet_Comayagua_Honduras_(1).jpg |
| 6. Les participants | `comayagua-procession.webp` | Cucuruchos en rojo y blanco, Comayagua (HN) | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Holy_Week_procession_Comayagua_Honduras_(1).jpg |
| 5. Les grands jours | `izalco-procession.webp` | Procesión en Izalco: solo como póster del vídeo | Aherrera1996, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_de_Semana_Santa_en_Izalco.jpg |
| 7. Les repas | `semaine-sainte-table.svg` | Ilustración: pescado forrado sí, carne no, alcohol no | Creada para esta presentación | `tools/generar-ilustraciones.py` |
| 8. Valeurs | `san-salvador-tapis.webp` | Alfombra larga, barrio San Jacinto (SV) | PatriciaTT, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Alfombra_de_Semana_Santa_en_el_barrio_de_San_Jacinto.JPG |

Retiradas: `comayagua-remplir.webp` y `santa-tecla-tapis.webp` (sustituidas por vuestras imágenes), `procession-foi.webp` y `comayagua-procession-2.webp` (revisión de repeticiones). También se quitó el hueco del timelapse de la mini alfombra. `comayagua-pochoirs.webp` volvió en «Les participants», para que ninguna foto se repita entre nodos.

Notas:
- Las fotos de Comayagua de LeRoc son de 2004 y pequeñas (unos 380×560 px). Se ven algo suaves a pantalla completa. Si conseguís fotos propias de Comayagua, sustituidlas: poned el archivo en `media-crudos/comayagua-…/` y procesad.
- Las imágenes del chat de ChatGPT que compartisteis son de La Prensa, El Heraldo, Infobae, Getty Images, Pinterest, TripAdvisor, 123rf y blogs. Ninguna tiene licencia libre: no se descargó ninguna.
- Banderas `flags/hn.svg` y `flags/sv.svg`: dibujo propio y simplificado (sin escudo detallado).
- Banderas por foto: las fotos de un país concreto llevan arriba a la izquierda su bandera y el nombre del país. Los nodos generales (fabricación, los grandes días, participantes, repas, valores) no llevan bandera en la portada.

## Vídeo de YouTube (incrustado, nunca descargado)

Solo hay un vídeo en la presentación: la procesión del Santo Entierro en Izalco (canal SINOPSIS FILMS), https://www.youtube.com/watch?v=FknAaZPFKSU

- **Dónde:** nodo 5 «Les grands jours», página 2, después de la ilustración de los tres días (Viernes Santo, Sábado de Gloria y Domingo de Ramos). Es el cierre de la diapositiva. Lleva la bandera del Salvador.
- **Tramo:** de 2:00 a 3:10 (70 segundos). Es el tramo en que la procesión sale de la iglesia, se ven las calles con alfombras desde el aire, la urna de cerca y la gente sobre las alfombras de aserrín. Antes del 2:00 todo pasa dentro de la iglesia; después del 3:10 vienen la banda y las velas, ya sin alfombras.
- **Cómo funciona:**
  - el reproductor se carga solo en esa página y arranca solo;
  - `K` o `Entrée` lo pausan y lo reanudan;
  - al salir de la página se apaga.
- **Lo que necesita:** Internet. Sin red se ve el aviso «Vidéo YouTube : il faut Internet.».
- **Pendiente de comprobar:** en el navegador automatizado de las pruebas este vídeo concreto sale como «no disponible», mientras que otros vídeos sí se reproducen. Hay que probarlo en un navegador normal. Si no arranca en 10 segundos, aparece un aviso con el enlace en las notas.
- **Para cambiar de tramo:** se cambian `start` y `end` (en segundos) en `data.js`.

Otros enlaces, solo en las notas (N) y en el modo presentador (P):
- Nodo 4: https://www.youtube.com/watch?v=N3bkXOAS4YE (Un MINuto con Honduras) · https://www.youtube.com/watch?v=WYgR9-o9tC8 (Documental Alfombras de Comayagua)
- Nodo 5: https://www.youtube.com/watch?v=Xa-sT6O0StM (Miércoles Santo en Sonsonate 2024)
