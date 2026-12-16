import { useState } from 'react';
import { api, reais, usuarioLogado } from '../api';
import { Formulario, Tabela, useLista } from '../components/ui';

export default function Vendas() {
  const [produtos, recarregarProdutos] = useLista('/produtos');
  const [clientes] = useLista('/clientes');
  const [receitas, recarregarReceitas] = useLista('/receitas');
  const [vendas, recarregar, erro] = useLista('/vendas');
  const [itens, setItens] = useState([]);
  const [venda, setVenda] = useState({ clienteId: '', receitaId: '' });
  const [aviso, setAviso] = useState('');
  const total = itens.reduce((s, i) => s + i.preco * i.quantidade, 0);

  const adicionar = async ({ produtoId, quantidade }) => {
    const p = produtos.find((x) => x.id === Number(produtoId));
    setItens((l) => [...l, { id: crypto.randomUUID(), produtoId: p.id, nome: p.nome, preco: p.preco, quantidade: Number(quantidade) }]);
  };

  const finalizar = async () => {
    try {
      await api('/vendas', 'POST', {
        vendedorId: usuarioLogado().id,
        clienteId: venda.clienteId || null,
        receitaId: venda.receitaId || null,
        itens: itens.map(({ produtoId, quantidade }) => ({ produtoId, quantidade })),
      });
      setItens([]);
      setVenda({ clienteId: '', receitaId: '' });
      setAviso('Venda registrada.');
      recarregar(); recarregarProdutos(); recarregarReceitas();
    } catch (e) {
      setAviso(e.message);
    }
  };

  const seletor = (campo, rotulo, opcoes) => (
    <div className="col-md-6">
      <label className="form-label" htmlFor={campo}>{rotulo}</label>
      <select id={campo} className="form-select" value={venda[campo]}
        onChange={(e) => setVenda({ ...venda, [campo]: e.target.value, ...(campo === 'clienteId' && { receitaId: '' }) })}>
        <option value="">Nenhum</option>
        {opcoes.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
      </select>
    </div>
  );

  return (
    <div className="container my-4">
      <h1 className="h3 fw-bold">Balcão de vendas</h1>
      {erro && <div className="alert alert-danger">{erro}</div>}
      <Formulario titulo="Adicionar item" botao="Adicionar" onSalvar={adicionar} campos={[
        { name: 'produtoId', label: 'Produto', options: produtos },
        { name: 'quantidade', label: 'Quantidade', type: 'number' },
      ]} />
      <Tabela linhas={itens} colunas={[
        ['Produto', (i) => i.nome], ['Quantidade', (i) => i.quantidade], ['Subtotal', (i) => reais(i.preco * i.quantidade)],
        ['Ações', (i) => <button className="btn btn-sm btn-outline-danger" onClick={() => setItens(itens.filter((x) => x !== i))}>Remover</button>],
      ]} />
      <div className="card shadow-sm border-0 p-3 mb-4">
        <div className="row g-2">
          {seletor('clienteId', 'Cliente', clientes)}
          {seletor('receitaId', 'Receita', receitas
            .filter((r) => !r.utilizada && r.clienteId === Number(venda.clienteId))
            .map((r) => ({ id: r.id, nome: `${r.medico}, ${r.dataEmissao}` })))}
        </div>
        <p className="h4 mt-3">Total: {reais(total)}</p>
        {aviso && <div className="alert alert-info py-2" role="status">{aviso}</div>}
        <button className="btn btn-primary align-self-start" disabled={!itens.length} onClick={finalizar}>Finalizar venda</button>
      </div>
      <h2 className="h5">Vendas registradas</h2>
      <Tabela linhas={vendas} colunas={[
        ['Data', (v) => new Date(v.data).toLocaleString('pt-BR')], ['Cliente', (v) => v.clienteNome || 'Balcão'],
        ['Itens', (v) => v.itens.map((i) => `${i.quantidade}x ${i.produtoNome}`).join(', ')],
        ['Vendedor', (v) => v.vendedorNome], ['Total', (v) => reais(v.total)],
      ]} />
    </div>
  );
}
