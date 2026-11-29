# Fichas de RPG

Aplicação para criar, ver, editar e excluir fichas de personagem de RPG (Desafio 02).

**Link publicado:** (https://ficha-rpg-seven-rho.vercel.app/)

## Como rodar

```bash
npm install
npm run dev
```

## Testes

```bash
npm test
```

Os testes ficam em `src/regras.test.ts` e cobrem: ficha válida, atributo fora do intervalo e soma acima de 10 pontos.

## Tecnologias

- React + TypeScript
- Vite
- Vitest

## Persistência

As fichas são salvas no `localStorage` do navegador (chave `fichas-rpg`), então continuam lá depois de recarregar a página.

## Organização

- `src/types.ts`: tipos da ficha
- `src/regras.ts`: regras de validação (separadas da interface)
- `src/storage.ts`: leitura e gravação no localStorage
- `src/components/`: telas (lista, formulário, ver ficha)

## Bônus

- Exportar PDF: o botão abre a impressão do navegador; escolha "Salvar como PDF".
