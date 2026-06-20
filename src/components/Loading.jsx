function Loading() {
  return (
    <div className="loading" role="status" aria-live="polite">
      <span className="loading__spinner" aria-hidden="true"></span>
      <strong>Carregando produtos...</strong>
      <span>Buscando os itens do catalogo.</span>
    </div>
  )
}

export default Loading
