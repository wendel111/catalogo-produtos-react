import placeholderImage from '../assets/images/produto-placeholder.svg'

const formatarPreco = (preco) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(preco)

function ProdutoCard({ nome, preco, imagem, descricao }) {
  const usarImagemReserva = (event) => {
    event.currentTarget.onerror = null
    event.currentTarget.src = placeholderImage
  }

  return (
    <article className="produto-card">
      <img
        className="produto-card__imagem"
        src={imagem || placeholderImage}
        alt={`Imagem do produto ${nome}`}
        onError={usarImagemReserva}
      />

      <div className="produto-card__conteudo">
        <span className="produto-card__categoria">Destaque</span>
        <h3 className="produto-card__nome">{nome}</h3>
        <p className="produto-card__descricao">{descricao}</p>

        <div className="produto-card__rodape">
          <strong className="produto-card__preco">{formatarPreco(preco)}</strong>
          <button className="produto-card__botao" type="button">
            Ver produto
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProdutoCard
