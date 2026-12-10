// Datos de contacto y de las campañas de temporada.
// Todo lo que cambia con la temporada (precios de combos, fechas de cierre) vive aquí,
// para editarlo en un solo lugar. Los precios de las velas sueltas NO están aquí:
// vienen de la tabla `products` de Supabase (se editan en el panel de admin).

export const SITE_URL = 'https://kimezu.co';
export const SITE_NAME = 'Kimezu Creaciones';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-kimezu.png`;

export const WHATSAPP_NUMBER = '573213905177';
export const WHATSAPP_DISPLAY = '321 390 5177';

/** Enlace a WhatsApp con el mensaje ya escrito. */
export const waLink = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// ------------------------------------------------------------------ temporadas
// Fechas en hora de Colombia (UTC-5). `hasta` es exclusivo.
export type Season = 'navidad' | 'ano-nuevo' | 'dia-madre' | null;

const co = (iso: string) => new Date(`${iso}T00:00:00-05:00`);

export const SEASONS = {
  navidad: { desde: co('2026-11-15'), hasta: co('2026-12-25') },
  anoNuevo: { desde: co('2026-12-25'), hasta: co('2027-01-02') },
  diaMadre: { desde: co('2027-02-15'), hasta: co('2027-05-10') },
};

export const currentSeason = (now: Date = new Date()): Season => {
  if (now >= SEASONS.navidad.desde && now < SEASONS.navidad.hasta) return 'navidad';
  if (now >= SEASONS.anoNuevo.desde && now < SEASONS.anoNuevo.hasta) return 'ano-nuevo';
  if (now >= SEASONS.diaMadre.desde && now < SEASONS.diaMadre.hasta) return 'dia-madre';
  return null;
};

// Cierres de pedidos (texto que se muestra tal cual).
export const CIERRES = {
  navidadOtrasCiudades: 'miércoles 16 de diciembre',
  navidadCartago: 'lunes 21 de diciembre, 6:00 p. m.',
  navidadStock: 'miércoles 23 de diciembre, 12:00 m.',
  anoNuevo: 'martes 29 de diciembre, 6:00 p. m.',
  diaMadre: 'miércoles 5 de mayo de 2027',
};

export interface SeasonCombo {
  id: string;
  nombre: string;
  incluye: string;
  /** null = se muestra "Consulta el precio" */
  precio: number | null;
  /** Suma de precios sueltos, para mostrar el ahorro. null = no se muestra */
  precioNormal: number | null;
}

// Precios propuestos en KIMEZU/marketing/precios-sugeridos.md (pendientes de aprobación del dueño).
export const COMBOS_NAVIDAD: SeasonCombo[] = [
  {
    id: 'amigo-secreto',
    nombre: 'Combo Amigo Secreto',
    incluye: 'Gatito Curioso + Ternerito Dulce, empacados con moño y tarjeta con el nombre.',
    precio: 30000,
    precioNormal: 35000,
  },
  {
    id: 'novena',
    nombre: 'Combo Novena',
    incluye: '3 velas (Llamita Dulce, Gatito Curioso y Ternerito Dulce) + base decorativa para tu mesa de novena.',
    precio: 55000,
    precioNormal: 65000,
  },
  {
    id: 'premium',
    nombre: 'Combo Regalo Premium',
    incluye: 'Angelito Perruno + El Descanso del Guerrero + base, empaque premium y tarjeta personalizada.',
    precio: 65000,
    precioNormal: 72000,
  },
];

export const ANO_NUEVO = {
  precioVela: 12000 as number | null,
  precioTresDeseos: 30000 as number | null,
  colores: [
    { color: 'Amarillo', deseo: 'Abundancia', hex: '#E9BE40' },
    { color: 'Blanco', deseo: 'Paz', hex: '#F4F1EC' },
    { color: 'Verde', deseo: 'Salud', hex: '#589E62' },
    { color: 'Rojo', deseo: 'Amor', hex: '#BE2E34' },
    { color: 'Azul', deseo: 'Tranquilidad', hex: '#4678BE' },
    { color: 'Morado', deseo: 'Transformación', hex: '#8052A0' },
    { color: 'Naranja', deseo: 'Éxito', hex: '#E88238' },
    { color: 'Rosado', deseo: 'Amor propio', hex: '#EC96AC' },
  ],
};

export const COMBOS_DIA_MADRE = [
  { id: 'mama-consentida', nombre: 'Mamá Consentida', incluye: 'Vela figura + jabón artesanal + base + tarjeta con tu mensaje.' },
  { id: 'mama-perruna', nombre: 'Mamá Perruna / Gatuna', incluye: 'Vela de perrito o gatito con tarjeta "Para la mejor mamá de cuatro patas".' },
  { id: 'reina-de-la-casa', nombre: 'Para la Reina de la Casa', incluye: 'Angelito Perruno + El Descanso del Guerrero + base, jabón y empaque premium.' },
  { id: 'abuelita', nombre: 'Abuelita', incluye: 'Llamita Dulce + base + tarjeta en letra grande.' },
];
