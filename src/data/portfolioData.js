/**
 * ============================================================================
 * DATOS CENTRALIZADOS DEL PORTAFOLIO — TIGRITO LAB (By calo)
 * ============================================================================
 * Edita este único archivo para actualizar:
 * - Información personal y textos principales
 * - Skills mostradas en "Skiiills.exe"
 * - Videos horizontales (YouTube) y verticales (Google Drive)
 * - Opciones del formulario de contacto y endpoint de envío
 * - Redes sociales y métodos de pago
 * - Planes y precios de la página `/tarifas`
 * ============================================================================
 */

export const siteConfig = {
  brandTitle: 'Tigrito LAB',
  brandAuthor: 'By calo',
  metaTitle: 'Tigrito LAB (By calo) — Carlos Padilla | Realizador Audiovisual & Editor de Video',
  metaDescription:
    'Portafolio audiovisual de Carlos Padilla (Tigrito LAB). Edición de video para Podcasts, Vlogs, Reels, VSL, Marca Personal y Contenido para Negocios.',
  hero: {
    welcomeHeadline: 'BIENVENIDOS A LA SALA DE EDICIÓN',
    welcomeSubline: 'tu visión, mi edición',
    /**
     * Imágenes locales en `public/assets/`.
     * Puedes reemplazar estos archivos manteniendo el mismo nombre para actualizar el Hero.
     */
    backgroundImage: '/assets/hero-bg.png',
    retroPcImage: '/assets/pc-retro.png',
  },
  marqueeItems: [
    'PODCAST',
    'CONTENIDO PARA NEGOCIOS',
    'MARCA PERSONAL',
    'VSL Y CLASES',
  ],
  about: {
    title: '¿Quien soy?',
    bio: 'Soy Carlos Padilla realizador audiovisual y editor de Venezuela, con más de 5 años en el sector audiovisual, trabajando con clientes de todo el mundo hispanohablante.',
    skillsTitle: 'Skiiills.exe',
    avatarImage: '/assets/avatar.png',
    avatarAlt: 'Avatar estilo Mii de Carlos Padilla — Tigrito LAB',
  },
};

/**
 * Bloques de habilidades mostrados en "Skiiills.exe"
 */
export const skillsData = [
  { id: 'ps', label: 'Ps', name: 'Adobe Photoshop', style: 'adobe' },
  { id: 'ae', label: 'Ae', name: 'Adobe After Effects', style: 'adobe' },
  { id: 'pr', label: 'Pr', name: 'Adobe Premiere Pro', style: 'adobe' },
  { id: 'canva', label: 'Canva', name: 'Canva Pro', style: 'canva' },
  { id: 'ai', label: 'AI', name: 'Adobe Illustrator & Herramientas IA', style: 'adobe' },
];

/**
 * ============================================================================
 * PORTAFOLIO — VIDEOS HORIZONTALES (16:9 - YOUTUBE)
 * ============================================================================
 * Usa solo el `youtubeId` (el código al final de `youtu.be/{ID}`).
 * El reproductor carga automáticamente `https://www.youtube-nocookie.com/embed/{ID}`.
 * `projectType` debe coincidir con una de las opciones de `contactData.projectTypes`
 * para que al hacer clic en "QUIERO ALGO ASI" se preseleccione en el formulario.
 */
export const horizontalVideos = [
  // --- PODCASTS ---
  {
    id: 'pod-1',
    youtubeId: 'XH2sDN88Stg',
    client: 'Cliente Podcast 01',
    category: 'Podcast',
    group: 'Podcasts',
    projectType: 'Podcast',
    title: 'Producción y edición de Podcast #1',
  },
  {
    id: 'pod-2',
    youtubeId: 'O0ds3b5FfOk',
    client: 'Cliente Podcast 02',
    category: 'Podcast',
    group: 'Podcasts',
    projectType: 'Podcast',
    title: 'Producción y edición de Podcast #2',
  },
  {
    id: 'pod-3',
    youtubeId: 'QEGotXC5i84',
    client: 'Cliente Podcast 03',
    category: 'Podcast',
    group: 'Podcasts',
    projectType: 'Podcast',
    title: 'Producción y edición de Podcast #3',
  },

  // --- VLOGS ---
  {
    id: 'vlog-1',
    youtubeId: 'M3xQlzsXn3U',
    client: 'Cliente Vlog 01',
    category: 'Vlog',
    group: 'Vlogs',
    projectType: 'Marca personal',
    title: 'Edición narrativa de Vlog #1',
  },
  {
    id: 'vlog-2',
    youtubeId: '0CsK3poPNFA',
    client: 'Cliente Vlog 02',
    category: 'Vlog',
    group: 'Vlogs',
    projectType: 'Marca personal',
    title: 'Edición narrativa de Vlog #2',
  },
  {
    id: 'vlog-3',
    youtubeId: 'mZOJhFxpIhA',
    client: 'Cliente Vlog 03',
    category: 'Vlog',
    group: 'Vlogs',
    projectType: 'Marca personal',
    title: 'Edición narrativa de Vlog #3',
  },
];

