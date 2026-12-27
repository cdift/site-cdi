import Botao from '../../common/Botao.jsx';
import { IMAGENS } from '../../../data/imagens.js';
import { LUGARES } from '../../../data/inicio.js';

/* Fotos de visitas e integrações em uma colagem de tamanhos diferentes
   (no celular, uma fileira que rola para o lado, com encaixe). Parada de
   propósito: a foto é o conteúdo, não precisa correr sozinha. */
const FOTOS = [...IMAGENS.visitas, ...IMAGENS.realizados['Integrações']].slice(
  0,
  4
);

/* Posição de cada foto na grade de 6 colunas do desktop. */
const LUGAR = [
  'lg:col-span-3 lg:row-span-2',
  'lg:col-span-3',
  'lg:col-span-2',
  'lg:col-span-1',
];

export default function Visitas() {
  return (
    <section
      id="visitas"
      aria-labelledby="visitas-titulo"
      className="py-16 sm:py-24"
    >
      <div className="coluna">
        <header className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[760px] flex-col gap-4">
            <h2 id="visitas-titulo" className="titulo text-titulo-xl">
              O que a gente já fez
            </h2>
            <p className="max-w-[56ch] text-corpo-lg text-muted">
              Integrações, workshops e visitas técnicas a{' '}
              {LUGARES.join(', ').replace(/, ([^,]*)$/, ' e $1')}.
            </p>
          </div>
          <Botao variante="link" to="/eventos">
            Ver eventos realizados
          </Botao>
        </header>
        <ul className="-mx-7 flex scroll-px-7 snap-x snap-mandatory gap-3 overflow-x-auto px-7 pb-2 sm:-mx-14 sm:scroll-px-14 sm:px-14 lg:mx-0 lg:grid lg:auto-rows-[200px] lg:grid-cols-6 lg:gap-4 lg:overflow-visible lg:px-0">
          {FOTOS.map((src, k) => (
            <li
              key={src}
              className={`h-[260px] w-[78%] shrink-0 snap-center overflow-hidden rounded-[var(--raio-3)] sm:w-[46%] lg:h-auto lg:w-auto ${LUGAR[k]}`}
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="foto h-full w-full rounded-[var(--raio-3)] object-cover"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
