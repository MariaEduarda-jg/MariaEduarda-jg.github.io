import { useEffect } from 'react';

/**
 * Aplica uma entrada suave (fade + leve deslocamento) aos elementos com
 * [data-reveal] na primeira vez que aparecem na tela. O CSS desativa o efeito
 * para quem prefere movimento reduzido, e o conteúdo permanece visível caso
 * o JavaScript ou o IntersectionObserver não estejam disponíveis.
 */
export function useReveal() {
  useEffect(() => {
    const elements = document.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) return undefined;

    document.documentElement.classList.add('reveal-ready');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
