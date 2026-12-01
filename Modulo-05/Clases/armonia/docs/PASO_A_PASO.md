# Paso a paso · Landing "Armonía" (Academia de música)
### By Hugo Jovel Web

Flujo de la guía de la Semana 21, con los prompts ya adaptados al tema. Cópialos, pégalos y anota en `PROMPTS.md` qué tuvieron que corregir.

Antes de empezar, el proyecto base ya está creado. Si quieres repetir el Paso 1 de la guía desde cero:

```bash
npx create-next-app@latest armonia --yes
cd armonia
npm install lucide-react
npm run dev
```

Con Next.js 16.4 el scaffold trae `cacheComponents` activado en `next.config.ts` y Tailwind 4 por Turbopack (sin `postcss.config`). Abre `AGENTS.md`: pide leer `node_modules/next/dist/docs/` antes de escribir código.

---

## Paso 2 · Referencias

Busca en Pinterest, Dribbble o godly.website. Términos útiles: `music academy website dark`, `piano landing page gradient`, `music school hero video`.
Toma 2 capturas: una de **estructura** (dónde va cada cosa) y otra de **colores y ambiente**.

## Paso 3 · Mockup (Gemini o ChatGPT, plan gratuito)

**Prompt A · Mezclar las referencias** (adjunta las 2 capturas):

```
La primera imagen es una página web. Rehazla como la landing de una academia
de música llamada "Armonía":
- Reemplaza todo el contenido por contenido de una academia de música.
- Quita la barra de navegación y la imagen del centro.
- Usa los colores y el estilo de la segunda imagen: modo oscuro con un
  degradado violeta y ámbar.
- Abajo, tres íconos con los textos: Aprende, Practica, Preséntate.
- Formato horizontal 16:9.
```

Genera 2 o 3 versiones, elige una y guárdala como `mockup.png`.

**Prompt B · El fondo sin texto** (en la misma conversación):

```
Crea exactamente esta misma imagen, en la mayor resolución posible,
pero SOLO el fondo: sin textos, sin botones, sin íconos, sin logos
y sin círculos. Solo el mismo fondo, limpio.
```

Guárdala como `public/hero.jpg` (reemplaza la de ejemplo).

## Paso 4 · Fuente

Pregunta en Gemini, adjuntando el mockup: *"¿Qué fuente de Google Fonts se parece a la del título de esta imagen?"*
Este proyecto usa **Instrument Serif** (títulos) e **Inter** (texto). Si tu mockup sugiere otra, cámbiala en `app/layout.tsx` (recuerda el guion bajo: `Playfair_Display`, no `Playfair Display`).

## Paso 5 · Prompt de contexto + hero (claude.ai, conversación nueva)

Adjunta `mockup.png` y `hero.jpg`:

```
Eres un desarrollador frontend senior experto en diseño web.
Vamos a construir una landing page paso a paso.

## Proyecto (no lo cambies)
- Next.js 16 con App Router, TypeScript y Tailwind CSS 4.
- Tailwind 4 se configura en app/globals.css con @import "tailwindcss"
  y @theme. NO crees tailwind.config.js ni postcss.config.
- Fuentes con next/font/google en app/layout.tsx.
- Íconos con lucide-react (ya instalado).
- Imágenes y videos en la carpeta public/ (por ejemplo /hero.jpg).
- Si un componente usa useState, useEffect o eventos del navegador,
  va en su propio archivo con "use client" al inicio.
- next.config.ts tiene cacheComponents activado: new Date() solo puede
  usarse dentro de una función con "use cache" (o en un Client Component
  con use(io())).
- Footer en components/site-footer.tsx, en dos líneas: línea 1 el stack
  ("Kodigo Full Stack Jr 36 · Next.js 16 · Tailwind 4 · TypeScript"),
  línea 2 "© {año} Hugo Jovel Web. Todos los derechos reservados." con
  "Hugo Jovel Web" en negrita, enlazado a https://hugojovelweb.tech/
  con target="_blank" y rel="noopener noreferrer". El año se calcula.

## Reglas para tus respuestas
- Entrega archivos COMPLETOS, con la ruta como título (ej: app/page.tsx).
- En los cambios siguientes, entrega solo los archivos que cambian.
- No agregues librerías nuevas.
- Todo el texto de la página en español.
- Diseño responsive, pensado primero para móvil.

## Primera tarea: el hero
Construye el hero de "Armonía", una academia de música.
- La imagen 1 es el diseño: respeta la posición de cada elemento.
- La imagen 2 es el fondo (/hero.jpg): que cubra todo el hero.
- Títulos con Instrument Serif y texto con Inter.
- Los 3 íconos de abajo con lucide-react, en la misma posición del diseño.
- El hero ocupa toda la altura de la pantalla.

Entrega app/layout.tsx, app/globals.css, app/page.tsx y components/site-footer.tsx.
```

