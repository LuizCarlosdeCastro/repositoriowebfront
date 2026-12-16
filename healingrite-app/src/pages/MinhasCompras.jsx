import { useOutletContext } from 'react-router-dom';
import { api } from '../api';
import { CartaoPedido, usePolling } from '../components/ui';

export default function MinhasCompras() {
  const { usuario } = useOutletContext();
  const [pedidos, recarregar, erro] = usePolling(`/pedidos?clienteId=${usuario.id}`);
  const cancelar = (id) => window.confirm('Cancelar este pedido?') &&
    api(`/pedidos/${id}/cancelar`, 'PUT').catch((e) => alert(e.message)).finally(recarregar);

  return (
    <div className="container my-4" style={{ maxWidth: 760 }}>
      <h1 className="h3">Minhas compras</h1>
      {erro && <div className="alert alert-danger">{erro}</div>}
      {!pedidos.length && <p>Você ainda não fez pedidos.</p>}
      {pedidos.map((p) => (
        <CartaoPedido key={p.id} pedido={p}>
          {p.status === 'PENDENTE' && <button className="btn btn-sm btn-outline-danger" onClick={() => cancelar(p.id)}>Cancelar pedido</button>}
        </CartaoPedido>
      ))}
    </div>
  );
}
