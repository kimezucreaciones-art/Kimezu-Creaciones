import { useEffect } from 'react';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from './site';

interface SeoOptions {
  /** Título de la pestaña y de la vista previa al compartir. Se le agrega " | Kimezu Creaciones". */
  title: string;
  description: string;
  /** Ruta dentro de la tienda, por ejemplo "/navidad" o "/product/123". */
  path?: string;
  image?: string;
  type?: 'website' | 'product';
  /** Datos estructurados schema.org (se insertan como JSON-LD). */
  jsonLd?: Record<string, unknown> | null;
  noindex?: boolean;
}

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const setCanonical = (href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
};

const JSON_LD_ID = 'kimezu-page-jsonld';

/**
 * Actualiza título, descripción, Open Graph, Twitter y datos estructurados de la página actual.
 * Nota: la tienda usa HashRouter (#/ruta). Google ejecuta JavaScript y lee estas etiquetas,
 * pero WhatsApp/Facebook no ejecutan JavaScript: al compartir siempre muestran las de index.html.
 */
export const useSeo = ({ title, description, path = '/', image, type = 'website', jsonLd, noindex }: SeoOptions) => {
  const jsonLdText = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;
    const url = path === '/' ? `${SITE_URL}/` : `${SITE_URL}/#${path}`;
    const img = image || DEFAULT_OG_IMAGE;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
    setCanonical(url);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:type', type === 'product' ? 'product' : 'website');
    setMeta('property', 'og:image', img);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', img);

    document.getElementById(JSON_LD_ID)?.remove();
    if (jsonLdText) {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.id = JSON_LD_ID;
      script.text = jsonLdText;
      document.head.appendChild(script);
    }
    return () => {
      document.getElementById(JSON_LD_ID)?.remove();
    };
  }, [title, description, path, image, type, jsonLdText, noindex]);
};
