import { useState, type FormEvent } from 'react'
import type { Ficha, FormFicha } from '../types'
import { ATRIBUTOS, TOTAL_PONTOS, fichaValida, somarPontos, validarFicha } from '../regras'
import CartaoFicha from './CartaoFicha'

type Props = {
  fichaInicial?: Ficha
  onSalvar: (ficha: Ficha) => void
  onCancelar: () => void
}

const formVazio: FormFicha = {
  nome: '',
  classe: '',
  forca: '0',
  agilidade: '0',
  intelecto: '0',
  vigor: '0',
}

function fichaParaForm(ficha: Ficha): FormFicha {
  return {
    nome: ficha.nome,
    classe: ficha.classe,
    forca: String(ficha.atributos.forca),
    agilidade: String(ficha.atributos.agilidade),
    intelecto: String(ficha.atributos.intelecto),
    vigor: String(ficha.atributos.vigor),
  }
}

export default function Formulario({ fichaInicial, onSalvar, onCancelar }: Props) {
  const [form, setForm] = useState<FormFicha>(fichaInicial ? fichaParaForm(fichaInicial) : formVazio)
  const [tentouSalvar, setTentouSalvar] = useState(false)

  const erros = validarFicha(form)
  const valida = fichaValida(form)
  const saldo = TOTAL_PONTOS - somarPontos(form)

  function mudar(campo: keyof FormFicha, valor: string) {
    setForm({ ...form, [campo]: valor })
  }

  function enviar(e: FormEvent) {
    e.preventDefault()
    setTentouSalvar(true)
    if (!valida) return

    onSalvar({
      id: fichaInicial?.id ?? crypto.randomUUID(),
      nome: form.nome.trim(),
      classe: form.classe.trim(),
      atributos: {
        forca: Number(form.forca),
        agilidade: Number(form.agilidade),
        intelecto: Number(form.intelecto),
        vigor: Number(form.vigor),
      },
    })
  }

  // só mostra erro de nome/classe depois que a pessoa tentou salvar ou digitou algo
  const mostrarErro = (campo: 'nome' | 'classe') => tentouSalvar || form[campo] !== ''

  return (
    <div className="editor">
      <form onSubmit={enviar} noValidate>
        <h1>{fichaInicial ? 'Editar ficha' : 'Nova ficha'}</h1>

        <div className="campo">
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            value={form.nome}
            onChange={(e) => mudar('nome', e.target.value)}
            aria-invalid={mostrarErro('nome') && !!erros.nome}
            aria-describedby="erro-nome"
          />
          {mostrarErro('nome') && erros.nome && (
            <p id="erro-nome" className="erro">
              ⚠ {erros.nome}
            </p>
          )}
        </div>

        <div className="campo">
          <label htmlFor="classe">Classe</label>
          <input
            id="classe"
            list="classes"
            value={form.classe}
            onChange={(e) => mudar('classe', e.target.value)}
            aria-invalid={mostrarErro('classe') && !!erros.classe}
            aria-describedby="erro-classe"
          />
          <datalist id="classes">
            <option value="Guerreiro" />
            <option value="Mago" />
            <option value="Ladino" />
            <option value="Clérigo" />
            <option value="Bardo" />
          </datalist>
          {mostrarErro('classe') && erros.classe && (
            <p id="erro-classe" className="erro">
              ⚠ {erros.classe}
            </p>
          )}
        </div>

        <fieldset>
          <legend>Atributos (0 a 5)</legend>

          <p className={saldo < 0 ? 'saldo saldo-negativo' : 'saldo'} aria-live="polite">
            Pontos restantes: <strong>{saldo}</strong> de {TOTAL_PONTOS}
          </p>
          {erros.pontos && <p className="erro">⚠ {erros.pontos}</p>}

          <div className="atributos">
            {ATRIBUTOS.map((atributo) => (
              <div className="campo" key={atributo.chave}>
                <label htmlFor={atributo.chave}>{atributo.nome}</label>
                <input
                  id={atributo.chave}
                  inputMode="numeric"
                  value={form[atributo.chave]}
                  onChange={(e) => mudar(atributo.chave, e.target.value)}
                  aria-invalid={!!erros[atributo.chave]}
                  aria-describedby={`erro-${atributo.chave}`}
                />
                {erros[atributo.chave] && (
                  <p id={`erro-${atributo.chave}`} className="erro">
                    ⚠ {erros[atributo.chave]}
                  </p>
                )}
              </div>
            ))}
          </div>
        </fieldset>

        {tentouSalvar && !valida && (
          <p className="erro erro-geral" role="alert">
            Corrija os campos marcados com ⚠ antes de salvar.
          </p>
        )}

        <div className="botoes">
          <button type="submit" className="btn btn-principal">
            Salvar
          </button>
          <button type="button" className="btn" onClick={onCancelar}>
            Cancelar
          </button>
        </div>
      </form>

      <aside>
        <h2>Prévia</h2>
        <CartaoFicha
          nome={form.nome}
          classe={form.classe}
          valores={ATRIBUTOS.map((a) => ({ nome: a.nome, valor: form[a.chave] }))}
        />
      </aside>
    </div>
  )
}