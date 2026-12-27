import Icon from '../../common/Icon.jsx';
import Secao from '../../common/Secao.jsx';
import SetaLonga from '../../common/SetaLonga.jsx';
import { SERVICOS } from '../../../data/guia.js';

/* Serviços que o aluno usa no dia a dia. O card inteiro é o link. */
export default function Servicos() {
  return (
    <Secao
      id="servicos"
      fundo="branco"
      titulo="Links que você vai usar o semestre todo"
    >
      <ul className="grid gap-x-12 lg:grid-cols-2">
        {SERVICOS.map((s) => (
          <li key={s.titulo} className="border-t border-line">
            <a
              href={s.link}
              target="_blank"
              rel="noopener"
              className="group grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-6 transition-colors duration-[var(--dur-2)] hover:bg-bg sm:px-3"
            >
              <Icon name={s.icone} className="mt-1 text-accent" />
              <span className="flex flex-col gap-2">
                <h3 className="titulo text-titulo-2 leading-[1.1]">
                  {s.titulo}
                </h3>
                <span className="text-corpo-s text-muted">{s.texto}</span>
                <span className="link-seta mt-1 self-start">
                  <span className="link-texto">{s.rotulo}</span>
                  <SetaLonga />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Secao>
  );
}
