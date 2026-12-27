import Botao from '../../common/Botao.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import Secao from '../../common/Secao.jsx';
import Selo from '../../common/Selo.jsx';
import { AREAS } from '../../../data/membros.js';
import { LINKS } from '../../../data/links.js';

/* As áreas do CDI e, ao lado, o card escuro do processo seletivo com o Pingu
   fazendo joinha e o botão de bloco (a ação principal desta seção). */
export default function FacaParte() {
  return (
    <Secao
      id="faca-parte"
      fundo="ciano"
      titulo="Sete áreas, uma delas é a sua"
      descricao="O CDI é feito por alunos. Veja o que cada área faz e escolha onde você mais combina."
    >
      <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        <ul className="grid content-start gap-2 sm:grid-cols-2">
          {AREAS.map((a) => (
            <li key={a.area} className="rounded-[var(--raio-3)] bg-surface p-5">
              <h3 className="titulo text-titulo-3">{a.area}</h3>
              <p className="mt-1 text-corpo-s text-muted">{a.texto}</p>
            </li>
          ))}
        </ul>
        <aside
          className="rev-pop relative mt-[60px] flex flex-col items-start gap-4 self-start rounded-[var(--raio-3)] bg-dark p-7 pt-[104px] text-on-dark lg:sticky lg:top-24 lg:mt-[70px]"
          style={{ '--i': 2 }}
        >
          <Pinguim
            pose="joinha"
            alt="Pinguim do CDI fazendo joinha"
            className="absolute -top-[62px] right-[22px] w-[140px]"
          />
          <Selo className="!bg-dark-2 !text-on-dark">
            Inscrições no começo do semestre
          </Selo>
          <h3 className="titulo text-titulo-3 text-white">Processo seletivo</h3>
          <p className="text-corpo-s text-on-dark/80">
            As inscrições abrem no começo do semestre e são anunciadas no
            Instagram. Ative as notificações para não perder.
          </p>
          <Botao variante="bloco-claro" href={LINKS.instagram}>
            Seguir @cdi.unicamp
          </Botao>
        </aside>
      </div>
    </Secao>
  );
}
