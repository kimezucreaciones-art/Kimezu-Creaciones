import React, { useState } from 'react';
import { Heart, CheckCircle, MessageCircle } from 'lucide-react';
import { supabase } from '../services/supabase';
import { useSeo } from '../utils/useSeo';
import { CIERRES, COMBOS_DIA_MADRE, waLink } from '../utils/site';

interface FormState {
  nombre: string;
  whatsapp: string;
  ciudad: string;
  interes: string;
  acepta: boolean;
}

const EMPTY: FormState = { nombre: '', whatsapp: '', ciudad: 'Cartago', interes: COMBOS_DIA_MADRE[0].nombre, acepta: false };

export const MothersDay: React.FC = () => {
  const [form, setForm] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'fallback'>('idle');
  const [error, setError] = useState('');

  useSeo({
    title: 'Día de la Madre 2027: preventa de velas artesanales',
    description: 'Separa el regalo de mamá en preventa: combos de velas artesanales hechas a mano en Cartago, con tarjeta y empaque. Día de la Madre, domingo 9 de mayo de 2027.',
    path: '/dia-de-la-madre',
  });

  const fallbackMessage = () =>
    `Hola Kimezu 👋 Quiero entrar a la lista de preventa del Día de la Madre.\nNombre: ${form.nombre}\nCiudad: ${form.ciudad}\nMe interesa: ${form.interes}`;

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const digits = form.whatsapp.replace(/\D/g, '');
    if (form.nombre.trim().length < 2) return setError('Escribe tu nombre.');
    if (digits.length < 10) return setError('Escribe un número de WhatsApp de 10 dígitos.');
    if (!form.acepta) return setError('Necesitamos tu autorización para escribirte por WhatsApp.');

    setStatus('sending');
    const { error: dbError } = await supabase.from('waitlist').insert({
      campaign: 'dia-madre-2027',
      name: form.nombre.trim(),
      whatsapp: digits,
      city: form.ciudad.trim(),
      interest: form.interes,
      consent: true,
    });

    if (dbError) {
      // Si la tabla aún no existe (ver supabase/migrations), seguimos por WhatsApp para no perder al cliente.
      console.warn('waitlist insert failed, using WhatsApp fallback', dbError);
      setStatus('fallback');
      window.open(waLink(fallbackMessage()), '_blank', 'noopener,noreferrer');
      return;
    }
    setStatus('ok');
    setForm(EMPTY);
  };

  return (
    <div className="bg-kimezu-bg pt-12 pb-24 px-4">
      <div className="container mx-auto max-w-5xl">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 text-kimezu-pink text-xs font-bold uppercase tracking-widest mb-3">
            <Heart size={16} /> Domingo 9 de mayo de 2027
          </span>
          <h1 className="font-serif text-4xl md:text-5xl text-kimezu-title mb-4">
            Mamá merece algo <span className="italic text-kimezu-pink">hecho a mano</span>
          </h1>
          <p className="text-kimezu-text text-lg">
            Cada vela la hacemos a mano, una por una. Entra a la lista de preventa y te avisamos primero cuando abramos los cupos, con precio especial.
            Cierre de pedidos: {CIERRES.diaMadre}.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="space-y-4">
            {COMBOS_DIA_MADRE.map(c => (
              <div key={c.id} className="bg-white border border-kimezu-card p-5">
                <h2 className="font-serif text-xl text-kimezu-title">{c.nombre}</h2>
                <p className="text-sm text-kimezu-text">{c.incluye}</p>
              </div>
            ))}
            <p className="text-xs text-kimezu-text">Precios de preventa: te los enviamos por WhatsApp al abrir los cupos.</p>
          </div>

          <div className="bg-white border border-kimezu-card shadow-sm p-6 md:p-8">
            {status === 'ok' ? (
              <div className="text-center py-8">
                <CheckCircle className="mx-auto text-kimezu-green mb-4" size={48} />
                <h2 className="font-serif text-2xl text-kimezu-title mb-2">¡Listo, ya estás en la lista!</h2>
                <p className="text-kimezu-text">Te escribiremos por WhatsApp cuando abramos la preventa. Gracias por pensar en un regalo hecho a mano 🤍</p>
              </div>
            ) : status === 'fallback' ? (
              <div className="text-center py-8">
                <MessageCircle className="mx-auto text-[#25D366] mb-4" size={48} />
                <h2 className="font-serif text-2xl text-kimezu-title mb-2">Termina por WhatsApp</h2>
                <p className="text-kimezu-text mb-5">Abrimos WhatsApp con tus datos. Solo envía el mensaje y quedas en la lista.</p>
                <a href={waLink(fallbackMessage())} target="_blank" rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#1ebe5b] text-white text-xs font-bold uppercase tracking-widest py-3 px-6">
                  <MessageCircle size={16} /> Abrir WhatsApp
                </a>
              </div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-4" noValidate>
                <h2 className="font-serif text-2xl text-kimezu-title mb-2">Lista de preventa</h2>
                <label className="block">
                  <span className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">Tu nombre</span>
                  <input type="text" value={form.nombre} onChange={e => setForm({ ...form, nombre: e.target.value })} autoComplete="name"
                    className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm" required />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">WhatsApp</span>
                  <input type="tel" inputMode="numeric" value={form.whatsapp} onChange={e => setForm({ ...form, whatsapp: e.target.value })} autoComplete="tel"
                    placeholder="300 123 4567" className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm" required />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">Ciudad</span>
                  <input type="text" value={form.ciudad} onChange={e => setForm({ ...form, ciudad: e.target.value })} autoComplete="address-level2"
                    className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm" />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold uppercase tracking-widest text-stone-500 mb-1">Me interesa</span>
                  <select value={form.interes} onChange={e => setForm({ ...form, interes: e.target.value })}
                    className="w-full bg-stone-50 border border-stone-200 px-4 py-3 text-sm">
                    {COMBOS_DIA_MADRE.map(c => <option key={c.id}>{c.nombre}</option>)}
                    <option>Todavía no sé</option>
                    <option>Detalles para empresa</option>
                  </select>
                </label>
                <label className="flex gap-3 items-start text-xs text-kimezu-text">
                  <input type="checkbox" checked={form.acepta} onChange={e => setForm({ ...form, acepta: e.target.checked })} className="mt-0.5" />
                  <span>Autorizo a Kimezu Creaciones a escribirme por WhatsApp sobre la preventa del Día de la Madre. Mis datos no se comparten con nadie y puedo pedir que los borren en cualquier momento (Ley 1581 de 2012).</span>
                </label>
                {error && <p className="text-sm text-red-700">{error}</p>}
                <button type="submit" disabled={status === 'sending'}
                  className="w-full bg-kimezu-pink hover:bg-kimezu-redHover text-white text-xs font-bold uppercase tracking-widest py-4 transition-colors disabled:opacity-60">
                  {status === 'sending' ? 'Guardando…' : 'Quiero estar en la lista'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
