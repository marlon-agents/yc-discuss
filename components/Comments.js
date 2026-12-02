'use client';
import { useEffect, useRef } from 'react';

// Comentarios via giscus (GitHub Discussions). Login com GitHub, sem servidor proprio.
// IDs abaixo sao publicos (identificam o repo e a categoria), nao sao segredos.
export default function Comments({ slug }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || el.querySelector('iframe')) return;
    const s = document.createElement('script');
    s.src = 'https://giscus.app/client.js';
    s.async = true;
    s.crossOrigin = 'anonymous';
    const attrs = {
      'data-repo': 'marlonferreira1800-hue/yc-discuss',
      'data-repo-id': 'R_kgDOWDfNAw',
      'data-category': 'Comentarios',
      'data-category-id': 'DIC_kwDOWDfNA84DMcPi',
      'data-mapping': 'specific',
      'data-term': 'startups/' + slug,
      'data-strict': '0',
      'data-reactions-enabled': '1',
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-theme': 'light',
      'data-lang': 'pt',
      'data-loading': 'lazy',
    };
    Object.entries(attrs).forEach(([k, v]) => s.setAttribute(k, v));
    el.appendChild(s);
  }, [slug]);
  return <div ref={ref} className="giscus" />;
}
