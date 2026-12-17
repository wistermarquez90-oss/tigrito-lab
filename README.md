# Tigrito LAB (By calo) — Portafolio Audiovisual

Portafolio web carlos con estética retro **Y2K / Webcore / Pixel Art moderno** construido con **Astro 5 + Tailwind CSS v4** para **Carlos Padilla**, realizador audiovisual y editor de video. Listo para correr en local y desplegar automáticamente en **GitHub Pages**.

---

## Requisitos previos

- **Node.js 20+** (recomendado 20 LTS o 22 LTS) y **npm** instalados.

## Ejecutar en local

```bash
cd tigrito-lab
npm install
npm run dev
```

> **Nota sobre la URL local:** Mientras `base: '/TU-REPOSITORIO'` esté configurado en `astro.config.mjs`, Astro servirá el sitio en `http://localhost:4321/TU-REPOSITORIO/` (el enlace exacto aparece en la terminal). Si quieres probar en `http://localhost:4321/`, cambia temporalmente `base: '/'` o reemplázalo por el nombre real de tu repositorio.

---

## Personalización rápida (3 archivos clave)

1. **Paleta de colores global (`src/styles/theme.css`)**:
   Edita las variables CSS en `:root` (`--color-navbar-bg`, `--color-marquee-bg`, `--color-main-bg`, `--color-main-pixel`, `--color-accent-yellow`, `--color-accent-red`, `--color-contact-bg`, `--color-contact-text`). El dithering pixelado, los bloques de skills, las estrellas del avatar, los títulos, la transición pixelada `<canvas>` y `/tarifas` se actualizan automáticamente.

2. **Contenido, videos, clientes, redes y tarifas (`src/data/portfolioData.js`)**:
   - **Videos horizontales (YouTube)**: edita `horizontalVideos` (`youtubeId`, `client`, `category`, `projectType`).
   - **Videos verticales (Google Drive)**: pega el ID individual de cada video en `driveId` dentro de `verticalVideos` para incrustar `https://drive.google.com/file/d/{ID}/preview`.
   - **Formulario de contacto**: puedes pegar un endpoint gratuito de Formspree en `contactData.formEndpoint` o usar el envío directo por Correo/WhatsApp ya incluido.
   - **Tarifas**: edita precios, entregables y tiempos en `pricingData.plans`.

3. **Imágenes personalizadas (`public/assets/`)**:
   - `public/assets/hero-bg.png` — Fondo pixelado de cielo y pradera.
   - `public/assets/pc-retro.png` — Computadora retro pixelada (PNG transparente).
   - `public/assets/avatar.png` — Avatar estilo Mii dentro del marco amarillo.

---

## Publicar en GitHub Pages

1. Abre `astro.config.mjs` y reemplaza tus datos:
   ```js
   site: 'https://TU-USUARIO.github.io',
   base: '/TU-REPOSITORIO', // Usa '/' si es dominio propio o repo TU-USUARIO.github.io
   ```
2. Crea un repositorio en GitHub y sube este proyecto a la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: portafolio Tigrito LAB"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
   git push -u origin main
   ```
3. En GitHub, entra a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
4. Cada `git push` a `main` ejecutará automáticamente `.github/workflows/deploy.yml` y publicará tu portafolio.
