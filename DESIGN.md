# Direção visual · site todo

Objetivo: tirar o ar de "template" e usar o que é próprio do CDI (o Pingu, a
logo, o marinho e o ciano), com cada página e cada seção tendo o seu ritmo.

## Cor
- **Marinho** (`--marinho`, corpo do Pingu): cor forte. Hero, aberturas de
  página (Guia, Campus), Cursos, Oportunidades, fotos dos eventos, rodapé e
  barra inferior do celular.
- **Ciano** (`--ciano`): único acento sobre o escuro (siglas, números, ponto
  ativo da barra). Como fundo inteiro, só em UMA seção por página: "Faça
  parte" na home e a abertura de Eventos.
- **Laranja**: só para "agora" (servindo, próximo ônibus, ponto vivo).
- **Papel / branco / faixa**: fundos claros alternados (`bg-bg`,
  `bg-surface`, `bg-bg-2`) para dar respiro entre os blocos fortes.
- Links de texto usam `--accent-hover` (#1f55c4) para passar AA também sobre
  papel e faixa. Foco visível: ciano sobre marinho, marinho sobre ciano.

## Tipografia
- Overpass 800. Títulos de seção em `text-titulo-xl`, aberturas de página em
  `text-titulo-pagina` (até 5rem), `tracking -0.03em`, linha curta.
- Overpass Mono para dados (horários, preços, datas, números) e para rótulos
  em caixa alta só dentro de componentes (`.rotulo`). Nada de rótulo em cima
  de todo título.
- Números como cartaz (Sobre) e siglas dos cursos em tamanho grande.

## Estrutura (e por que)
- Listas de itens parecidos viram **linhas com filete** (Cursos, Eventos,
  Serviços, Professores, Membros, Áreas), não grades de cards iguais.
- Numeração só onde existe sequência. Missão/visão/valores e as áreas do CDI
  não são sequência, então não levam 01/02/03. O índice do hero é a exceção:
  é uma ordem de uso (o que mais se procura primeiro).
- Cards com borda ficam para o que é "objeto": o tíquete do bandeco e o
  cardápio. Um destaque escuro por área (Circular na home, próxima saída no
  Campus).
- Ritmo da home: marinho → papel → branco → marinho → papel → faixa →
  ciano → papel → marinho (rodapé).

## Identidade
- A logo do CDI é marca d'água (5%) no hero, nas aberturas de página e no
  rodapé. O Pingu aparece grande e apoiado na base (hero, Guia, Campus) ou
  parado sobre a borda (rodapé). Ilustrações genéricas de curso saíram.

## Movimento
- Um momento por tela: o hero entra linha a linha; abaixo, só o conteúdo
  principal de cada seção entra ao rolar (`.rev`), sem animar todo título.
  Tudo termina visível sem JS e com "reduzir movimento".
- Sem loops que correm sozinhos (faixa de fotos, Pingu correndo, selo
  giratório). Movimento que responde a ação (abas, acordeão, hover) continua.
- Só `transform`/`opacity`. Curvas: `--ease-saida` (padrão), `--ease-mola`
  (o que "pula").

## Celular
- Áreas de toque de 44px (abas, filtros, links de texto, rodapé).
- Barra inferior marinho, 12px, ativo em ciano. Sem rolagem horizontal
  (conferido de 375px a 1360px).
- Elementos só do desktop usam `max-lg:!hidden` (a classe `.pg` do Pingu
  define `display` fora das camadas do Tailwind e vence `hidden`).

## Não usar
Balões de fala decorativos, selos giratórios, sublinhado desenhado à mão,
chips flutuantes, faixa de fotos que corre, ilustrações de banco de imagem,
cards todos iguais empilhados, sombra em tudo.
