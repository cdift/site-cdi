# Direção visual · site todo (versão clara e moderna)

Objetivo: manter o visual claro, jovem e amigável da primeira versão, com o
mesmo design system (azul, ciano, marinho, laranja, Overpass, o Pingu), mas
sem as marcas de "template". A primeira coisa que se vê é o que o aluno
procura AGORA, com os dados do dia, e não uma frase de efeito.

## Cor (tokens de `colors.css`, nada novo)
- **Papel** (`--bg`) é o fundo da página; **branco** (`--surface`) são as peças.
- **Azul** (`--accent`) é a ação: botões, item ativo do menu. Links de texto
  usam `--accent-hover` (#1f55c4) para passar AA também sobre as cores claras.
- **Azul-claro** e **ciano-claro** (`--accent-soft`, `--sky-soft`) pintam
  painéis e peças de destaque; **ciano** (`--sky`) é o fundo do Pingu.
- **Marinho** (`--dark`) só no que é "ao vivo" (Circular) e no rodapé. Seção
  nunca é um painel marinho, para não encostar no rodapé. **Laranja**: só
  para "agora".

## Forma
- Peças **chapadas**: cor sólida ou borda de 1px, sem sombra cinza em tudo.
- Raios: `--raio-3` (1.75rem) nas peças, `--raio-4` (2.25rem) nos painéis de
  seção, pílula nos botões, menu, abas e filtros. Foto dentro de peça com
  margem usa 0.75rem (raio de fora menos a margem).
- Fotos levam a classe `.foto` (contorno de 1px, preto a 10%).
- Seções de destaque são **painéis** com margem lateral (`Secao fundo="azul" |
  "ciano" | "faixa" | "branco"`), não faixas de ponta a ponta. As aberturas de
  página (`CabecalhoPagina tom=...`) também são painéis.
- Cabeçalho e barra inferior do celular são pílulas brancas flutuantes; o
  item ativo é uma pílula azul-clara que desliza (menu) ou aparece (barra).
- Blocos de tamanhos diferentes (bento) em vez de três cards iguais: hero,
  "Hoje no campus", números do Sobre, cursos.

## Alinhamento
- **Uma só margem esquerda**: 28px no celular, 56px no tablet, 80px em 1360px.
  Seção solta usa `.coluna`; miolo de painel usa `.miolo`. Não criar outro
  contêiner com padding próprio.
- O cabeçalho tem a mesma largura dos painéis (1400px).

## Tipografia
- Overpass 800, títulos grandes e apertados (tracking -0.03em), em caixa
  normal, sem destacar uma palavra só.
- Três degraus: página (`text-titulo-pagina` e o hero) > seção
  (`text-titulo-xl`, até 3.25rem) > peça (`text-titulo-1/2/3`). Nome de
  professor é peça pequena (`text-titulo-3`).
- Overpass Mono só para dados (horário, preço, data, número, selo de estado).
- Rótulo dentro de card usa `.rotulo` (caixa normal, sem espaçamento). Nada em
  caixa alta.

## Conteúdo e imagens
- O hero mostra Bandeco, Circular, Eventos e Professores com o estado de
  agora, calculado dos dados do site (nada fixo no texto, nada inventado).
- Ilustrações genéricas dos cursos saíram: cada curso usa uma pose do Pingu.
- Fotos reais nas seções de visitas e eventos, paradas.

## Movimento
- Um momento só: o hero entra uma vez. **Nada entra ao rolar** e nenhum número
  conta do zero. Abas, acordeão, hover, toque e a pílula do menu respondem a
  uma ação.
- Hover só onde há mouse (`@media (hover: hover)`; o `hover:` do Tailwind 4 já
  faz isso). Botões e filtros cedem ao toque (`scale: 0.96`).
- "Reduzir movimento": `cdi-motion.css`, `useEntradas`, GSAP via
  `semMovimento()` e a rolagem de `utils/rolagem.js`.

## Celular
- Os quatro atalhos ao vivo vêm antes do Pingu, em 2×2. "Vida no campus" sai do
  hero (a barra inferior já leva lá).
- Áreas de toque de 44px (abas, filtros, links, rodapé, menu, lista de setores
  do mapa). Sem rolagem horizontal de 375px a 1360px.
- Mapa do Guia fica preso no topo enquanto a lista rola; os pontos têm área de
  toque de 24px (a lista é o caminho de 44px).
- `--topo` diz quanto o cabeçalho ocupa: o índice e o mapa presos se ajustam.
- Elementos só do desktop usam `max-lg:!hidden` (a classe `.pg` do Pingu
  define `display` fora das camadas do Tailwind e vence `hidden`).

## Não usar
Balão de fala decorativo, selo giratório, sublinhado à mão, chips flutuantes,
faixa de fotos que corre, ilustração de banco de imagem, card com sombra
cinza em tudo, três cards iguais, painel marinho em todo lugar.
