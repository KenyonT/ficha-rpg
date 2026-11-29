export type Id = string

export type Atributos = {
  forca: number
  agilidade: number
  intelecto: number
  vigor: number
}

export type Ficha = {
  id: Id
  nome: string
  classe: string
  atributos: Atributos
}

export type FormFicha = {
  nome: string
  classe: string
  forca: string
  agilidade: string
  intelecto: string
  vigor: string
}