import { useEffect, useState } from 'react'
import Loading from '../components/Loading.jsx'
import ProdutoCard from '../components/ProdutoCard.jsx'
import ProdutoForm from '../components/ProdutoForm.jsx'
import placeholderImage from '../assets/images/produto-placeholder.svg'
import { produtosMock } from '../data/produtosMock.js'

function CatalogoPage() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setProdutos(produtosMock)
      setCarregando(false)
    }, 1400)

    return () => clearTimeout(temporizador)
  }, [])

  const adicionarProduto = (novoProduto) => {
    const produtoComId = {
      ...novoProduto,
      id: Date.now(),
      imagem: novoProduto.imagem || placeholderImage,
    }

    setProdutos((produtosAtuais) => [produtoComId, ...produtosAtuais])
  }

  return (
    <div className="app-shell">
      <header className="header">
        <div className="container header__conteudo">
          <a className="marca" href="#catalogo" aria-label="Vitrine - inicio">
            <span className="marca__simbolo">V</span>
            <span className="marca__nome">Vitrine</span>
          </a>

          <span className="header__status">Catalogo React</span>
        </div>
      </header>

      <main id="catalogo">
        <section className="intro">
          <div className="container intro__conteudo">
            <div>
              <span className="intro__marcador">Colecao atual</span>
              <h1 className="intro__titulo">Catalogo de produtos</h1>
              <p className="intro__texto">
                Consulte os itens carregados e cadastre novos produtos em tempo real.
              </p>
            </div>

            <div className="resumo" aria-label="Resumo do catalogo">
              <strong className="resumo__valor">{carregando ? '--' : produtos.length}</strong>
              <span className="resumo__label">produtos exibidos</span>
            </div>
          </div>
        </section>

        <section className="catalogo">
          <div className="container catalogo__layout">
            <aside className="catalogo__formulario">
              <ProdutoForm onAdicionar={adicionarProduto} />
            </aside>

            <div className="catalogo__conteudo">
              <div className="catalogo__cabecalho">
                <div>
                  <span className="catalogo__marcador">Produtos</span>
                  <h2 className="catalogo__titulo">Itens disponiveis</h2>
                </div>
                {!carregando && <span className="catalogo__contador">{produtos.length} itens</span>}
              </div>

              {carregando ? (
                <Loading />
              ) : produtos.length > 0 ? (
                <div className="produtos-grid">
                  {produtos.map((produto) => (
                    <ProdutoCard
                      key={produto.id}
                      nome={produto.nome}
                      preco={produto.preco}
                      imagem={produto.imagem}
                      descricao={produto.descricao}
                    />
                  ))}
                </div>
              ) : (
                <div className="estado-vazio">
                  <h3>Nenhum produto cadastrado</h3>
                  <p>Use o formulario para adicionar o primeiro item.</p>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__conteudo">
          <strong>Vitrine</strong>
          <span>Projeto academico desenvolvido com React e Vite.</span>
        </div>
      </footer>
    </div>
  )
}

export default CatalogoPage
