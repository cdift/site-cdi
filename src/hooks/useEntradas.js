import { useEffect } from 'react';
import { semMovimento } from '../utils/gsap.js';

const SELETOR =
  '.rev, .rev-mola, .rev-pop, .rev-desfoque, .desenhar, .pg-espiar';

/* Versão React do cdi-motion.js do design system: quando um bloco com uma
   das classes de entrada (.rev, .rev-mola, .rev-pop, .rev-desfoque,
   .desenhar, .pg-espiar) aparece na tela, ganha .is-in e o CSS de
   cdi-motion.css faz a animação.
   Roda de novo a cada troca de página ("chave"). */
export function useEntradas(chave) {
  useEffect(() => {
    const alvos = [...document.querySelectorAll(SELETOR)].filter(
      (el) => !el.classList.contains('is-in')
    );
    if (semMovimento() || !('IntersectionObserver' in window)) {
      alvos.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (itens) => {
        for (const i of itens) {
          if (!i.isIntersecting) continue;
          i.target.classList.add('is-in');
          io.unobserve(i.target);
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 }
    );
    alvos.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [chave]);
}
