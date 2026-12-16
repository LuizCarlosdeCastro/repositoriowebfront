import { useState } from 'react';
import { api } from '../api';
import { CartaoPedido, usePolling } from '../components/ui';

const filtros = ['PENDENTE', 'ACEITO', 'RECUSADO', 'CANCELADO'];

export default function Pedidos() {
  const [pedidos, recarregar, erro] = usePolling('/pedidos');
  const [filtro, setFiltro] = useState('PENDENTE');
  const [receita, setReceita] = useState('');
  const [datas, setDatas] = useState({});
  const hoje = new Date().toLocaleDateString('en-CA');
  const responder = (id, acao, corpo) => api(`/pedidos/${id}/${acao}`, 'PUT', corpo).catch((e) => alert(e.message)).finally(recarregar);
  const lista = pedidos.filter((p) => p.status === filtro);

  return (
    <div className="container my-4" style={{ maxWidth: 860 }}>
      <h1 className="h3">Pedidos online</h1>
      {erro && <div className="alert alert-danger">{erro}</div>}
      <div className="btn-group mb-3 flex-wrap">
        {filtros.map((f) => (
          <button key={f} className={`btn ${f === filtro ? 'btn-primary' : 'btn-outline-secondary'}`} onClick={() => setFiltro(f)}>
            {f.toLowerCase()} ({pedidos.filter((p) => p.status === f).length})
          </button>
        ))}
      </div>
      {!lista.length && <p>Nenhum pedido aqui.</p>}
      {lista.map((p) => (
        <CartaoPedido key={p.id} pedido={p}>
          <span className="align-self-center">{p.clienteNome}</span>
          {p.receita && <button className="btn btn-sm btn-outline-secondary" onClick={() => setReceita(p.receita)}>Ver receita</button>}
          {p.status === 'PENDENTE' && (
            <>
              <button className="btn btn-sm btn-outline-danger" onClick={() => responder(p.id, 'recusar')}>Recusar</button>
              <input type="date" className="form-control form-control-sm w-auto" aria-label="Data de entrega" min={hoje}
                value={datas[p.id] ?? ''} onChange={(e) => setDatas({ ...datas, [p.id]: e.target.value })} />
              <button className="btn btn-sm btn-primary" disabled={!datas[p.id]}
                onClick={() => responder(p.id, 'aceitar', { dataEntrega: datas[p.id] })}>Aceitar pedido</button>
            </>
          )}
        </CartaoPedido>
      ))}
      {receita && (
        <div className="visor" role="dialog" aria-label="Receita">
          <img src={receita} alt="Receita enviada pelo cliente" />
          <button className="btn btn-primary" onClick={() => setReceita('')}>Fechar</button>
        </div>
      )}
    </div>
  );
}
