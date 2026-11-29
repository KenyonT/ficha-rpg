import { useState } from 'react'
import type { Ficha } from '../types'
import { ATRIBUTOS } from '../regras'
import CartaoFicha from './CartaoFicha'

type Props = {
  ficha: Ficha
  onVoltar: () => void
  onEditar: () => void
  onExcluir: () => void
}

export default function VerFicha({ ficha, onVoltar, onEditar, onExcluir }: Props) {
  const [confirmando, setConfirmando] = useState(false)

  return (
    <section className="ver">
      <button className="link nao-imprimir" onClick={onVoltar}>
        ← Voltar para a lista
      </button>

      <CartaoFicha
        nome={ficha.nome}
        classe={ficha.classe}
        valores={ATRIBUTOS.map((a) => ({ nome: a.nome, valor: ficha.atributos[a.chave] }))}
      />

      <div className="botoes nao-imprimir">
        <button className="btn btn-principal" onClick={onEditar}>
          Editar
        </button>
        <button className="btn" onClick={() => window.print()}>
          Exportar PDF
        </button>
        <button className="btn btn-perigo" onClick={() => setConfirmando(true)}>
          Excluir
        </button>
      </div>

      {confirmando && (
        <div className="confirmar nao-imprimir">
          <p>Tem certeza que quer excluir {ficha.nome}?</p>
          <button className="btn btn-perigo" onClick={onExcluir}>
            Sim, excluir
          </button>
          <button className="btn" onClick={() => setConfirmando(false)}>
            Cancelar
          </button>
        </div>
      )}
    </section>
  )
}