## Paso 6 · Video de fondo

En pexels.com/videos busca `abstract gradient`, `purple smoke` o `ink in water`. Descarga HD (1280×720), que pese menos de 10 MB, y guárdalo como `public/videos/hero.mp4`.

```
Agrega el video /videos/hero.mp4 como fondo del hero, encima de la imagen
/hero.jpg (la imagen queda de respaldo mientras carga el video).
El video lleva autoPlay, muted, loop y playsInline.
No pongas ningún overlay de color encima del video.
```

## Paso 7 · Ediciones precisas (ejemplos para este proyecto)

```
1. Reduce el título del hero de text-7xl a text-6xl en escritorio.
2. Sube el contraste del subtítulo a text-white/85.
3. Agrega 200px de espacio arriba de la sección de funciones.
4. En los bloques de funciones, quita cualquier fondo y borde: solo el video y el texto al lado.
```

## Paso 8 · El resto de la página

```
Ahora construye el resto de la landing, con el mismo estilo:
1. Funciones en zigzag: 2 bloques con un video a un lado y título,
   texto y un botón al otro. El segundo bloque, invertido. Videos:
   /videos/funcion-1.mp4 y /videos/funcion-2.mp4. Sin caja ni fondo
   detrás del texto. Bloque 1: clases uno a uno de guitarra, piano,
   violín y batería. Bloque 2: ensambles por nivel y recital trimestral.
2. Testimonios: 3 tarjetas con borde sutil y fondo translúcido, con
   nombre y ciudad de El Salvador.
3. Llamado a la acción final con el video del hero de fondo, un título
   grande y un botón ("Reservar mi clase gratis").
4. Que cada sección aparezca con un fade-in suave al hacer scroll, con
   un componente "use client" que use IntersectionObserver, sin
   librerías.
Entrega solo los archivos que cambian o se crean.
```

## Paso 9 · Revisión en móvil

DevTools (`F12`) → vista de dispositivo (`Ctrl+Shift+M`) → iPhone (390 px). Captura lo que se ve mal y adjúntala:

```
Adjunto captura de la vista móvil (390px). Problemas:
1. (describe el problema concreto)
2. (describe el problema concreto)
3. Hay scroll horizontal. Encuentra qué elemento se sale y arréglalo.
Arregla solo eso, sin cambiar la versión de escritorio.
```

## Paso 10 · Validar

```bash
npm run lint
npm run build
```

Después, Lighthouse en móvil (DevTools → Lighthouse): revisa Performance y Accessibility.

## Paso 11 · Publicar

Ver la sección "Publicar: GitHub + Vercel" del `README.md`.

---

## Checklist de entrega (requisito por requisito)

| Requisito de la guía | Estado en este proyecto |
|---|---|
| Mockup propio con Gemini o ChatGPT, a partir de 2+ referencias | ⬜ **Falta hacerlo tú** (Pasos 2 y 3). Guarda `mockup.png` en la raíz o en `docs/` |
| Hero con fondo de imagen o video, título, subtítulo y botón | ✅ Hecho (`app/page.tsx`). Fondo de ejemplo generado con ffmpeg: reemplázalo por el tuyo |
| Fuente de Google Fonts distinta a la por defecto | ✅ Instrument Serif + Inter |
| 2 funciones en zigzag, cada una con su botón | ✅ `components/feature-block.tsx` |
| Testimonios y llamado a la acción final | ✅ Hecho |
| Sin scroll horizontal a 390 px | ✅ Medido: `scrollWidth` 390 = `clientWidth` 390 |
| `npm run lint` y `npm run build` sin errores | ✅ Lint limpio. Build limpio (verificado con las fuentes servidas localmente, porque mi entorno no alcanza Google Fonts). **Córrelo tú con internet** |
| `PROMPTS.md` con 5+ prompts y qué corrigieron | ⬜ Base escrita. **Completa las partes marcadas con ✏️ con lo que te pase a ti** |
| Captura de escritorio y de móvil | ⬜ Tómalas de tu navegador |
| URL de Vercel (suma puntos) | ⬜ Ver README |
| Sello de footer (skill sello-footer) | ✅ Un solo archivo, año dinámico, enlace con `_blank` y `noopener noreferrer` |

> La IA propone, ustedes deciden. Una landing bonita que no compila no se entrega.
