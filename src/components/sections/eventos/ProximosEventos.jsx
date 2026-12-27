import Botao from '../../common/Botao.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import Secao from '../../common/Secao.jsx';
import { useEventos } from '../../../hooks/useDados.js';
import { LINKS } from '../../../data/links.js';

/* Um evento futuro: arte à esquerda, data e local em destaque, nome grande e
   a inscrição. Em linhas, uma embaixo da outra (e não em cards iguais), porque
   cada evento tem o seu texto e a sua arte. */
function LinhaEvento({ evento: ev, indice }) {
  return (
    <li className="rev mb-2 grid gap-6 rounded-[var(--raio-3)] bg-surface p-4 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-10 md:p-5">
      <img
        src={ev.imagem}
        alt={`Arte de ${ev.nome}`}
        className="aspect-[16/10] w-full rounded-[var(--raio-2)] bg-avatar object-cover"
      />
      <div className="flex flex-col items-start gap-4 p-2 md:py-6 md:pr-6">
        <dl className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-corpo-s text-accent-hover">
          <div>
            <dt className="sr-only">Data</dt>
            <dd>{ev.data}</dd>
          </div>
          <div>
            <dt className="sr-only">Local</dt>
            <dd>{ev.local}</dd>
          </div>
        </dl>
        <h3 className="titulo text-titulo-1">{ev.nome}</h3>
        <p className="max-w-[56ch] text-muted">{ev.descricao}</p>
        <Botao id={`inscricao-${indice}`} href={ev.link} className="mt-2">
          Inscrever-se
        </Botao>
      </div>
    </li>
  );
}

/* Próximos eventos (vêm da API quando configurada). */
export default function ProximosEventos() {
  const { dados: proximos } = useEventos();
  return (
    <Secao id="proximos" titulo="Próximos eventos">
      {proximos.length === 0 ? (
        <div className="rev flex flex-col items-start gap-6 rounded-[var(--raio-4)] bg-sky-soft p-8 sm:flex-row sm:items-center sm:gap-10 sm:p-12">
          <Pinguim
            pose="dormindo"
            largura={220}
            decorativo
            className="shrink-0"
          />
          <div className="flex max-w-[52ch] flex-col items-start gap-3">
            <h3 className="titulo text-titulo-1">
              Nenhum evento marcado por enquanto
            </h3>
            <p className="text-muted">
              Quando o CDI anunciar o próximo, ele aparece aqui com data, local
              e link de inscrição. Os anúncios saem primeiro no Instagram.
            </p>
            <Botao variante="link" href={LINKS.instagram}>
              Ver o Instagram do CDI
            </Botao>
          </div>
        </div>
      ) : (
        <ul>
          {proximos.map((ev, k) => (
            <LinhaEvento key={ev.id ?? k} evento={ev} indice={k} />
          ))}
        </ul>
      )}
    </Secao>
  );
}
