import { REFEICOES } from '../data/campus.js';
import { ehFimDeSemana, refeicaoAtual, situacaoRefeicao } from './tempo.js';

/* A refeição da vez no Campus I, com situação e prato coerentes entre si.
   - fim de semana: estado "fechado" e sem prato (o cardápio desses dias é o
     do Campus II);
   - dia útil sem cardápio publicado (recesso, feriado, atraso da Prefeitura):
     estado "semcardapio", para nunca dizer "servindo" sem ter o que servir. */
export function bandecoAgora(agora, cardapio) {
  const refeicao = refeicaoAtual(agora);
  const nome = refeicao === 'jantar' ? 'Jantar' : 'Almoço';
  const dados = REFEICOES.find((r) => r.nome === nome);
  const fds = ehFimDeSemana(agora);
  const menu = fds
    ? undefined
    : cardapio.dias.find((d) => d.data === agora.iso)?.[refeicao];
  const situacao =
    !fds && !menu
      ? { estado: 'semcardapio' }
      : situacaoRefeicao(dados.horario, agora);
  return { nome, dados, menu, situacao };
}
