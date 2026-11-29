import { describe, expect, it } from 'vitest'
import { fichaValida, somarPontos, validarFicha } from './regras'
import type { FormFicha } from './types'

const base: FormFicha = {
  nome: 'Aria',
  classe: 'Maga',
  forca: '4',
  agilidade: '3',
  intelecto: '2',
  vigor: '1',
}

describe('regras da ficha', () => {
  it('aceita uma ficha válida', () => {
    expect(fichaValida(base)).toBe(true)
    expect(somarPontos(base)).toBe(10)
  })

  it('recusa atributo fora do intervalo', () => {
    expect(validarFicha({ ...base, forca: '6' }).forca).toBe('O máximo é 5.')
    expect(validarFicha({ ...base, vigor: '-1' }).vigor).toBe('O mínimo é 0.')
    expect(validarFicha({ ...base, intelecto: '2.5' }).intelecto).toBe('Use um número inteiro.')
  })

  it('recusa soma acima de 10 pontos', () => {
    const erros = validarFicha({ ...base, forca: '5' })
    expect(erros.pontos).toContain('1 ponto')
    expect(fichaValida({ ...base, forca: '5' })).toBe(false)
  })

  it('recusa nome só com espaços', () => {
    expect(validarFicha({ ...base, nome: '   ' }).nome).toBeDefined()
  })
})