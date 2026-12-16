import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { reais } from '../api';
import { useLista } from '../components/ui';

export default function Loja() {
  const [produtos, , erro] = useLista('/produtos');
  const { carrinho, setCarrinho } = useOutletContext();
  const [busca, setBusca] = useState('');
  const [categoria, setCategoria] = useState('');
  const categorias = [...new Set(produtos.map((p) => p.categoriaNome))];
  const visiveis = produtos.filter((p) =>
    p.nome.toLowerCase().includes(busca.toLowerCase()) && (!categoria || p.categoriaNome === categoria));
  const noCarrinho = (id) => carrinho.find((i) => i.id === id)?.quantidade || 0;
  const adicionar = (p) => setCarrinho((c) => (noCarrinho(p.id)
    ? c.map((i) => (i.id === p.id ? { ...i, quantidade: i.quantidade + 1 } : i))
    : [...c, { ...p, quantidade: 1 }]));

  return (
    <div className="container my-4">
      <h1 className="h3">O que você precisa hoje?</h1>
      <div className="row g-2 mb-4">
        <div className="col-md-8">
          <input className="form-control form-control-lg" type="search" placeholder="Buscar remédio" aria-label="Buscar remédio"
            value={busca} onChange={(e) => setBusca(e.target.value)} />
        </div>
        <div className="col-md-4">
          <select className="form-select form-select-lg" aria-label="Categoria" value={categoria} onChange={(e) => setCategoria(e.target.value)}>
            <option value="">Todas as categorias</option>
            {categorias.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>
      {erro && <div className="alert alert-danger">{erro}</div>}
      <div className="vitrine">
        {visiveis.map((p) => (
          <article className="card produto" key={p.id}>
            <div className="produto-img">
              {p.imagem ? <img src={p.imagem} alt={p.nome} /> : <span className="pilula" aria-hidden="true" />}
            </div>
            <div className="p-3 d-flex flex-column flex-grow-1">
              <h2 className="h6">{p.nome}</h2>
              <small className="text-secondary">{p.fabricanteNome}</small>
              {p.exigeReceita && <span className="badge badge-pendente align-self-start mt-2">Exige receita</span>}
              <p className="preco mt-auto pt-2">{reais(p.preco)}</p>
              <button className="btn btn-primary" disabled={noCarrinho(p.id) >= p.estoque} onClick={() => adicionar(p)}>
                {p.estoque === 0 ? 'Esgotado' : noCarrinho(p.id) ? `No carrinho: ${noCarrinho(p.id)}` : 'Adicionar'}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
