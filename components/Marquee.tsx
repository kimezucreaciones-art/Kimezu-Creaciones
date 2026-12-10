import React from 'react';
import { currentSeason } from '../utils/site';

interface MarqueeProps {
  className?: string;
}

const SEASON_ITEMS: Record<string, string[]> = {
  navidad: ["COMBOS DE NAVIDAD DESDE $30.000", "PEDIDOS EN CARTAGO HASTA EL 21 DE DICIEMBRE"],
  'ano-nuevo': ["VELAS DE AÑO NUEVO POR COLOR", "PEDIDOS HASTA EL 29 DE DICIEMBRE"],
  'dia-madre': ["PREVENTA DÍA DE LA MADRE", "SEPARA EL REGALO DE MAMÁ"],
};

export const Marquee: React.FC<MarqueeProps> = ({ className = '' }) => {
  const season = currentSeason();
  const base = [
    ...(season ? SEASON_ITEMS[season] : []),
    "ENVÍO GRATIS EN PEDIDOS SUPERIORES A $200.000",
    "HECHO A MANO CON AMOR",
    "DISEÑOS ÚNICOS PARA REGALAR",
  ];
  const items = [...base, ...base];

  return (
    <div className={`relative z-40 flex flex-col ${className}`}>
      {/* Marquee Content - Reverted padding to py-2 */}
      <div className="bg-kimezu-pink/30 py-2 overflow-hidden whitespace-nowrap border-y border-kimezu-pink/40">
        <div className="inline-block animate-marquee">
          {items.map((text, idx) => (
            <span key={idx} className="mx-10 text-xs font-serif uppercase tracking-widest text-kimezu-title font-bold">
              ✦ {text}
            </span>
          ))}
        </div>
        <div className="inline-block animate-marquee" aria-hidden="true">
          {items.map((text, idx) => (
            <span key={`dup-${idx}`} className="mx-10 text-xs font-serif uppercase tracking-widest text-kimezu-title font-bold">
              ✦ {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};