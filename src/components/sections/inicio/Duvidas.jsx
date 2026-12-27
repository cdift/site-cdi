import Acordeao from '../../common/Acordeao.jsx';
import Botao from '../../common/Botao.jsx';
import Pinguim from '../../common/Pinguim.jsx';
import { FAQ } from '../../../data/faq.js';

/* As quatro perguntas que mais chegam (bandeco, Intercamp, Circular, Wi-Fi),
   com o Pingu em dúvida e o atalho para o guia completo. */
const PERGUNTAS = FAQ.filter((f) =>
  /bandeco|Barão Geraldo|ônibus entre|Wi-Fi/.test(f.p)
);

export default function Duvidas() {
  const itens = PERGUNTAS.map((f) => ({
    titulo: f.p,
    conteudo: (
      <>
        <p className="text-muted">{f.r}</p>
        {f.link && (
          <Botao variante="link" href={f.link} className="self-start">
            {f.rotulo}
          </Botao>
        )}
      </>
    ),
  }));
  return (
    <section id="duvidas" className="px-2 py-2 sm:px-4">
      <div className="mx-auto grid max-w-[1400px] gap-10 rounded-[var(--raio-4)] bg-bg-2 px-5 py-12 sm:px-10 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-start lg:gap-16 lg:px-14 lg:py-20">
        <header className="flex flex-col items-start gap-4">
          <h2 className="titulo max-w-[14ch] text-titulo-xl">
            As perguntas que mais chegam no corredor
          </h2>
          <p className="max-w-[36ch] text-muted">
            O guia completo tem mapa do campus, grupos de WhatsApp, horas de
            extensão e oportunidades.
          </p>
          <Botao variante="secundario" to="/guia">
            Abrir o guia completo
          </Botao>
          <Pinguim
            pose="duvida"
            largura={170}
            alt="Pinguim do CDI com uma dúvida"
            className="mt-6 max-lg:!hidden"
          />
        </header>
        <div>
          <Acordeao id="duvidas" itens={itens} inicial={0} />
        </div>
      </div>
    </section>
  );
}
