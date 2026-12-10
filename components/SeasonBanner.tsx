import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Gift, Sparkles, Heart } from 'lucide-react';
import { CIERRES, currentSeason } from '../utils/site';

/** Franja de temporada bajo el encabezado. Cambia sola según la fecha (ver utils/site.ts). */
export const SeasonBanner: React.FC = () => {
  const { pathname } = useLocation();
  const season = currentSeason();

  if (!season) return null;
  // En el inicio ya está el bloque grande de temporada (SeasonHighlight en pages/Home.tsx).
  if (pathname === '/' || pathname.startsWith('/admin') || pathname.startsWith('/checkout')) return null;

  const content = {
    navidad: {
      to: '/navidad',
      icon: <Gift size={16} className="shrink-0" />,
      text: 'Regalos que huelen a Navidad: combos desde $30.000',
      sub: `Pedidos en Cartago hasta el ${CIERRES.navidadCartago}`,
      cta: 'Ver combos',
      className: 'bg-[#8A2A2A] text-white',
    },
    'ano-nuevo': {
      to: '/ano-nuevo',
      icon: <Sparkles size={16} className="shrink-0" />,
      text: 'Velas de Año Nuevo: elige tu color para el 2027',
      sub: `Pedidos hasta el ${CIERRES.anoNuevo}`,
      cta: 'Ver colores',
      className: 'bg-kimezu-title text-white',
    },
    'dia-madre': {
      to: '/dia-de-la-madre',
      icon: <Heart size={16} className="shrink-0" />,
      text: 'Día de la Madre: separa el regalo de mamá en preventa',
      sub: 'Domingo 9 de mayo',
      cta: 'Quiero separarlo',
      className: 'bg-kimezu-pink text-white',
    },
  }[season];

  // En la página de temporada (Navidad y Año Nuevo comparten página) no se repite la franja.
  if (pathname.startsWith(content.to) || pathname.startsWith('/navidad') || pathname.startsWith('/ano-nuevo')) return null;

  return (
    <Link
      to={content.to}
      className={`block ${content.className} text-center px-4 py-2 text-xs md:text-sm hover:opacity-95 transition-opacity`}
    >
      <span className="inline-flex items-center gap-2 font-bold">
        {content.icon}
        {content.text}
      </span>
      <span className="hidden md:inline opacity-80"> · {content.sub}</span>
      <span className="ml-2 underline underline-offset-2 font-bold">{content.cta} →</span>
    </Link>
  );
};
