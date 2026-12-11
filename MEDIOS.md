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

## Huecos pendientes (vuestros)

| Nodo | Qué va | Origen | Carpeta cruda | Archivo final en `media/` | Crédito | Quién aporta (propuesta) |
|---|---|---|---|---|---|---|
| 4. Comment fabrique-t-on les tapis ? | Vídeo timelapse de nuestra mini alfombra de aserrín o sal teñida con molde, grabado con el celular (30 a 60 s finales; mejor en horizontal, con el celular fijo arriba) | propio | `media-crudos/tapis-timelapse/` | `tapis-timelapse.mp4` + `tapis-timelapse-poster.jpg` | Vidéo : Eugenia & Alexis | Eugenia (es su nodo; si lo grabáis juntos, quien tenga el vídeo) |
| 6. Les repas traditionnels | Foto de las torrejas que llevamos a clase | propio | `media-crudos/torrejas/` | `torrejas.webp` | Photo : Eugenia & Alexis | Eugenia (es su nodo) |
| 5. Les activités (opcional) | Foto del Domingo de Ramos en Honduras o El Salvador: gente con ramos de palma | propio | `media-crudos/rameaux/` | `rameaux.webp` | Photo : Eugenia & Alexis | Alexis (la consigue) |
| 6. Les repas traditionnels (opcional) | Foto de pescado forrado (pescado seco envuelto en huevo y frito) | propio | `media-crudos/poisson-forrado/` | `poisson-forrado.webp` | Photo : Eugenia & Alexis | Alexis (la consigue) |

Los dos huecos **opcionales** no muestran placeholder: la página solo aparece cuando la foto existe (`optional: true` en `data.js`). Fotos propias o de la familia, no de periódicos ni de redes sociales.

Respaldo por si no hay foto propia de las torrejas: "Torrejas salvadoreñas.jpg" (Bubulina26, CC BY-SA 4.0, Wikimedia Commons), https://commons.wikimedia.org/wiki/File:Torrejas_salvadore%C3%B1as.jpg. No está puesta: decidid vosotros.

## Medios ya listos (externos, licencia libre)

Fotos descargadas de Wikimedia Commons, solo con licencia que lo permite (CC0, CC BY o CC BY-SA). Los créditos están en la página "Photos et cartes" del nodo 8.

| Nodo | Archivo | Qué es | Autor y licencia | Fuente |
|---|---|---|---|---|
| 5. Activités | `semaine-sainte-jours.svg` | Ilustración: Domingo de Ramos y Viernes Santo | Creada para esta presentación | `tools/generar-ilustraciones.py` |
| 6. Repas | `semaine-sainte-table.svg` | Ilustración: pescado forrado sí, carne no, alcohol no | Creada para esta presentación | `tools/generar-ilustraciones.py` |
| 1. Nos deux pays | `carte-pays.svg` | Mapa: Honduras y El Salvador en Centroamérica | Creado para esta presentación (datos Natural Earth, dominio público) | `tools/generar-mapas.py` |
| 2. L'origine | `comayagua-cathedrale.webp` | Catedral de Comayagua | Einkimadu, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:La_Catedral_de_Comaygua_en_2018.jpg |
| 3. Quand et où ? | `carte-villes.svg` | Mapa con Comayagua y Sonsonate | Creado para esta presentación (Natural Earth) | `tools/generar-mapas.py` |
| 3. Quand et où ? | `comayagua-rue.webp` | Calle de Comayagua con alfombras | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Saw_dust_Carpet_Comayagua_Honduras_(2).jpg |
| 3. Quand et où ? | `sonsonate-nazareno.webp` | Jesús Nazareno, Semana Santa en Sonsonate | Tatiana Flores de Constante, CC BY 4.0 | https://commons.wikimedia.org/wiki/File:20230403_Jes%C3%BAs_Nazareno_Sonsonate.jpg |
| 4. Fabrication | `comayagua-pochoirs.webp` | Personas trabajando con moldes | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Saw_dust_carpet_Comayagua_Honduras_(1).jpg |
| 4. Fabrication | `comayagua-remplir.webp` | Un hombre rellena los motivos | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Saw_dust_carpet_Comayagua_Honduras_(3).jpg |
| 5. Activités | `santa-tecla-tapis.webp` | Alfombra en una calle de Santa Tecla | Ll1324, CC0 | https://commons.wikimedia.org/wiki/File:Afombras_en_las_calles_de_El_Salvador_Viernes_Santo_.jpg |
| 5. Activités | `comayagua-procession.webp` | Procesión en Comayagua | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Holy_Week_procession_Comayagua_Honduras_(1).jpg |
| 5. Activités | `izalco-procession.webp` | Procesión en Izalco (Sonsonate) | Aherrera1996, CC BY-SA 4.0 | https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_de_Semana_Santa_en_Izalco.jpg |
| 7. Valeurs | `san-salvador-tapis.webp` | Alfombra larga, barrio San Jacinto | PatriciaTT, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Alfombra_de_Semana_Santa_en_el_barrio_de_San_Jacinto.JPG |
| 7. Valeurs | `comayagua-procession-2.webp` | Procesión en Comayagua | LeRoc, CC BY-SA 3.0 | https://commons.wikimedia.org/wiki/File:Holy_Week_procession_Comayagua_Honduras_(2).jpg |

