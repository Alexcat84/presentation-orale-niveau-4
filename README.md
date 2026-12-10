# Deux pays, une tradition : les tapis de la Semaine sainte

Présentation orale (francisation, niveau 4) d'Eugenia (Honduras) et Alexis (Salvador).
Sitio estático sin build, basado en el motor de "Je me présente" (ver `REFERENCIA.md`).

- Contenido y guiones: `data.js` (fuente: `Deux_pays_une_tradition.pptx`).
- Fotos y vídeos: `MEDIOS.md`. Los crudos van en `media-crudos/<hueco>/` y luego se ejecuta `tools/procesar-medios.cmd`.

## Presentar

| Tecla | Acción |
|---|---|
| → Espacio | siguiente |
| ← | anterior |
| ↑ ↓ | capítulo anterior / siguiente |
| 1 a 8 | ir a un capítulo |
| O | vista de conjunto |
| N | notas: guion y quién habla |
| P | modo presentador en una segunda ventana (mismo navegador) |
| F | pantalla completa |
| K | vídeo: reproducir o pausar |

Sin internet: abrid la página una vez con conexión y esperad unos segundos. Después funciona sin red (service worker).

## Probar en local

```
python -m http.server 8787
```
y abrir http://localhost:8787/ (el service worker no funciona abriendo el archivo con doble clic).
