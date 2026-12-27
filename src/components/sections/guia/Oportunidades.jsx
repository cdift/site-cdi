import Botao from '../../common/Botao.jsx';
import Secao from '../../common/Secao.jsx';
import { OPORTUNIDADES } from '../../../data/guia.js';
import { IMAGENS } from '../../../data/imagens.js';

/* Intercâmbio e iniciação científica. */
export default function Oportunidades() {
  return (
    <Secao
      id="oportunidades"
      fundo="escuro"
      titulo="Intercâmbio e iniciação científica"
    >
      <div className="grid gap-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_220px]">
        {OPORTUNIDADES.map((o) => (
          <div
            key={o.titulo}
            className="flex flex-col gap-4 rounded-[var(--raio-3)] bg-dark-2 p-6 sm:p-8"
          >
            <h3 className="titulo text-titulo-2 text-white">{o.titulo}</h3>
            <p className="text-on-dark/80">{o.texto}</p>
            <Botao
              variante="link"
              href={o.link}
              className="self-start !text-white"
            >
              {o.rotulo}
            </Botao>
          </div>
        ))}
        <img
          src={IMAGENS.globo}
          alt=""
          loading="lazy"
          className="mx-auto hidden w-full max-w-[220px] opacity-90 lg:block"
        />
      </div>
    </Secao>
  );
}
