/**
 * ============================================================================
 * HELPER DE RUTAS PARA GITHUB PAGES Y DESARROLLO LOCAL
 * ============================================================================
 * Garantiza que todos los enlaces internos (`/`, `/tarifas`, `/#contacto`) y
 * recursos locales (`/assets/avatar.png`, `/favicon.svg`) incluyan siempre
 * `import.meta.env.BASE_URL` sin generar barras duplicadas (`//`).
 * ============================================================================
 */

const rawBase = import.meta.env.BASE_URL || '/';

/**
 * Base normalizada sin barra final (ej. '' cuando base es '/', o '/tigrito-lab').
 */
export const NORMALIZED_BASE = rawBase === '/' ? '' : rawBase.replace(/\/+$/, '');

/**
 * Convierte una ruta relativa al sitio en una URL segura para GitHub Pages.
 * @param {string} path - Ejemplos: '/', '/tarifas', '/assets/avatar.png', '/#contacto'
 * @returns {string}
 */
export function withBase(path = '/') {
  if (!path) return NORMALIZED_BASE ? `${NORMALIZED_BASE}/` : '/';

  // No modificar URLs externas ni enlaces especiales
  if (/^(https?:\/\/|mailto:|tel:|data:)/i.test(path)) {
    return path;
  }

  // Enlaces solo de ancla (#contacto)
  if (path.startsWith('#')) {
    return path;
  }

  // Ruta raíz exacta
  if (path === '/') {
    return NORMALIZED_BASE ? `${NORMALIZED_BASE}/` : '/';
  }

  // Ruta raíz con ancla o query (ej. '/#contacto', '/?proyecto=Podcast#contacto')
  if (path.startsWith('/#') || path.startsWith('/?')) {
    return NORMALIZED_BASE ? `${NORMALIZED_BASE}${path}` : path;
  }

  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${NORMALIZED_BASE}${cleanPath}`;
}
