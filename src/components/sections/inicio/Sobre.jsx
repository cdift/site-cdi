import Pinguim from '../../common/Pinguim.jsx';
import { IMAGENS } from '../../../data/imagens.js';
import { MISSOES, SOBRE } from '../../../data/inicio.js';
import { MEMBROS } from '../../../data/membros.js';
import { CURSOS } from '../../../data/cursos.js';

/* Números contados dos próprios dados do site, não estimados. Sobem do zero
   quando aparecem (data-contar, ver hooks/useEntradas.js). */
const NUMEROS = [
  [CURSOS.length, 'cursos representados'],
  [MEMBROS.reduce((s, g) => s + g.pessoas.length, 0), 'membros no CDI'],
];

/* Quem é o CDI: o texto à esquerda com os dois números em tamanho de cartaz,
   a foto à direita com o Pingu espiando da borda e, embaixo, missão, visão e
   valores em três colunas (não são uma sequência, então sem numeração). */
export default function Sobre() {
  return (
    <section id="sobre" className="px-2 py-2 sm:px-4">
      <div className="mx-auto max-w-[1400px] rounded-[var(--raio-4)] bg-surface px-5 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <div className="flex flex-col gap-8">
            <h2 className="titulo max-w-[16ch] text-titulo-xl">
              Quem fala pelos alunos de tecnologia na FT
            </h2>
            <div className="flex max-w-[58ch] flex-col gap-4">
              {SOBRE.map((p) => (
                <p key={p.slice(0, 12)} className="text-corpo-lg text-muted">
                  {p}
                </p>
              ))}
            </div>
            <dl className="rev mt-2 grid grid-cols-2 gap-3">
              {NUMEROS.map(([n, t], k) => (
                <div
                  key={t}
                  className={`flex flex-col-reverse gap-2 rounded-[var(--raio-3)] p-5 ${k === 0 ? 'bg-accent-soft' : 'bg-sky-soft'}`}
                >
                  <dt className="max-w-[14ch] text-corpo-s text-muted">{t}</dt>
                  <dd
                    className="titulo text-[clamp(3.4rem,2rem+5vw,5.5rem)] leading-[0.9] tracking-[-0.04em] tabular-nums"
                    data-contar={n}
                  >
                    0
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rev relative self-start overflow-hidden rounded-[var(--raio-3)] lg:mt-6">
            <img
              src={IMAGENS.fotoEquipe}
              alt="Estudantes reunidos em um evento do CDI"
              loading="lazy"
              className="aspect-[5/4] w-full object-cover lg:aspect-[4/5]"
            />
            <Pinguim
              pose="espiando"
              alt="Pinguim do CDI espiando da borda da foto"
              className="absolute -right-px bottom-[12%] w-[84px]"
            />
          </div>
        </div>

        <dl className="mt-12 grid gap-x-10 gap-y-8 rounded-[var(--raio-3)] bg-bg p-6 sm:p-10 md:grid-cols-3">
          {MISSOES.map((m) => (
            <div key={m.titulo} className="flex flex-col gap-2">
              <dt className="titulo text-titulo-2">{m.titulo}</dt>
              <dd className="max-w-[40ch] text-muted">{m.texto}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
