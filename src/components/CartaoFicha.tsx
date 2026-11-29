type Props = {
  nome: string
  classe: string
  valores: { nome: string; valor: string | number }[]
}

export default function CartaoFicha({ nome, classe, valores }: Props) {
  return (
    <div className="cartao">
      <h3>{nome.trim() || 'Sem nome'}</h3>
      <p className="classe">{classe.trim() || 'Sem classe'}</p>
      <dl>
        {valores.map((item) => (
          <div key={item.nome}>
            <dt>{item.nome}</dt>
            <dd>{item.valor === '' ? '-' : item.valor}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}