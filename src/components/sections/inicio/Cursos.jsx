import Botao from '../../common/Botao.jsx';
import Secao from '../../common/Secao.jsx';
import Selo from '../../common/Selo.jsx';
import { CURSOS } from '../../../data/cursos.js';

/* Os três cursos, todos à vista e lado a lado nos dados: a sigla em tamanho
   de cartaz, o texto e, à direita, período, carga, duração e vagas. Em vez de
   abas e de uma tabela repetindo as mesmas informações, comparar é só olhar
   para as linhas. Sem ilustração de banco de imagem. */
export default function Cursos() {
  return (
    <Secao id="cursos" fundo="escuro" titulo="Três cursos de tecnologia na FT">
      <ul className="border-t border-white/20">
        {CURSOS.map((c, i) => (
          <li
            key={c.sigla}
            className="rev grid gap-x-12 gap-y-6 border-b border-white/20 py-9 sm:py-12 lg:grid-cols-[minmax(0,17rem)_minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start"
            style={{ '--i': i }}
          >
            <p
              className="titulo text-[clamp(3.4rem,1.6rem+5vw,6rem)] leading-[0.85] tracking-[-0.04em] text-sky"
              aria-hidden="true"
            >
              {c.sigla}
            </p>
            <div className="flex flex-col items-start gap-4">
              {c.selo && <Selo tipo="novo">{c.selo}</Selo>}
              <h3 className="titulo text-titulo-2 text-white">
                <span className="sr-only">{c.sigla}: </span>
                {c.nome}
              </h3>
              <p className="max-w-[58ch] text-on-dark/80">{c.texto}</p>
              <Botao variante="claro" href={c.link} className="mt-1">
                {c.botao}
              </Botao>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
              {c.info.map(([, chave, v]) => (
                <div key={chave} className="flex flex-col gap-1">
                  <dt className="rotulo !text-on-dark/65">
                    {chave.replace(':', '')}
                  </dt>
                  <dd className="font-mono text-titulo-3 font-medium text-white">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
