/* Bloco de conteúdo das páginas: título grande à esquerda, texto curto e uma
   ação opcional, seguidos do conteúdo. O título não anima (só o que importa
   da seção entra ao rolar). "fundo" dá o ritmo da página:
   'papel' (padrão), 'branco', 'faixa' (cinza-claro), 'escuro' (marinho) ou
   'ciano' (a cor forte de uma seção por página). */
const FUNDOS = {
  papel: '',
  branco: 'bg-surface',
  faixa: 'bg-bg-2',
  escuro: 'bg-dark text-on-dark',
  ciano: 'bg-sky text-dark',
};
const TEXTO = {
  escuro: 'text-on-dark/80',
  ciano: 'text-dark/80',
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
  return (
    <section id={id} className={`${FUNDOS[fundo]} ${className}`}>
      <div className="gutter mx-auto max-w-page py-16 sm:py-24">
        {titulo && (
          <header className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between md:gap-12">
            <div className="flex max-w-[760px] flex-col gap-4">
              <h2 className="titulo text-titulo-xl">{titulo}</h2>
              {descricao && (
                <p className={`max-w-[56ch] text-corpo-lg ${TEXTO[fundo] ?? 'text-muted'}`}>
                  {descricao}
                </p>
              )}
            </div>
            {acao && <div className="shrink-0">{acao}</div>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
