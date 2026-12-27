import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE = 'https://site-cdi-five.vercel.app';
const NOME = 'CDI FT-Unicamp';

/* Título e descrição de cada rota. O Google executa o JS, então lê o que
   estiver no <head> depois que a página carrega. Rota fora da lista (que
   volta para a inicial) usa o padrão de "/". */
const PAGINAS = {
  '/': {
    titulo: `${NOME} · Centro Acadêmico de Informática`,
    descricao:
      'Site do CDI, o Centro Acadêmico de Informática da Faculdade de Tecnologia da Unicamp (Limeira). Cardápio do bandejão, circular, eventos, professores e guia do calouro.',
  },
  '/eventos': {
    titulo: `Eventos · ${NOME}`,
    descricao:
      'Agenda de eventos, palestras e atividades do CDI e da Faculdade de Tecnologia da Unicamp.',
  },
  '/professores': {
    titulo: `Professores · ${NOME}`,
    descricao:
      'Lista dos professores da FT-Unicamp com suas áreas de pesquisa, para você achar um orientador de iniciação científica.',
  },
  '/guia': {
    titulo: `Guia do calouro · ${NOME}`,
    descricao:
      'Guia para quem está chegando na FT-Unicamp: como funciona o curso, o campus e as dúvidas mais comuns dos calouros.',
  },
  '/campus': {
    titulo: `Campus · ${NOME}`,
    descricao:
      'Mapa e lugares do campus da Faculdade de Tecnologia da Unicamp em Limeira.',
  },
};

const meta = (seletor, atributo, valor) => {
  document.head.querySelector(seletor)?.setAttribute(atributo, valor);
};

export default function Seo() {
  const { pathname } = useLocation();
  useEffect(() => {
    const caminho = pathname.replace(/\/+$/, '') || '/';
    const pagina = PAGINAS[caminho] || PAGINAS['/'];
    const url = `${SITE}${PAGINAS[caminho] ? caminho : '/'}`;
    document.title = pagina.titulo;
    meta('meta[name="description"]', 'content', pagina.descricao);
    meta('link[rel="canonical"]', 'href', url);
    meta('meta[property="og:title"]', 'content', pagina.titulo);
    meta('meta[property="og:description"]', 'content', pagina.descricao);
    meta('meta[property="og:url"]', 'content', url);
  }, [pathname]);
  return null;
}
