import React from 'react';

// Marcas aliadas de la portada. Máximo 10; los logos están en public/aliadas.
const BRANDS = [
  { logo: 'kairo', name: 'KAIRO Studios', text: 'Regala también una canción con su historia', url: 'https://kairo-studios.pages.dev' },
  { logo: 'athos', name: 'ATHOS', text: 'Medalleros personalizados para corredores', url: 'https://www.athosrun.co' },
  { logo: 'trazart', name: 'TrazArt', text: 'Dibujos, manualidades y diseños', url: 'https://trazart.pages.dev' },
  { logo: 'kasane', name: 'Kasane', text: 'Piezas y regalos impresos en 3D', url: 'https://kasane-3d.pages.dev' },
  { logo: 'tanuki', name: 'Tanuki Den', text: 'Figuras y coleccionables de anime', url: 'https://www.tanukiden.co' },
  { logo: 'cronista', name: 'Cronista del Asfalto', text: 'Rutas en moto por el Valle y el Eje Cafetero', url: 'https://cronista-del-asfalto.pages.dev' },
];

export const AlliedBrands: React.FC = () => (
  <section className="py-20 bg-kimezu-bg" aria-labelledby="marcas-aliadas">
    <div className="container mx-auto px-4 md:px-8">
      <h2 id="marcas-aliadas" className="font-serif text-4xl text-kimezu-title text-center mb-12">Marcas que iluminan con nosotros</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8 max-w-5xl mx-auto">
        {BRANDS.map((b) => (
          <li key={b.name}>
            <a href={b.url} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-4">
              <img src={`/aliadas/${b.logo}.webp`} alt="" width={72} height={72} loading="lazy" className="w-[72px] h-[72px] rounded-full flex-none" />
              <span>
                <span className="block font-serif text-xl text-kimezu-title group-hover:text-kimezu-primary transition-colors">{b.name}</span>
                <span className="block text-sm text-kimezu-text mt-1">{b.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);