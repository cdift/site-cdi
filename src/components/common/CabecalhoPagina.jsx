/* Abertura das páginas internas: um painel colorido com o título grande à
   esquerda e, à direita, algo próprio da página (busca, o Pingu, um atalho).
   "tom" escolhe a cor do painel: 'ciano', 'azul' ou 'papel' (cinza-claro).
   "base" cola o que está à direita na borda de baixo (para o Pingu). */
const TONS = {
  ciano: 'bg-sky-soft',
  azul: 'bg-accent-soft',
  papel: 'bg-bg-2',
};

export default function CabecalhoPagina({
  titulo,
  texto,
  tom = 'ciano',
  base = false,
  children,
}) {
  return (
    <section className="px-2 pt-2 sm:px-4">
      <div
        className={`mx-auto max-w-[1400px] overflow-hidden rounded-[var(--raio-4)] ${TONS[tom]}`}
      >
        <div
          className={`mx-auto grid max-w-page gap-x-12 gap-y-8 px-5 pt-12 sm:px-10 sm:pt-16 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:px-14 ${base ? 'items-end pb-0' : 'items-end pb-12 sm:pb-16'}`}
        >
          <div
            className={`flex max-w-[780px] flex-col gap-5 ${base ? 'pb-12 sm:pb-16' : ''}`}
          >
            <h1 className="titulo text-titulo-pagina">{titulo}</h1>
            {texto && (
              <p className="max-w-[54ch] text-corpo-lg text-fg/75">{texto}</p>
            )}
          </div>
          {children && <div className="min-w-0">{children}</div>}
        </div>
      </div>
    </section>
  );
}
