import { Link } from 'react-router-dom';
import Botao from '../../common/Botao.jsx';
import Icon from '../../common/Icon.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import { useAgora } from '../../../hooks/useAgora.js';
import {
  useCardapio,
  useCircular,
  useEventos,
  useProfessores,
} from '../../../hooks/useDados.js';
import { REFEICOES } from '../../../data/campus.js';
import { proximoCircular } from '../../../utils/circular.js';
import {
  formataEspera,
  refeicaoAtual,
  situacaoRefeicao,
} from '../../../utils/tempo.js';

/* Atalho com o estado de agora: cada peça leva a uma página e mostra, com os
   dados do dia, o que o aluno costuma ir ver. "tom" é a cor da peça. */
const TONS = {
  branco: 'bg-surface hover:bg-accent-soft',
  marinho: 'bg-dark text-white hover:bg-dark-2',
  azul: 'bg-accent-soft hover:bg-surface',
  cinza: 'bg-bg-2 hover:bg-surface',
};

function Atalho({ to, titulo, linha, detalhe, tom, i }) {
  return (
    <Link
      to={to}
      className={`rev group flex min-h-[124px] flex-col justify-between gap-4 rounded-[var(--raio-3)] p-4 transition-colors duration-[var(--dur-2)] sm:min-h-[148px] sm:gap-6 sm:p-5 ${TONS[tom]}`}
      style={{ '--i': i }}
    >
      <span className="flex items-start justify-between gap-2">
        <span className="titulo min-w-0 text-titulo-3 sm:text-titulo-2">
          {titulo}
        </span>
        <span
          className={`grid size-7 shrink-0 sm:size-9 place-items-center rounded-full transition-transform duration-[var(--dur-2)] ease-[var(--ease-saida)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${tom === 'marinho' ? 'bg-sky text-dark' : 'bg-fg text-white'}`}
        >
          <Icon name="arrow_outward" className="!text-[18px]" />
        </span>
      </span>
      <span className="flex flex-col gap-0.5">
        <span
          className={`font-mono text-corpo-s font-medium sm:text-corpo ${tom === 'marinho' ? 'text-sky' : 'text-fg'}`}
        >
          {linha}
        </span>
        {detalhe && (
          <span
            className={`text-corpo-s ${tom === 'marinho' ? 'text-on-dark/75' : 'text-muted'}`}
          >
            {detalhe}
          </span>
        )}
      </span>
    </Link>
  );
}

/* Abertura da página inicial: o título, o Pingu e, embaixo, quatro atalhos que
   já dizem como está o bandeco, o Circular, os eventos e os professores agora.
   Tudo calculado com os dados do site (nada fixo no texto). */
export default function Hero() {
  const agora = useAgora();
  const { dados: cardapio } = useCardapio();
  const { dados: viagens } = useCircular();
  const { dados: eventos } = useEventos();
  const { dados: professores } = useProfessores();

  const refeicao = refeicaoAtual(agora);
  const nome = refeicao === 'jantar' ? 'Jantar' : 'Almoço';
  const dados = REFEICOES.find((r) => r.nome === nome);
  const sit = situacaoRefeicao(dados.horario, agora);
  const hoje = cardapio.dias.find((d) => d.data === agora.iso)?.[refeicao];
  const linhaBandeco = {
    servindo: `${nome} até ${sit.fecha}`,
    antes: `${nome} abre às ${sit.abre}`,
    encerrado: 'Encerrado por hoje',
    fechado: 'Fechado no fim de semana',
  }[sit.estado];

  const p = proximoCircular(agora, viagens);
  const linhaCircular = p.viagem
    ? `Sai da FT às ${p.viagem.ft}`
    : p.semServico
      ? 'Não circula hoje'
      : 'Sem mais saídas hoje';

  return (
    <section className="px-2 pt-2 pb-2 sm:px-4">
      <div className="mx-auto grid max-w-[1400px] gap-2 lg:grid-cols-12">
        <div className="flex flex-col items-start gap-5 rounded-[var(--raio-4)] bg-surface p-5 pt-7 sm:gap-6 sm:p-10 lg:col-span-7 lg:py-14 lg:pr-8 lg:pl-16">
          <h1 className="titulo text-[clamp(2.3rem,1rem+3.9vw,4.4rem)] leading-[0.98] tracking-[-0.035em]">
            <span className="rev max-sm:inline sm:block" style={{ '--i': 0 }}>
              Cardápio, circular,
            </span>{' '}
            <span className="rev max-sm:inline sm:block" style={{ '--i': 1 }}>
              eventos e professores
            </span>{' '}
            <span className="rev max-sm:inline sm:block" style={{ '--i': 2 }}>
              da FT.
            </span>
          </h1>
          <p
            className="rev max-w-[50ch] text-corpo-lg text-muted"
            style={{ '--i': 3 }}
          >
            O CDI representa os alunos de BSI, TADS e IA. Aqui está o que a
            gente mais responde no corredor: o que tem no bandeco, quando passa
            o próximo ônibus e onde fica cada sala.
          </p>
          <div
            className="rev flex flex-wrap items-center gap-3"
            style={{ '--i': 4 }}
          >
            <Botao to="/guia">Guia do ingressante</Botao>
            <Botao variante="secundario" to="/campus" className="max-sm:hidden">
              Vida no campus
            </Botao>
          </div>
        </div>

        <div className="relative flex min-h-[220px] items-end justify-center overflow-hidden rounded-[var(--raio-4)] bg-sky max-lg:order-last lg:col-span-5 lg:min-h-0">
          <div
            aria-hidden="true"
            className="absolute -bottom-[38%] left-1/2 aspect-square w-[92%] -translate-x-1/2 rounded-full bg-white/45"
          />
          <Pinguim
            pose="notebook"
            animar={false}
            decorativo
            loading="eager"
            className="rev-pop relative w-[52%] max-w-[300px] lg:w-[72%] lg:max-w-[360px]"
            style={{ '--i': 3 }}
          />
        </div>

        <div className="grid grid-cols-2 gap-2 lg:col-span-12 lg:grid-cols-4">
          <Atalho
            i={5}
            to="/campus#cardapio"
            tom="branco"
            titulo="Bandeco"
            linha={linhaBandeco}
            detalhe={hoje ? hoje.padrao.principal : dados.valor}
          />
          <Atalho
            i={6}
            to="/campus#circular"
            tom="marinho"
            titulo="Circular"
            linha={linhaCircular}
            detalhe={
              p.viagem
                ? `${formataEspera(p.espera)} · ônibus ${p.viagem.onibus}`
                : 'Todos os horários'
            }
          />
          <Atalho
            i={7}
            to="/eventos"
            tom="azul"
            titulo="Eventos"
            linha={eventos[0] ? eventos[0].data : 'Nenhum marcado'}
            detalhe={
              eventos[0] ? eventos[0].nome : 'Os avisos saem no Instagram'
            }
          />
          <Atalho
            i={8}
            to="/professores"
            tom="cinza"
            titulo="Professores"
            linha={`${professores.length} docentes`}
            detalhe="Busca por área de pesquisa"
          />
        </div>
      </div>
    </section>
  );
}
