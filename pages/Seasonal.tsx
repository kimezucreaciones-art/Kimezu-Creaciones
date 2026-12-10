import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Gift, Sparkles, Clock, Truck, MessageCircle, ShieldCheck } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { formatCOP } from '../utils/currency';
import { useSeo } from '../utils/useSeo';
import { ANO_NUEVO, CIERRES, COMBOS_NAVIDAD, SITE_URL, waLink } from '../utils/site';

interface SeasonalProps {
  /** Sección a la que se desplaza al abrir la página. */
  focus?: 'navidad' | 'ano-nuevo';
}

// Velas que aparecen en la foto de cada combo (se buscan por nombre en el catálogo).
const COMBO_FOTOS: Record<string, string[]> = {
  'amigo-secreto': ['Gatito Curioso', 'Ternerito Dulce'],
  novena: ['Llamita Dulce', 'Gatito Curioso', 'Ternerito Dulce'],
  premium: ['Angelito Perruno', 'Descanso del Guerrero'],
};

const normalize = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export const Seasonal: React.FC<SeasonalProps> = ({ focus = 'navidad' }) => {
  const { products } = useProducts();

  const imageFor = (name: string): string | undefined =>
    products.find(p => normalize(p.name).includes(normalize(name)))?.images?.[0];

  const isAnoNuevo = focus === 'ano-nuevo';

  useSeo({
    title: isAnoNuevo ? 'Velas de Año Nuevo por color' : 'Regalos de Navidad: combos de velas artesanales',
    description: isAnoNuevo
      ? 'Velas de Año Nuevo hechas a mano en Cartago: amarillo abundancia, blanco paz, verde salud y más. Pídela por WhatsApp con entrega el 30 y 31 de diciembre.'
      : 'Combos de velas artesanales para Navidad: Amigo Secreto, Novena y Regalo Premium, empacados y listos para regalar. Hechas a mano en Cartago, Valle.',
    path: isAnoNuevo ? '/ano-nuevo' : '/navidad',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: isAnoNuevo ? 'Velas de Año Nuevo Kimezu' : 'Combos de Navidad Kimezu',
      itemListElement: (isAnoNuevo
        ? [
            { nombre: 'Vela de Año Nuevo por color', incluye: 'Vela de color con tarjeta del significado.', precio: ANO_NUEVO.precioVela },
            { nombre: 'Combo Mis 3 deseos', incluye: '3 velas de color + bandeja + 3 tarjetas.', precio: ANO_NUEVO.precioTresDeseos },
          ]
        : COMBOS_NAVIDAD
      )
        .filter(c => c.precio !== null)
        .map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          item: {
            '@type': 'Product',
            name: c.nombre,
            description: c.incluye,
            brand: { '@type': 'Brand', name: 'Kimezu Creaciones' },
            offers: {
              '@type': 'Offer',
              price: c.precio,
              priceCurrency: 'COP',
              availability: 'https://schema.org/InStock',
              url: `${SITE_URL}/#${isAnoNuevo ? '/ano-nuevo' : '/navidad'}`,
            },
          },
        })),
    },
  });

  useEffect(() => {
    if (!isAnoNuevo) return;
    const t = window.setTimeout(() => {
      document.getElementById('ano-nuevo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 150);
    return () => window.clearTimeout(t);
  }, [isAnoNuevo]);

  return (
    <div className="bg-kimezu-bg">
      {/* Navidad */}
      <section id="navidad" className="pt-12 md:pt-16 pb-16 px-4">
        <div className="container mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 text-[#8A2A2A] text-xs font-bold uppercase tracking-widest mb-3">
            <Gift size={16} /> Navidad 2026
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-kimezu-title mb-4">
            Regalos que <span className="italic text-[#8A2A2A]">huelen a Navidad</span>
          </h1>
          <p className="text-kimezu-text text-lg max-w-2xl mx-auto mb-10">
            Velas artesanales vertidas a mano en Cartago, empacadas con moño y tarjeta. Listas para el amigo secreto, la novena o ese regalo especial.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {COMBOS_NAVIDAD.map(combo => {
              const fotos = (COMBO_FOTOS[combo.id] || []).map(imageFor).filter(Boolean) as string[];
              const ahorro = combo.precio && combo.precioNormal && combo.precioNormal > combo.precio ? combo.precioNormal - combo.precio : 0;
              return (
                <article key={combo.id} className="bg-white border border-kimezu-card shadow-sm flex flex-col">
                  <div className="aspect-[4/3] bg-kimezu-bg grid grid-flow-col auto-cols-fr overflow-hidden">
                    {fotos.length > 0 ? (
                      fotos.map((src, i) => <img key={i} src={src} alt="" className="w-full h-full object-cover" loading="lazy" />)
                    ) : (
                      <div className="flex items-center justify-center text-kimezu-primary">
                        <Gift size={48} strokeWidth={1} />
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h2 className="font-serif text-2xl text-kimezu-title mb-2">{combo.nombre}</h2>
                    <p className="text-sm text-kimezu-text mb-4 flex-grow">{combo.incluye}</p>
                    <div className="flex items-baseline gap-3 mb-4">
                      <span className="text-2xl font-bold text-kimezu-primaryHover">
                        {combo.precio ? formatCOP(combo.precio) : 'Consulta el precio'}
                      </span>
                      {ahorro > 0 && combo.precioNormal && (
                        <span className="text-sm text-stone-400 line-through">{formatCOP(combo.precioNormal)}</span>
                      )}
                    </div>
                    <a
                      href={waLink(`Hola Kimezu 👋 Quiero el ${combo.nombre}${combo.precio ? ` (${formatCOP(combo.precio)})` : ''}. ¿Me ayudan con el pedido?`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs font-bold uppercase tracking-widest py-3 px-4 transition-colors"
                    >
                      <MessageCircle size={16} /> Pedir por WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-6 text-sm text-kimezu-text">
            ¿Buscas algo para un presupuesto exacto? <Link to="/regalos" className="text-kimezu-primaryHover underline font-bold">Mira los regalos por presupuesto</Link>
          </p>
        </div>
      </section>

      {/* Fechas y cómo pedir */}
      <section className="py-14 bg-white px-4">
        <div className="container mx-auto max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <Clock className="text-[#8A2A2A] mb-3" size={28} />
            <h3 className="font-serif text-xl text-kimezu-title mb-2">Fechas de cierre</h3>
            <ul className="text-sm text-kimezu-text space-y-1">
              <li><strong>Otras ciudades:</strong> {CIERRES.navidadOtrasCiudades}</li>
              <li><strong>Cartago (hechas a pedido):</strong> {CIERRES.navidadCartago}</li>
              <li><strong>Velas en stock:</strong> {CIERRES.navidadStock}</li>
              <li><strong>Año Nuevo:</strong> {CIERRES.anoNuevo}</li>
            </ul>
          </div>
          <div>
            <Truck className="text-kimezu-green mb-3" size={28} />
            <h3 className="font-serif text-xl text-kimezu-title mb-2">Entregas</h3>
            <p className="text-sm text-kimezu-text">
              Domicilio en Cartago y envíos a otras ciudades de Colombia por transportadora. Te confirmamos costo y día de entrega por WhatsApp.
            </p>
          </div>
          <div>
            <MessageCircle className="text-kimezu-primary mb-3" size={28} />
            <h3 className="font-serif text-xl text-kimezu-title mb-2">Cómo pedir</h3>
            <ol className="text-sm text-kimezu-text space-y-1 list-decimal list-inside">
              <li>Escríbenos por WhatsApp con el combo o la vela.</li>
              <li>Dinos el nombre para la tarjeta y la dirección.</li>
              <li>Confirma el pago y te lo llevamos empacado.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Año Nuevo */}
      <section id="ano-nuevo" className="py-16 px-4 bg-[#241A17] text-white scroll-mt-24">
        <div className="container mx-auto max-w-5xl text-center">
          <span className="inline-flex items-center gap-2 text-[#E0BE78] text-xs font-bold uppercase tracking-widest mb-3">
            <Sparkles size={16} /> Año Nuevo 2027
          </span>
          {isAnoNuevo ? (
            <h1 className="font-serif text-4xl md:text-5xl mb-3">¿Con qué color recibes el 2027?</h1>
          ) : (
            <h2 className="font-serif text-4xl md:text-5xl mb-3">¿Con qué color recibes el 2027?</h2>
          )}
          <p className="text-stone-300 max-w-2xl mx-auto mb-10">
            Según la tradición, cada color acompaña un deseo. Cada vela va con una tarjeta que explica su significado.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {ANO_NUEVO.colores.map(c => (
              <a
                key={c.color}
                href={waLink(`Hola Kimezu 👋 Quiero una vela de Año Nuevo color ${c.color.toLowerCase()} (${c.deseo.toLowerCase()}).`)}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white/5 hover:bg-white/10 border border-white/10 p-5 transition-colors"
              >
                <span className="block w-10 h-14 mx-auto mb-3 rounded-md shadow-inner" style={{ backgroundColor: c.hex }} />
                <span className="block font-serif text-xl">{c.deseo}</span>
                <span className="block text-xs text-stone-400 uppercase tracking-widest mt-1">{c.color}</span>
              </a>
            ))}
          </div>
          <div className="inline-flex flex-col sm:flex-row gap-4 sm:gap-10 border border-[#E0BE78]/60 px-8 py-4 mb-8">
            <span>
              Vela de Año Nuevo: <strong className="text-[#E0BE78]">{ANO_NUEVO.precioVela ? formatCOP(ANO_NUEVO.precioVela) : 'consulta el precio'}</strong>
            </span>
            <span>
              Combo "Mis 3 deseos": <strong className="text-[#E0BE78]">{ANO_NUEVO.precioTresDeseos ? formatCOP(ANO_NUEVO.precioTresDeseos) : 'consulta el precio'}</strong>
            </span>
          </div>
          <div>
            <a
              href={waLink('Hola Kimezu 👋 Quiero el combo "Mis 3 deseos" de Año Nuevo.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#E0BE78] hover:bg-[#d3ad60] text-[#241A17] text-xs font-bold uppercase tracking-widest py-3 px-6 transition-colors"
            >
              <MessageCircle size={16} /> Pedir mis velas de Año Nuevo
            </a>
            <p className="text-xs text-stone-400 mt-4">Pedidos hasta el {CIERRES.anoNuevo}. Entregas el 30 y 31 de diciembre en Cartago.</p>
          </div>
        </div>
      </section>

      {/* Seguridad */}
      <section className="py-10 px-4">
        <div className="container mx-auto max-w-3xl flex gap-4 items-start text-sm text-kimezu-text">
          <ShieldCheck className="text-kimezu-green shrink-0" size={24} />
          <p>
            Enciende tu vela sobre una base resistente al calor, lejos de cortinas, niños y mascotas, y nunca la dejes encendida sin supervisión.
            Son velas escultura: al encenderlas la figura se derrite. Si quieres conservarla, úsala como decoración aromática.
          </p>
        </div>
      </section>
    </div>
  );
};
