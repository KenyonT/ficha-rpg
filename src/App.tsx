import { useEffect, useState } from 'react'
import type { Ficha, Id } from './types'
import { carregarFichas, salvarFichas } from './storage'
import Lista from './components/Lista'
import Formulario from './components/Formulario'
import VerFicha from './components/VerFicha'

type Tela =
  | { tipo: 'lista' }
  | { tipo: 'nova' }
  | { tipo: 'editar'; id: Id }
  | { tipo: 'ver'; id: Id }

export default function App() {
  const [fichas, setFichas] = useState<Ficha[]>(carregarFichas)
  const [tela, setTela] = useState<Tela>({ tipo: 'lista' })
  const [mensagem, setMensagem] = useState('')

  // sempre que a lista muda, grava no localStorage
  useEffect(() => {
    salvarFichas(fichas)
  }, [fichas])

  function salvar(ficha: Ficha) {
    const existe = fichas.some((f) => f.id === ficha.id)
    if (existe) {
      setFichas(fichas.map((f) => (f.id === ficha.id ? ficha : f)))
      setMensagem('Ficha atualizada!')
    } else {
      setFichas([...fichas, ficha])
      setMensagem('Ficha criada!')
    }
    setTela({ tipo: 'ver', id: ficha.id })
  }

  function excluir(id: Id) {
    setFichas(fichas.filter((f) => f.id !== id))
    setMensagem('Ficha excluída.')
    setTela({ tipo: 'lista' })
  }

  function irPara(novaTela: Tela) {
    setMensagem('')
    setTela(novaTela)
    window.scrollTo(0, 0)
  }

  const fichaAtual =
    tela.tipo === 'ver' || tela.tipo === 'editar' ? fichas.find((f) => f.id === tela.id) : undefined

  return (
    <div className="app">
      <header className="cabecalho">
        <button className="logo" onClick={() => irPara({ tipo: 'lista' })}>
          ⚔ Fichas de RPG
        </button>
      </header>

      <main>
        {mensagem && (
          <p className="mensagem" role="status">
            {mensagem}
          </p>
        )}

        {tela.tipo === 'lista' && (
          <Lista
            fichas={fichas}
            onNova={() => irPara({ tipo: 'nova' })}
            onAbrir={(id) => irPara({ tipo: 'ver', id })}
          />
        )}

        {tela.tipo === 'nova' && <Formulario onSalvar={salvar} onCancelar={() => irPara({ tipo: 'lista' })} />}

{tela.tipo === 'editar' && fichaAtual && (
  <Formulario
    fichaInicial={fichaAtual}
    onSalvar={salvar}
    onCancelar={() => irPara({ tipo: 'ver', id: fichaAtual.id })}
  />
)}

{tela.tipo === 'ver' && fichaAtual && (
  <VerFicha
    ficha={fichaAtual}
    onVoltar={() => irPara({ tipo: 'lista' })}
    onEditar={() => irPara({ tipo: 'editar', id: fichaAtual.id })}
    onExcluir={() => excluir(fichaAtual.id)}
  />
)}
      </main>
    </div>
  )
}