import { useState } from 'react';
import Abas from '../../common/Abas.jsx';
import Botao from '../../common/Botao.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import Secao from '../../common/Secao.jsx';
import Selo from '../../common/Selo.jsx';
import { CURSOS } from '../../../data/cursos.js';

/* Uma pose do Pingu para cada curso, no lugar das ilustrações de banco de
   imagem: quem programa lê e testa (BSI), quem desenvolve usa o notebook
   (TADS), quem trabalha com dados tem ideias (IA). */
const POSES = { BSI: 'lendo', TADS: 'notebook', IA: 'ideia' };

/* Os três cursos em abas (um de cada vez) e, embaixo, o comparativo com
   período, carga, duração e vagas lado a lado. */
const LINHAS = ['Período:', 'Carga horária:', 'Integralização:', 'Vagas:'];
const valor = (curso, chave) => curso.info.find(([, k]) => k === chave)?.[2];

export default function Cursos() {
  const [sigla, setSigla] = useState(CURSOS[0].sigla);
  const c = CURSOS.find((x) => x.sigla === sigla);
  return (
    <Secao
      id="cursos"
      fundo="azul"
      titulo="Três cursos de tecnologia na FT"
      acao={
        <Abas
          id="curso"
          rotulo="Curso"
          valor={sigla}
          onChange={setSigla}
          opcoes={CURSOS.map((x) => ({ valor: x.sigla, rotulo: x.sigla }))}
        />
      }
    >
      <article
        key={c.sigla}
        role="tabpanel"
        aria-labelledby={`curso-${c.sigla}`}
        className="grid gap-2 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] animate__animated animate__fadeIn animate__faster"
      >
        <div className="flex flex-col items-start gap-5 rounded-[var(--raio-3)] bg-surface p-6 sm:p-10">
          {c.selo && <Selo tipo="novo">{c.selo}</Selo>}
          <h3 className="titulo text-titulo-1">{c.nome}</h3>
          <p className="max-w-[60ch] text-corpo-lg text-muted">{c.texto}</p>
          <dl className="grid w-full grid-cols-2 gap-2 sm:grid-cols-4">
            {c.info.map(([, chave, v]) => (
              <div
                key={chave}
                className="flex flex-col gap-1 rounded-[var(--raio-1)] bg-bg p-3"
              >
                <dt className="text-legenda text-muted">
                  {chave.replace(':', '')}
                </dt>
                <dd className="font-mono text-corpo font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <Botao href={c.link}>{c.botao}</Botao>
        </div>
        <div
          aria-hidden="true"
          className="relative flex min-h-[260px] items-end justify-center overflow-hidden rounded-[var(--raio-3)] bg-sky"
        >
          <div className="absolute -bottom-[30%] left-1/2 aspect-square w-[90%] -translate-x-1/2 rounded-full bg-white/45" />
          <Pinguim
            pose={POSES[c.sigla]}
            animar={false}
            decorativo
            className="relative w-[58%] max-w-[300px]"
          />
        </div>
      </article>

      <div className="-mx-3 mt-2 overflow-x-auto rounded-[var(--raio-3)] sm:mx-0">
        <table className="tabela-dados sm:min-w-[560px] !rounded-none !border-0">
          <caption className="sr-only">Comparativo dos cursos</caption>
          <thead>
            <tr>
              <td className="w-[22%]" />
              {CURSOS.map((x) => (
                <th key={x.sigla} scope="col">
                  {x.sigla}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {LINHAS.map((l) => (
              <tr key={l}>
                <th scope="row">{l.replace(':', '')}</th>
                {CURSOS.map((x) => (
                  <td key={x.sigla}>{valor(x, l)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Secao>
  );
}
