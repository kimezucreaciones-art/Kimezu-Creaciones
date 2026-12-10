import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { currentSeason, waLink } from '../utils/site';

const BUBBLE_KEY = 'kimezu_wa_bubble_closed';

/** Mensaje prellenado según la página en la que está el cliente. */
const messageFor = (pathname: string, productName?: string): string => {
  if (productName) return `Hola Kimezu 👋 Me interesa la vela ${productName}. ¿Está disponible?`;
  if (pathname.startsWith('/navidad')) return 'Hola Kimezu 👋 Quiero información de los combos de Navidad.';
  if (pathname.startsWith('/ano-nuevo')) return 'Hola Kimezu 👋 Quiero una vela de Año Nuevo. ¿Qué colores tienen?';
  if (pathname.startsWith('/regalos')) return 'Hola Kimezu 👋 Busco un regalo. ¿Me ayudan a elegir según mi presupuesto?';
  if (pathname.startsWith('/dia-de-la-madre')) return 'Hola Kimezu 👋 Quiero separar un regalo para el Día de la Madre.';
  if (pathname.startsWith('/custom-request')) return 'Hola Kimezu 👋 Quiero cotizar un pedido personalizado.';
  if (pathname.startsWith('/bundles')) return 'Hola Kimezu 👋 Quiero armar un combo de velas.';
  const season = currentSeason();
  if (season === 'navidad') return 'Hola Kimezu 👋 Quiero información de las velas y combos de Navidad.';
  if (season === 'ano-nuevo') return 'Hola Kimezu 👋 Quiero una vela de Año Nuevo.';
  return 'Hola Kimezu 👋 Quiero conocer más sobre sus velas.';
};

const bubbleTextFor = (pathname: string): string => {
  if (pathname.startsWith('/product/')) return '¿Preguntas sobre esta vela? Escríbenos';
  const season = currentSeason();
  if (season === 'navidad') return '¿Te ayudamos a elegir tu regalo de Navidad?';
  if (season === 'ano-nuevo') return '¿Qué color de vela quieres para el 2027?';
  return '¿Te ayudamos a elegir?';
};

export const WhatsAppButton: React.FC = () => {
  const { pathname } = useLocation();
  const { products } = useProducts();
  const [showBubble, setShowBubble] = useState(false);

  const productId = pathname.startsWith('/product/') ? decodeURIComponent(pathname.split('/')[2] || '') : '';
  const productName = productId ? products.find(p => p.id === productId)?.name : undefined;

  // Oculto en el panel de administración y en el pago.
  const hidden = pathname.startsWith('/admin') || pathname.startsWith('/checkout');

  useEffect(() => {
    let closed = false;
    try {
      closed = sessionStorage.getItem(BUBBLE_KEY) === '1';
    } catch {
      closed = false;
    }
    if (closed) return;
    const t = window.setTimeout(() => setShowBubble(true), 6000);
    return () => window.clearTimeout(t);
  }, []);

  const closeBubble = () => {
    setShowBubble(false);
    try {
      sessionStorage.setItem(BUBBLE_KEY, '1');
    } catch {
      /* sin almacenamiento: no pasa nada */
    }
  };

  if (hidden) return null;

  const href = waLink(messageFor(pathname, productName));

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {showBubble && (
        <div className="hidden sm:flex items-center gap-2 bg-white text-kimezu-title text-sm shadow-lg border border-kimezu-green/30 rounded-2xl rounded-br-sm px-4 py-3 mb-2 animate-fade-in max-w-[240px]">
          <a href={href} target="_blank" rel="noopener noreferrer" className="hover:text-kimezu-green">
            {bubbleTextFor(pathname)}
          </a>
          <button onClick={closeBubble} aria-label="Cerrar mensaje" className="text-stone-400 hover:text-kimezu-title shrink-0">
            <X size={14} />
          </button>
        </div>
      )}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={closeBubble}
        className="bg-[#25D366] hover:bg-[#1ebe5b] text-white p-4 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center animate-fade-in-up"
        aria-label="Escríbenos por WhatsApp"
        title="Escríbenos por WhatsApp"
      >
        <MessageCircle size={30} fill="white" className="text-white" strokeWidth={1.5} />
      </a>
    </div>
  );
};