Notas:
- Las fotos de Comayagua de LeRoc son de 2004 y pequeñas (unos 380×560 px). Se ven algo suaves a pantalla completa. Si conseguís fotos propias de Comayagua, sustituidlas: poned el archivo en `media-crudos/comayagua-…/` y procesad.
- Descartadas a propósito: "Alfombras del viernes santo el salvador.jpg" (parece una foto de prensa subida a Commons) y "Alfombras de Semana Santa en el Barrio de San Jacinto.JPG" (borrosa, tomada a través de un vidrio).
- Las imágenes del chat de ChatGPT que compartisteis son de La Prensa, El Heraldo, Infobae, Getty Images, Pinterest, TripAdvisor, 123rf y blogs. Ninguna tiene licencia libre: no se descargó ninguna. La de Flickr (camaro27) es "All Rights Reserved".
- Banderas `flags/hn.svg` y `flags/sv.svg`: dibujo propio y simplificado (sin escudo detallado).
- Los mapas salen de `tools/generar-mapas.py` con Natural Earth 1:10m (dominio público). Las instrucciones están al principio del script.

## Vídeos de YouTube (enlazados o incrustados, nunca descargados)

Aparecen en las notas (N) y en el modo presentador (P) del nodo correspondiente:
- Nodo 4: https://www.youtube.com/watch?v=N3bkXOAS4YE (Un MINuto con Honduras: alfombras de Comayagua) · https://www.youtube.com/watch?v=WYgR9-o9tC8 (Documental Alfombras de Comayagua)
- Nodo 5: https://www.youtube.com/watch?v=Xa-sT6O0StM (Miércoles Santo en Sonsonate 2024) · https://www.youtube.com/watch?v=FknAaZPFKSU (Procesión del Santo Entierro, Izalco)

En Wikimedia Commons no hay ningún vídeo con licencia libre de las alfombras de Honduras o El Salvador.

**Vídeo incrustado (pedido por Alexis):**
- **Dónde:** nodo 5, página 5, la procesión del Santo Entierro en Izalco (canal SINOPSIS FILMS), del minuto 2:00 al 4:00.
- **Cómo funciona:**
  - el reproductor de YouTube se carga solo en esa página y arranca solo;
  - `K` o `Entrée` lo pausan y lo reanudan;
  - al salir de la página se apaga.
- **Lo que necesita:** Internet. Sin red se ve el aviso «Vidéo YouTube : il faut Internet.».
- **Pendiente de comprobar:** en el navegador automatizado de las pruebas este vídeo concreto sale como «no disponible», mientras que otros vídeos sí se reproducen. Hay que probarlo en un navegador normal. Si no arranca en 10 segundos, aparece un aviso con el enlace en las notas.
- **Para cambiar de vídeo o de tramo:** se cambian `id`, `start` y `end` (en segundos) en `data.js`.
