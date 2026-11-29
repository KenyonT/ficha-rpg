import type { Ficha, Id } from '../types'

type Props = {
  fichas: Ficha[]
  onNova: () => void
  onAbrir: (id: Id) => void
}

export default function Lista({ fichas, onNova, onAbrir }: Props) {
  if (fichas.length === 0) {
    return (
      <section className="vazio">
        <h1>Nenhuma ficha ainda</h1>
        <p>Crie seu primeiro personagem: escolha um nome, uma classe e distribua 10 pontos entre os atributos.</p>
        <button className="btn btn-principal" onClick={onNova}>
          Criar primeira ficha
        </button>
      </section>
    )
  }

  return (
    <section>
      <div className="topo-lista">
        <h1>Minhas fichas</h1>
        <button className="btn btn-principal" onClick={onNova}>
          + Nova ficha
        </button>
      </div>

      <ul className="lista">
        {fichas.map((ficha) => (
          <li key={ficha.id}>
            <button className="item" onClick={() => onAbrir(ficha.id)}>
              <strong>{ficha.nome}</strong>
              <span>{ficha.classe}</span>
              <small>
                FOR {ficha.atributos.forca} · AGI {ficha.atributos.agilidade} · INT {ficha.atributos.intelecto} · VIG{' '}
                {ficha.atributos.vigor}
              </small>
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}