// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

/**
 * ============================================================================
 * CONFIGURACIÓN DE ASTRO LISTA PARA GITHUB PAGES
 * ============================================================================
 * Antes de subir tu proyecto a GitHub, solo reemplaza los dos valores de abajo:
 *
 * 1. `site`: Tu URL principal de GitHub Pages (o tu dominio personalizado).
 *    Ejemplo: 'https://carlospadilla.github.io'
 *
 * 2. `base`: El nombre exacto de tu repositorio con barra inicial (`/`).
 *    Ejemplo: '/tigrito-lab'
 *
 *    NOTA IMPORTANTE:
 *    - Si usas un repositorio principal de usuario (`TU-USUARIO.github.io`)
 *      o conectas un dominio propio (ej. `https://tigritolabb.com`),
 *      deja `base: '/'`.
 *    - En desarrollo local (`npm run dev`), Astro abrirá el sitio usando este
 *      mismo `base` (ej. http://localhost:4321/TU-REPOSITORIO/).
 * ============================================================================
 */
export default defineConfig({
  site: 'https://wistermarquez90-oss.github.io',
  base: '/tigrito-lab', // Cambia a '/' si usas dominio propio o repo principal TU-USUARIO.github.io
  trailingSlash: 'ignore',

  vite: {
    plugins: [tailwindcss()],
  },
});
