import type { Ficha } from './types'

const CHAVE = 'fichas-rpg'

export function carregarFichas(): Ficha[] {
  try {
    const dados = localStorage.getItem(CHAVE)
    return dados ? JSON.parse(dados) : []
  } catch {
    return []
  }
}

export function salvarFichas(fichas: Ficha[]) {
  localStorage.setItem(CHAVE, JSON.stringify(fichas))
}