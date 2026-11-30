"use client";

import { useEffect, useState } from "react";

const categorias = [
  "Alimentação",
  "Transporte",
  "Moradia",
  "Educação",
  "Saúde",
  "Lazer",
  "Salário",
  "Freelance",
  "Outros",
];

export default function Home() {
  const [movimentacoes, setMovimentacoes] = useState([]);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [tipo, setTipo] = useState("receita");
  const [categoria, setCategoria] = useState("Alimentação");
  const [data, setData] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("todos");
  const [filtroCategoria, setFiltroCategoria] = useState("todas");
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    const dados = localStorage.getItem("meu-financeiro");
    if (dados) {
      try {
        setMovimentacoes(JSON.parse(dados));
      } catch {
        setMovimentacoes([]);
      }
    }
    setData(new Date().toLocaleDateString("en-CA"));
    setCarregado(true);
  }, []);

  useEffect(() => {
    if (carregado) {
      localStorage.setItem("meu-financeiro", JSON.stringify(movimentacoes));
    }
  }, [movimentacoes, carregado]);

  const receitas = movimentacoes
    .filter((item) => item.tipo === "receita")
    .reduce((total, item) => total + item.valor, 0);

  const despesas = movimentacoes
    .filter((item) => item.tipo === "despesa")
    .reduce((total, item) => total + item.valor, 0);

  const saldo = receitas - despesas;

  const dinheiro = (numero) =>
    numero.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });

  function adicionarMovimentacao(e) {
    e.preventDefault();

    if (!descricao.trim() || !valor || Number(valor) <= 0 || !data) {
      alert("Preencha todos os campos corretamente!");
      return;
    }

    const novaMovimentacao = {
      id: Date.now(),
      descricao: descricao.trim(),
      valor: Number(valor),
      tipo,
      categoria,
      data,
    };

    setMovimentacoes((anterior) => [novaMovimentacao, ...anterior]);

    setDescricao("");
    setValor("");
    setTipo("receita");
    setCategoria("Alimentação");
  }

  function excluirMovimentacao(id) {
    if (confirm("Deseja realmente excluir esta movimentação?")) {
      setMovimentacoes((anterior) => anterior.filter((item) => item.id !== id));
    }
  }

  const listaFiltrada = movimentacoes.filter((item) => {
    const correspondeTipo = filtroTipo === "todos" || item.tipo === filtroTipo;
    const correspondeCategoria =
      filtroCategoria === "todas" || item.categoria === filtroCategoria;

    return correspondeTipo && correspondeCategoria;
  });

  return (
    <main className="container">
      <header className="header">
        <div>
          <span className="tag">CONTROLE PESSOAL</span>
          <h1>
            Meu Financeiro<span>.</span>
          </h1>
          <p>Organize seu dinheiro. Cuide do seu futuro.</p>
        </div>
        <div className="header-icon">R$</div>
      </header>

      <section className="resumo">
        <article className="card saldo-card">
          <span>Saldo disponível</span>
          <h2>{dinheiro(saldo)}</h2>
          <small>Seu resultado financeiro atual</small>
        </article>

        <article className="card">
          <span>↗ Total de receitas</span>
          <h2 className="receita">{dinheiro(receitas)}</h2>
          <small>Dinheiro que entrou</small>
        </article>

        <article className="card">
          <span>↘ Total de despesas</span>
          <h2 className="despesa">{dinheiro(despesas)}</h2>
          <small>Dinheiro que saiu</small>
        </article>
      </section>

      <section className="conteudo">
        <div className="painel formulario">
          <div className="titulo-painel">
            <div>
              <span className="tag">NOVA OPERAÇÃO</span>
              <h2>Adicionar movimentação</h2>
            </div>
            <span className="mais">+</span>
          </div>

          <form onSubmit={adicionarMovimentacao}>
            <label>Descrição</label>
            <input
              type="text"
              placeholder="Ex: Compra no mercado"
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              required
            />

            <label>Valor (R$)</label>
            <input
              type="number"
              placeholder="0,00"
              min="0.01"
              step="0.01"
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              required
            />

            <label>Tipo de movimentação</label>
            <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
              <option value="receita">Receita</option>
              <option value="despesa">Despesa</option>
            </select>

            <label>Categoria</label>
            <select
              value={categoria}
              onChange={(e) => setCategoria(e.target.value)}
            >
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <label>Data</label>
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              required
            />

            <button className="botao" type="submit">
              + Adicionar movimentação
            </button>
          </form>
        </div>

        <div className="painel movimentacoes">
          <div className="titulo-painel">
            <div>
              <span className="tag">ACOMPANHAMENTO</span>
              <h2>Movimentações</h2>
            </div>
            <span className="contador">{movimentacoes.length} registros</span>
          </div>

          <div className="filtros">
            <select
              value={filtroTipo}
              onChange={(e) => setFiltroTipo(e.target.value)}
            >
              <option value="todos">Todos os tipos</option>
              <option value="receita">Receitas</option>
              <option value="despesa">Despesas</option>
            </select>

            <select
              value={filtroCategoria}
              onChange={(e) => setFiltroCategoria(e.target.value)}
            >
              <option value="todas">Todas as categorias</option>
              {categorias.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="lista">
            {listaFiltrada.length === 0 ? (
              <div className="vazio">
                <span>◎</span>
                <h3>Nenhuma movimentação</h3>
                <p>Adicione sua primeira receita ou despesa.</p>
              </div>
            ) : (
              listaFiltrada.map((item) => (
                <div className="transacao" key={item.id}>
                  <div className={`icone ${item.tipo}`}>
                    {item.tipo === "receita" ? "↗" : "↘"}
                  </div>

                  <div className="info">
                    <strong>{item.descricao}</strong>
                    <small>
                      {item.categoria} •{" "}
                      {item.data.split("-").reverse().join("/")}
                    </small>
                  </div>

                  <div className="valor-transacao">
                    <strong className={item.tipo}>
                      {item.tipo === "receita" ? "+" : "-"}
                      {dinheiro(item.valor)}
                    </strong>
                    <button
                      className="excluir"
                      onClick={() => excluirMovimentacao(item.id)}
                      type="button"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      <footer>
        <p>Meu Financeiro © 2026 • Controle suas finanças com inteligência.</p>
      </footer>
    </main>
  );
}
