import Botao from '../components/common/Botao.jsx';
import CabecalhoPagina from '../components/common/CabecalhoPagina.jsx';
import EventosRealizados from '../components/sections/eventos/EventosRealizados.jsx';
import ProximosEventos from '../components/sections/eventos/ProximosEventos.jsx';
import { TEXTO_EVENTOS } from '../data/eventos.js';
import { LINKS } from '../data/links.js';

export default function Eventos() {
  return (
    <>
      <CabecalhoPagina
        tom="ciano"
        titulo="O que o CDI organiza"
        texto={TEXTO_EVENTOS}
      >
        <div className="flex max-w-[44ch] flex-col items-start gap-3 rounded-[var(--raio-3)] bg-surface p-6">
          <p className="titulo text-titulo-3">Tem uma ideia de evento?</p>
          <p className="text-corpo-s text-muted">
            Palestra, workshop ou visita técnica: mande pelo Instagram ou pelo
            e-mail no rodapé.
          </p>
          <Botao variante="primario" href={LINKS.instagram}>
            Falar no Instagram
          </Botao>
        </div>
      </CabecalhoPagina>
      <ProximosEventos />
      <EventosRealizados />
    </>
  );
}
