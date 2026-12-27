import { IMAGENS } from '../../data/imagens.js';

/* Abertura das páginas internas. "tom" muda a cor de cada página:
   'marinho' (padrão, como o hero da home), 'ciano' ou 'papel'. A logo do CDI
   entra como marca d'água nos tons de cor. "children" fica à direita (busca,
   o Pingu, um atalho) e "base" cola o conteúdo na borda de baixo. */
const TONS = {
  marinho: 'bg-dark text-on-dark',
  ciano: 'bg-sky text-dark',
  papel: 'bg-bg text-fg border-b border-line',
};

export default function CabecalhoPagina({
  titulo,
  texto,
  tom = 'marinho',
  base = false,
  children,
}) {
  const cor = tom === 'marinho';
  return (
    <section className={`relative overflow-hidden ${TONS[tom]}`}>
      {tom !== 'papel' && (
        <img
          src={cor ? IMAGENS.logoBranco : IMAGENS.logoAzul}
          alt=""
          aria-hidden="true"
          className={`pointer-events-none absolute -right-[6%] -bottom-[18%] w-[56%] max-w-[760px] rotate-6 select-none ${cor ? 'opacity-[0.05]' : 'opacity-[0.07]'}`}
        />
      )}
      <div
        className={`gutter relative mx-auto grid max-w-page gap-x-12 gap-y-8 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] ${base ? 'items-end pb-0' : 'items-end pb-12 sm:pb-16'}`}
      >
        <div
          className={`flex max-w-[780px] flex-col gap-5 ${base ? 'pb-12 sm:pb-16' : ''}`}
        >
          <h1
            className={`titulo text-titulo-pagina ${cor ? 'text-white' : ''}`}
          >
            {titulo}
          </h1>
          {texto && (
            <p
              className={`max-w-[54ch] text-corpo-lg ${cor ? 'text-on-dark/80' : tom === 'ciano' ? 'text-dark/85' : 'text-muted'}`}
            >
              {texto}
            </p>
          )}
        </div>
        {children && <div className="relative min-w-0">{children}</div>}
      </div>
    </section>
  );
}
