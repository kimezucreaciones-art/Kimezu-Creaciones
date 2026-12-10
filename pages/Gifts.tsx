import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Gift, MessageCircle } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { formatCOP } from '../utils/currency';
import { useSeo } from '../utils/useSeo';
import { COMBOS_NAVIDAD, currentSeason, waLink } from '../utils/site';

// Rangos pensados para los presupuestos típicos de amigo secreto y regalos ($20.000 / $30.000 / $50.000).
const RANGOS = [
  { id: 'hasta-20', titulo: 'Hasta $20.000', subtitulo: 'Detalles y amigo secreto sencillo', min: 0, max: 20000 },
  { id: '20-35', titulo: 'De $20.000 a $35.000', subtitulo: 'El regalo que nadie va a querer cambiar', min: 20001, max: 35000 },
  { id: 'mas-35', titulo: 'Más de $35.000', subtitulo: 'Para alguien muy especial', min: 35001, max: Number.MAX_SAFE_INTEGER },
];

export const Gifts: React.FC = () => {
  const { products } = useProducts();
  const showCombos = currentSeason() === 'navidad';

  useSeo({
    title: 'Regalos por presupuesto',
    description: 'Ideas de regalo con velas artesanales según tu presupuesto: hasta $20.000, de $20.000 a $35.000 y más de $35.000. Hechas a mano en Cartago, Valle.',
    path: '/regalos',
  });

  const porRango = useMemo(
    () =>
      RANGOS.map(r => ({
        ...r,
        productos: products.filter(p => p.price >= r.min && p.price <= r.max).sort((a, b) => a.price - b.price),
        combos: showCombos ? COMBOS_NAVIDAD.filter(c => c.precio !== null && c.precio >= r.min && c.precio <= r.max) : [],
      })),
    [products, showCombos]
  );

  return (
    <div className="bg-kimezu-bg pt-12 pb-24">
      <div className="container mx-auto px-4 md:px-8">
        <header className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 text-kimezu-pink text-xs font-bold uppercase tracking-widest mb-3">
            <Gift size={16} /> Ideas de regalo
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-kimezu-title mb-4">Regalos por presupuesto</h1>
          <p className="text-kimezu-text text-lg">Elige cuánto quieres gastar y te mostramos lo que cabe. Todas van empacadas y listas para regalar.</p>
          <nav className="flex flex-wrap justify-center gap-3 mt-6">
            {RANGOS.map(r => (
              <a key={r.id} href={`#${r.id}`} onClick={e => { e.preventDefault(); document.getElementById(r.id)?.scrollIntoView({ behavior: 'smooth' }); }}
                className="border border-kimezu-title/30 px-4 py-2 text-xs font-bold uppercase tracking-widest text-kimezu-title hover:bg-kimezu-title hover:text-white transition-colors">
                {r.titulo}
              </a>
            ))}
          </nav>
        </header>

        {porRango.map(r => (
          <section key={r.id} id={r.id} className="mb-16 scroll-mt-24">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 mb-6 border-b border-kimezu-title/10 pb-3">
              <div>
                <h2 className="font-serif text-3xl text-kimezu-title">{r.titulo}</h2>
                <p className="text-kimezu-text">{r.subtitulo}</p>
              </div>
            </div>

            {r.combos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {r.combos.map(c => (
                  <div key={c.id} className="bg-white border border-kimezu-card p-5 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-[#8A2A2A]">Combo de Navidad</span>
                      <h3 className="font-serif text-xl text-kimezu-title">{c.nombre} · {formatCOP(c.precio as number)}</h3>
                      <p className="text-sm text-kimezu-text">{c.incluye}</p>
                    </div>
                    <Link to="/navidad" className="shrink-0 text-xs font-bold uppercase tracking-widest text-kimezu-primaryHover underline">Ver combo</Link>
                  </div>
                ))}
              </div>
            )}

            {r.productos.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                {r.productos.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              r.combos.length === 0 && <p className="text-kimezu-text italic">Pronto tendremos opciones en este rango. Escríbenos y armamos algo a tu medida.</p>
            )}
          </section>
        ))}

        <div className="bg-white border border-kimezu-card p-8 text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-2xl text-kimezu-title mb-2">¿No encuentras lo que buscas?</h2>
          <p className="text-kimezu-text mb-5">Cuéntanos para quién es y cuánto quieres gastar; te proponemos opciones en minutos.</p>
          <a href={waLink('Hola Kimezu 👋 Busco un regalo. Mi presupuesto es de $____ y es para ____.')} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs font-bold uppercase tracking-widest py-3 px-6 transition-colors">
            <MessageCircle size={16} /> Pedir ayuda por WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
};
