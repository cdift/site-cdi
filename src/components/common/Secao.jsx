/* Bloco de conteúdo das páginas: título à esquerda, texto curto e uma ação
   opcional, seguidos do conteúdo. "fundo" dá o ritmo da página:
   - 'papel' (padrão): sem painel, direto no fundo da página;
   - os demais viram um PAINEL com margem lateral e cantos grandes:
     'branco', 'faixa' (cinza-claro), 'azul' (azul-claro), 'ciano'
     (ciano-claro) e 'escuro' (marinho, no máximo um por tela). */
const PAINEIS = {
  branco: 'bg-surface',
  faixa: 'bg-bg-2',
  azul: 'bg-accent-soft',
  ciano: 'bg-sky-soft',
  escuro: 'bg-dark text-on-dark',
};

export default function Secao({
  id,
  titulo,
  descricao,
  acao,
  fundo = 'papel',
  className = '',
  children,
}) {
  const painel = PAINEIS[fundo];
  const miolo = (
    <div
      className={`mx-auto max-w-page ${painel ? 'px-5 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20' : 'gutter py-14 sm:py-20'}`}
    >
      {titulo && (
        <header className="mb-9 flex flex-col gap-5 sm:mb-12 md:flex-row md:items-end md:justify-between md:gap-12">
          <div className="flex max-w-[760px] flex-col gap-3">
            <h2 className="titulo text-titulo-xl">{titulo}</h2>
            {descricao && (
              <p
                className={`max-w-[56ch] text-corpo-lg ${fundo === 'escuro' ? 'text-on-dark/80' : 'text-muted'}`}
              >
                {descricao}
              </p>
            )}
          </div>
          {acao && <div className="shrink-0">{acao}</div>}
        </header>
      )}
      {children}
    </div>
  );
  return (
    <section
      id={id}
      className={`${painel ? 'px-2 py-2 sm:px-4' : ''} ${className}`}
    >
      {painel ? (
        <div
          className={`mx-auto max-w-[1400px] rounded-[var(--raio-4)] ${painel}`}
        >
          {miolo}
        </div>
      ) : (
        miolo
      )}
    </section>
  );
}