/**
 * ============================================================================
 * PORTAFOLIO — VIDEOS VERTICALES (9:16 - GOOGLE DRIVE)
 * ============================================================================
 * Para incrustar un video individual desde tu carpeta de Google Drive:
 * 1. Abre el video en Drive -> "Compartir" -> "Cualquier persona con el enlace".
 * 2. Copia el ID del enlace: https://drive.google.com/file/d/{PEGA_ESTE_ID}/view
 * 3. Pégalo en `driveId`. Mientras esté vacío (`''`), la tarjeta abrirá la
 *    carpeta general de Drive con una vista previa retro lista para activar.
 */
export const verticalDriveFolderUrl =
  'https://drive.google.com/drive/folders/17p8meYwf959kfY1t-fZl7g8OG_yXQTcF';

export const verticalVideos = [
  {
    id: 'vert-1',
    driveId: '', // Pega aquí el ID del archivo de Google Drive (ej. '1aBcDeFgHiJkLmNoPqRsTuVwXyZ')
    client: 'Cliente Vertical 01',
    category: 'Reel / Marca personal',
    projectType: 'Marca personal',
    duration: '00:45',
    previewLabel: 'REEL_01.MP4',
    accentTint: '#FF3B1D',
  },
  {
    id: 'vert-2',
    driveId: '', // Pega aquí el ID del archivo de Google Drive
    client: 'Cliente Vertical 02',
    category: 'Contenido negocio',
    projectType: 'Contenido para negocios',
    duration: '00:58',
    previewLabel: 'NEGOCIO_02.MP4',
    accentTint: '#FFEE00',
  },
  {
    id: 'vert-3',
    driveId: '', // Pega aquí el ID del archivo de Google Drive
    client: 'Cliente Vertical 03',
    category: 'Clip Podcast / Short',
    projectType: 'Contenido para marcas',
    duration: '00:39',
    previewLabel: 'CLIP_03.MP4',
    accentTint: '#0000FF',
  },
];

/**
 * ============================================================================
 * CONTACTO, REDES SOCIALES Y MÉTODOS DE PAGO (SECCIÓN BLANCA "HAGAMOS ALGO")
 * ============================================================================
 */
export const contactData = {
  title: 'HAGAMOS ALGO',
  subtitle: 'Cuéntame qué estás construyendo y diseñamos un flujo de edición a tu medida.',
  /**
   * Correo de recepción directa (usado como fallback automático si no configuras Formspree).
   */
  email: 'hola@tigritolabb.com',
  /**
   * WhatsApp opcional en formato internacional sin signos (ej. '584121234567').
   * Si lo completas, el formulario también ofrecerá enviar la propuesta directo a WhatsApp.
   */
  whatsappNumber: '584120000000',
  /**
   * Opcional: pega aquí tu endpoint de Formspree o Web3Forms (ej. 'https://formspree.io/f/tu-codigo')
   * para recibir los formularios sin abrir el cliente de correo.
   */
  formEndpoint: '',
  projectTypes: [
    'Podcast',
    'Contenido para marcas',
    'Contenido para negocios',
    'Curso/VSL',
    'Marca personal',
    'Otro',
  ],
  socials: [
    { name: 'Instagram', handle: '@tigritolabb', url: 'https://instagram.com/' },
    { name: 'YouTube', handle: 'Tigrito LAB', url: 'https://youtube.com/' },
    { name: 'TikTok', handle: '@tigritolabb', url: 'https://tiktok.com/' },
    { name: 'X / Twitter', handle: '@bycalo', url: 'https://x.com/' },
    { name: 'WhatsApp', handle: 'Chat directo', url: 'https://wa.me/584120000000' },
  ],
  paymentMethods: [
    { name: 'Binance / USDT', detail: 'Transferencia cripto' },
    { name: 'PayPal', detail: 'Pagos internacionales' },
    { name: 'Zelle', detail: 'USD inmediato' },
    { name: 'Zinli / Wally', detail: 'Tarjeta / wallet USD' },
    { name: 'Pago Móvil', detail: 'Venezuela (Bs.)' },
  ],
};

