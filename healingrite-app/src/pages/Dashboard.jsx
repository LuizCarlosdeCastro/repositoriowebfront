import { useEffect, useState } from 'react';
import { api, reais } from '../api';

export default function Dashboard() {
  const [r, setR] = useState(null);
  const [erro, setErro] = useState('');
  useEffect(() => { api('/resumo').then(setR).catch((e) => setErro(e.message)); }, []);

  if (erro) return <div className="container my-4"><div className="alert alert-danger">{erro}</div></div>;
  if (!r) return <p className="container my-4">Carregando…</p>;

  const cartao = (titulo, conteudo) => (
    <div className="col-md-6" key={titulo}>
      <section className="card shadow-sm border-0 border-start border-4 border-primary h-100 p-3">
        <h2 className="h6 text-secondary">{titulo}</h2>
        {conteudo}
      </section>
    </div>
  );
  const lista = (itens) => itens.length
    ? <ul className="mb-0">{itens.map((i) => <li key={i}>{i}</li>)}</ul>
    : <p className="mb-0">Nenhum alerta.</p>;

  return (
    <div className="container my-4">
      <h1 className="h3 fw-bold mb-3">Painel da farmácia</h1>
      <div className="row g-3">
        {cartao('Vendas de hoje', <p className="display-6 mb-0">{r.vendasHoje}</p>)}
        {cartao('Faturamento de hoje', <p className="display-6 mb-0">{reais(r.faturamentoHoje)}</p>)}
        {cartao('Estoque baixo', lista(r.estoqueBaixo))}
        {cartao('Vencidos ou vencendo em 60 dias', lista(r.vencendo))}
      </div>
    </div>
  );
}
