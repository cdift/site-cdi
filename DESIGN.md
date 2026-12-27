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
- **Marinho** (`--dark`) em no máximo UMA peça por tela (o Circular, que é
  "ao vivo", e o rodapé). **Laranja**: só para "agora".

## Forma
- Peças **chapadas**: cor sólida ou borda de 1px, sem sombra cinza em tudo.
- Raios: `--raio-3` (1.75rem) nas peças, `--raio-4` (2.25rem) nos painéis de
  seção, pílula nos botões e no menu.
- Seções de destaque são **painéis** com margem lateral (`Secao fundo="azul" |
  "ciano" | "faixa" | "branco" | "escuro"`), não faixas de ponta a ponta. As
  aberturas de página (`CabecalhoPagina tom=...`) também são painéis.
- Cabeçalho e barra inferior do celular são pílulas brancas flutuantes; o
  item ativo é uma pílula azul-clara que desliza (menu) ou aparece (barra).
- Blocos de tamanhos diferentes (bento) em vez de três cards iguais: hero,
  "Hoje no campus", números do Sobre, cursos.

## Tipografia
- Overpass 800, títulos grandes e apertados (`text-titulo-xl`,
  `text-titulo-pagina`, tracking -0.03em), em caixa normal, sem destacar uma
  palavra só. Overpass Mono para dados (horário, preço, data, número).
- Sem rótulo em caixa alta em cima dos títulos.

## Conteúdo e imagens
- O hero mostra Bandeco, Circular, Eventos e Professores com o estado de
  agora, calculado dos dados do site (nada fixo no texto, nada inventado).
- Ilustrações genéricas dos cursos saíram: cada curso usa uma pose do Pingu.
- Fotos reais nas seções de visitas e eventos, paradas.

## Movimento
- Um momento por tela: o hero entra uma vez. Abas, acordeão, hover e a
  pílula do menu respondem a uma ação. Nada corre ou gira sozinho. Tudo
  respeita "reduzir movimento" (`cdi-motion.css`, `useEntradas`).

## Celular
- Áreas de toque de 44px (abas, filtros, links, rodapé, menu e lista de setores
  do mapa). Sem rolagem horizontal de 375px a 1360px.
- Elementos só do desktop usam `max-lg:!hidden` (a classe `.pg` do Pingu
  define `display` fora das camadas do Tailwind e vence `hidden`).

## Não usar
Balão de fala decorativo, selo giratório, sublinhado à mão, chips flutuantes,
faixa de fotos que corre, ilustração de banco de imagem, card com sombra
cinza em tudo, três cards iguais, painel marinho em todo lugar.
