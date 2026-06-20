import { useState } from 'react'

const estadoInicial = {
  nome: '',
  preco: '',
  descricao: '',
  imagem: '',
}

function ProdutoForm({ onAdicionar }) {
  const [formulario, setFormulario] = useState(estadoInicial)
  const [mensagem, setMensagem] = useState('')

  const atualizarCampo = (event) => {
    const { name, value } = event.target

    setFormulario((estadoAnterior) => ({
      ...estadoAnterior,
      [name]: value,
    }))

    if (mensagem) {
      setMensagem('')
    }
  }

  const enviarFormulario = (event) => {
    event.preventDefault()

    const precoNumerico = Number(formulario.preco)

    if (!formulario.nome.trim() || !formulario.descricao.trim() || precoNumerico <= 0) {
      setMensagem('Preencha os campos obrigatorios corretamente.')
      return
    }

    onAdicionar({
      ...formulario,
      nome: formulario.nome.trim(),
      descricao: formulario.descricao.trim(),
      imagem: formulario.imagem.trim(),
      preco: precoNumerico,
    })

    setFormulario(estadoInicial)
    setMensagem('Produto adicionado ao catalogo.')
  }

  return (
    <form className="produto-form" onSubmit={enviarFormulario}>
      <div className="produto-form__cabecalho">
        <span className="produto-form__marcador">Novo item</span>
        <h2 className="produto-form__titulo">Cadastrar produto</h2>
        <p className="produto-form__texto">Preencha os dados para incluir um produto na vitrine.</p>
      </div>

      <div className="campo">
        <label className="campo__label" htmlFor="nome">
          Nome do produto <span aria-hidden="true">*</span>
        </label>
        <input
          className="campo__controle"
          id="nome"
          name="nome"
          type="text"
          value={formulario.nome}
          onChange={atualizarCampo}
          placeholder="Ex.: Caixa de som Mini"
          required
        />
      </div>

      <div className="campo">
        <label className="campo__label" htmlFor="preco">
          Preco <span aria-hidden="true">*</span>
        </label>
        <input
          className="campo__controle"
          id="preco"
          name="preco"
          type="number"
          min="0.01"
          step="0.01"
          value={formulario.preco}
          onChange={atualizarCampo}
          placeholder="0,00"
          required
        />
      </div>

      <div className="campo">
        <label className="campo__label" htmlFor="descricao">
          Descricao <span aria-hidden="true">*</span>
        </label>
        <textarea
          className="campo__controle campo__controle--textarea"
          id="descricao"
          name="descricao"
          rows="4"
          value={formulario.descricao}
          onChange={atualizarCampo}
          placeholder="Descreva os principais detalhes do produto"
          required
        />
      </div>

      <div className="campo">
        <label className="campo__label" htmlFor="imagem">URL da imagem (opcional)</label>
        <input
          className="campo__controle"
          id="imagem"
          name="imagem"
          type="url"
          value={formulario.imagem}
          onChange={atualizarCampo}
          placeholder="https://exemplo.com/produto.jpg"
        />
        <small className="campo__ajuda">Sem URL, usaremos uma imagem de reserva.</small>
      </div>

      <button className="produto-form__botao" type="submit">
        Adicionar produto
      </button>

      <p className="produto-form__mensagem" aria-live="polite">
        {mensagem}
      </p>
    </form>
  )
}

export default ProdutoForm
