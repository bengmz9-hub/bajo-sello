# DESIGN.md — Web Oficial del Canal «Bajo Sello»

## 1. Identidad del canal
- **Marca:** `BAJO SELLO` — *Historia reciente, paso a paso. Actas, datos y hemeroteca sin ruido.*
- **Dirección visual:** **Papel Archivo** (estética de dossier oficial, mesa de luz forense y periodismo de investigación moderno en clave clara, inspirada en *ProPublica*, *The Pudding*, *Person of Interest* en tinta técnica y *Mindhunter*).
- **Disciplina espacial:** Cero líneas horizontales divisorias entre pantallas, cero tarjetas en los pasos de método, marcos documentales finos (`1px solid #C9C4B8`, esquinas secas `2px`) en pruebas y vídeo.

## 2. Sistema de color (tokens en `src/styles/app.css`)
- **Fondo principal (Papel Archivo):** `#EFECE6` + textura de grano de papel estática (~2,5 %, rasterizada una sola vez).
- **Superficies / fichas documentales:** `#E5E1D8`
- **Tinta principal y líneas HUD:** `#1C1D1F`
- **Metadatos y texto secundario:** `#5E5B54` (contraste garantizado en móvil)
- **Cuadrícula milimetrada y bordes finos:** `#C9C4B8`
- **Acento (contradicción / escáner / sello):** `#A62626`

## 3. Arquitectura de la web (100 % orientada al canal)
1. **Navbar (`Navbar.tsx`):** Barra fija limpia estilo Apple Keynote con `Suscribirse` siempre accesible desde el segundo 0 y botones píldora reactivos (`SlidingButton.tsx`).
2. **Hero Scrollytelling «Desclasificación y Cruce de Datos» (`HeroDeclassify.tsx`):** Único escenario `sticky` nativo CSS (`lg:h-[360vh]`, `ScrollTrigger` `scrub: true` 1:1 sobre el reloj único `Lenis + GSAP`):
   - `0%–20%`: Portada `BAJO SELLO` gigante con doble exposición documental interior + botones reactivos clicables.
   - `20%–45%`: Ráfaga seca de 4 recortes oficiales del episodio destacado.
   - `45%–80%`: Cita oficial en *bounding box* de `1px`, línea SVG roja `#A62626` y bloque censurado cuyos tachones negros se retraen (`scaleX: 1 → 0`) al pasar el escáner.
   - `80%–100%`: Paso limpio al vídeo destacado.
3. **Estreno Destacado + Archivo Escalable (`VideoShowcase.tsx` + `ChannelVideoFacade.tsx`):** Reproductor *click-to-load* (`youtube-nocookie.com`) con `preconnect` al hover y detección de miniaturas faltantes (`naturalWidth <= 120`).
4. **Cómo trabajamos (`MethodSection.tsx`):** 8 pasos editoriales en texto puro sobre `#EFECE6` sin tarjetas.
5. **Líneas editoriales y Contacto (`ChannelFooter.tsx`):** Cierre de suscripción y correo editorial copiable.

## 4. Cómo añadir un nuevo vídeo en 30 segundos
1. Abre `src/data/videos.ts`.
2. Añade un nuevo objeto al inicio de `VIDEOS` con `destacado: true` (y quita `destacado` del episodio anterior).
3. Rellena `desclasificacion` con citas y referencias reales del nuevo episodio para que el Hero se actualice automáticamente.
4. A partir de 2 vídeos, la cuadrícula del **Archivo del Canal** aparece sola sin tocar ningún componente.
5. Actualiza `youtubeChannelUrl`, `youtubeSubscribeUrl` y `correoEditorial` en `src/data/canal.ts` antes de publicar.