/**
 * ============================================================================
 * PÁGINA DE TARIFAS (`/tarifas`) — PLANES EDITABLES
 * ============================================================================
 * Edita los precios, tiempos de entrega y entregables directamente aquí.
 * `projectType` conecta el botón "Elegir plan" con el formulario de contacto.
 */
export const pricingData = {
  badge: 'TARIFAS.EXE — TEMPORADA ACTUAL',
  title: 'Planes de Edición',
  subtitle:
    'Paquetes claros, ritmo constante y estética pensada para retener atención. Todos los precios son referenciales y se ajustan al volumen de tu proyecto.',
  note: '¿Necesitas un paquete mensual personalizado o varios formatos combinados? Escríbeme y armamos una tarifa a medida.',
  plans: [
    {
      id: 'plan-podcasts',
      code: 'PLAN_01.POD',
      name: 'Podcasts',
      tagline: 'Episodios largos listos para YouTube y Spotify con ritmo dinámico.',
      price: '$150',
      priceUnit: '/ episodio',
      projectType: 'Podcast',
      featured: false,
      turnaround: 'Entrega en 48–72h',
      deliverables: [
        'Edición multicámara hasta 60 minutos',
        'Limpieza, ecualización y nivelación profesional de audio',
        'Diseño de intro enganchadora (hook de 30 seg)',
        'Lower thirds, rótulos y transiciones de marca',
        '2 rondas de correcciones incluidas',
      ],
    },
    {
      id: 'plan-verticales',
      code: 'PLAN_02.REEL',
      name: 'Reels / Verticales',
      tagline: 'Videos 9:16 con alta retención para Instagram, TikTok y Shorts.',
      price: '$280',
      priceUnit: '/ pack de 8 videos',
      projectType: 'Marca personal',
      featured: true,
      badge: 'MÁS POPULAR',
      turnaround: 'Entrega en 24–48h por pieza',
      deliverables: [
        '8 videos verticales (hasta 60 seg cada uno)',
        'Subtítulos dinámicos personalizados con identidad visual',
        'Diseño sonoro (SFX), B-roll y motion graphics en After Effects',
        'Ritmo optimizado para retención en los primeros 3 segundos',
        'Formatos listos para publicar sin compresión extra',
      ],
    },
    {
      id: 'plan-vlogs',
      code: 'PLAN_03.VLOG',
      name: 'Vlogs',
      tagline: 'Storytelling cinematográfico y ágil para creadores en YouTube.',
      price: '$180',
      priceUnit: '/ video',
      projectType: 'Marca personal',
      featured: false,
      turnaround: 'Entrega en 72h',
      deliverables: [
        'Edición narrativa para videos de 10 a 25 minutos',
        'Curaduría musical libre de copyright y mezcla de sonido',
        'Corrección de color y look consistente del canal',
        'Gráficos en pantalla, memes/recursos visuales y zooms precisos',
        'Miniatura opcional con tarifa preferencial',
      ],
    },
    {
      id: 'plan-vsl',
      code: 'PLAN_04.VSL',
      name: 'VSL / Clases',
      tagline: 'Videos de venta y módulos educativos diseñados para convertir.',
      price: '$220',
      priceUnit: '/ proyecto base',
      projectType: 'Curso/VSL',
      featured: false,
      turnaround: 'Entrega en 72h',
      deliverables: [
        'Edición enfocada en claridad, autoridad y conversión',
        'Slides animadas, resaltado de textos clave y gráficos explicativos',
        'Limpieza de muletillas, pausas y mejora vocal',
        'Diseño visual alineado a tu identidad de marca o lanzamiento',
        'Versiones optimizadas para web, Hotmart o Skool',
      ],
    },
  ],
  workflowSteps: [
    {
      step: '01',
      title: 'Brief & Material',
      desc: 'Compartes tus crudos por Drive/Frame.io y definimos referencias y objetivo.',
    },
    {
      step: '02',
      title: 'Sala de Edición',
      desc: 'Armo el corte, ritmo, diseño sonoro, subtítulos y gráficos en Premiere + After Effects.',
    },
    {
      step: '03',
      title: 'Revisión & Entrega',
      desc: 'Afinamos los últimos detalles y recibes el master listo para subir y romperla.',
    },
  ],
};
