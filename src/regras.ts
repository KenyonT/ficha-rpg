import type { FormFicha } from './types'

export const MIN = 0
export const MAX = 5
export const TOTAL_PONTOS = 10

export const ATRIBUTOS = [
  { chave: 'forca', nome: 'Força' },
  { chave: 'agilidade', nome: 'Agilidade' },
  { chave: 'intelecto', nome: 'Intelecto' },
  { chave: 'vigor', nome: 'Vigor' },
] as const

export type Erros = Partial<Record<keyof FormFicha | 'pontos', string>>

export function validarAtributo(valor: string): string | null {
  const texto = valor.trim()
  if (texto === '') return 'Preencha este atributo.'

  const numero = Number(texto.replace(',', '.'))
  if (Number.isNaN(numero)) return 'Digite um número.'
  if (!Number.isInteger(numero)) return 'Use um número inteiro.'
  if (numero < MIN) return `O mínimo é ${MIN}.`
  if (numero > MAX) return `O máximo é ${MAX}.`
  return null
}

export function somarPontos(form: FormFicha): number {
  let soma = 0
  for (const atributo of ATRIBUTOS) {
    const valor = form[atributo.chave]
    if (validarAtributo(valor) === null) soma += Number(valor)
  }
  return soma
}

export function validarFicha(form: FormFicha): Erros {
  const erros: Erros = {}

  if (form.nome.trim() === '') erros.nome = 'O nome é obrigatório.'
  if (form.classe.trim() === '') erros.classe = 'A classe é obrigatória.'

  for (const atributo of ATRIBUTOS) {
    const erro = validarAtributo(form[atributo.chave])
    if (erro) erros[atributo.chave] = erro
  }

  const soma = somarPontos(form)
  if (soma > TOTAL_PONTOS) {
    const excesso = soma - TOTAL_PONTOS
    erros.pontos = `Você passou ${excesso} ponto${excesso > 1 ? 's' : ''} do limite de ${TOTAL_PONTOS}. Diminua algum atributo.`
  }

  return erros
}

export function fichaValida(form: FormFicha): boolean {
  return Object.keys(validarFicha(form)).length === 0
}