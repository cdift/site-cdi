import { Link } from 'react-router-dom';
import Botao from '../../common/Botao.jsx';
import Icon from '../../common/Icon.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import { IMAGENS } from '../../../data/imagens.js';

/* Índice de atalhos na base do hero: o que mais se procura, em ordem. */
const ATALHOS = [
  ['01', 'Bandeco', 'Cardápio da semana', '/campus#cardapio'],
  ['02', 'Circular', 'Horários e paradas', '/campus#circular'],
  ['03', 'Eventos', 'Agenda do CDI', '/eventos'],
  ['04', 'Professores', 'Áreas de pesquisa', '/professores'],
];

/* Abertura da página inicial. Fundo marinho (a cor do corpo do Pingu), título
   grande, o Pingu apoiado na base e, embaixo, um índice numerado com os
   caminhos mais usados. Sem chips flutuantes, balão ou selo giratório. */
export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-dark text-on-dark">
      {/* Marca d'água: a logo do CDI, grande e quase invisível. */}
      <img
        src={IMAGENS.logoBranco}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[6%] -left-[8%] w-[70%] max-w-[900px] -rotate-6 opacity-[0.05] select-none"
      />

      <Pinguim
        pose="notebook"
        className="rev-pop absolute top-6 right-4 w-[104px] lg:!hidden"
        style={{ '--i': 2 }}
        loading="eager"
        decorativo
      />

      <div className="gutter relative mx-auto grid max-w-page items-end gap-x-10 pt-12 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:pt-14">
        <div className="flex flex-col items-start gap-7 pb-12 lg:pb-16">
          <p
            className="rev font-mono text-rotulo tracking-[0.14em] text-sky uppercase"
            style={{ '--i': 0 }}
          >
            CDI · FT-Unicamp · Limeira
          </p>
          <h1
            className="titulo text-[clamp(2.6rem,1.2rem+5vw,5.1rem)] leading-[0.94] tracking-[-0.03em] text-white"
            aria-label="Bandeco, circular, eventos e professores da FT. Num lugar só."
          >
            <span className="rev block" style={{ '--i': 1 }}>
              Bandeco,
            </span>
            <span className="rev block" style={{ '--i': 2 }}>
              circular,
            </span>
            <span className="rev block" style={{ '--i': 3 }}>
              eventos e
            </span>
            <span className="rev block" style={{ '--i': 4 }}>
              professores
            </span>
            <span className="rev block text-sky" style={{ '--i': 5 }}>
              da FT.
            </span>
          </h1>
          <p
            className="rev max-w-[48ch] text-corpo-lg text-on-dark/80"
            style={{ '--i': 6 }}
          >
            O CDI representa os alunos de BSI, TADS e IA. Aqui está o que a
            gente mais responde no corredor: o que tem no bandeco, quando passa
            o próximo ônibus e onde fica cada sala.
          </p>
          <div
            className="rev flex flex-wrap items-center gap-x-7 gap-y-4"
            style={{ '--i': 7 }}
          >
            <Botao variante="bloco-claro" to="/guia">
              Guia do ingressante
            </Botao>
            <Link
              to="/campus"
              className="inline-block py-3 font-display font-semibold text-white underline decoration-white/40 underline-offset-[6px] transition-colors duration-[var(--dur-1)] hover:decoration-white"
            >
              Vida no campus
            </Link>
          </div>
        </div>

        {/* O Pingu apoiado na base, com um círculo ciano que sai do quadro. */}
        <div className="relative hidden h-full min-h-[420px] lg:block">
          <div
            className="rev-pop absolute right-[-18%] bottom-[-22%] aspect-square w-[118%] rounded-full bg-sky"
            style={{ '--i': 3 }}
            aria-hidden="true"
          />
          <Pinguim
            pose="notebook"
            className="rev-pop absolute right-[6%] bottom-0 w-[78%]"
            style={{ '--i': 5 }}
            loading="eager"
            decorativo
          />
        </div>
      </div>

      <nav
        aria-label="Atalhos da página inicial"
        className="relative border-t border-white/15 bg-dark"
      >
        <ul className="gutter mx-auto grid max-w-page grid-cols-2 lg:grid-cols-4">
          {ATALHOS.map(([n, nome, texto, to], i) => (
            <li
              key={to}
              className="rev border-white/15 not-first:border-l max-lg:nth-[3]:border-l-0 max-lg:nth-[n+3]:border-t"
              style={{ '--i': 8 + i }}
            >
              <Link
                to={to}
                className="group flex h-full flex-col gap-3 px-4 py-5 transition-colors duration-[var(--dur-2)] hover:bg-sky hover:text-dark sm:px-6 sm:py-7"
              >
                <span className="flex items-center justify-between font-mono text-legenda text-sky transition-colors group-hover:text-dark">
                  {n}
                  <Icon
                    name="arrow_outward"
                    className="!text-[20px] transition-transform duration-[var(--dur-2)] ease-[var(--ease-saida)] group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
                <span className="titulo text-titulo-3 text-white transition-colors group-hover:text-dark sm:text-titulo-2">
                  {nome}
                </span>
                <span className="text-corpo-s text-on-dark/65 transition-colors group-hover:text-dark/80">
                  {texto}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
