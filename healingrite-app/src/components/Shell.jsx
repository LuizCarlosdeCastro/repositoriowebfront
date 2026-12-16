import { useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { api, ehCliente, sair, usuarioLogado } from '../api';
import { usePolling } from './ui';

export const Marca = () => <span className="marca"><span className="marca-cruz" aria-hidden="true">+</span> Farmácia</span>;

function Sino({ filtro = '', destino }) {
  const [avisos, recarregar] = usePolling(`/notificacoes${filtro}`);
  const [aberto, setAberto] = useState(false);
  const navigate = useNavigate();
  const novas = avisos.filter((n) => !n.lida).length;
  const abrir = () => {
    setAberto(!aberto);
    if (!aberto && novas) api(`/notificacoes/lidas${filtro}`, 'PUT').then(() => setTimeout(recarregar, 4000));
  };

  return (
    <div className="position-relative">
      <button className="sino" onClick={abrir} aria-label={`Notificações: ${novas} novas`} aria-expanded={aberto}>
        🔔{novas > 0 && <span className="contador">{novas}</span>}
      </button>
      {aberto && (
        <div className="avisos">
          {avisos.map((n) => (
            <button key={n.id} className={n.lida ? '' : 'nova'} onClick={() => { setAberto(false); navigate(destino); }}>
              {n.mensagem}<small>{new Date(n.data).toLocaleString('pt-BR')}</small>
            </button>
          ))}
          {!avisos.length && <p className="m-3">Nenhuma notificação.</p>}
        </div>
      )}
    </div>
  );
}

export function Farmacia() {
  const u = usuarioLogado();
  if (!u || ehCliente(u)) return <Navigate to="/login" replace />;
  const links = [['/dashboard', 'Painel'], ['/pedidos', 'Pedidos'], ['/vendas', 'Balcão'], ['/produtos', 'Estoque'], ['/clientes', 'Clientes']];
  return (
    <div className="farmacia">
      <aside className="lateral">
        <Marca />
        <nav>{links.map(([para, nome]) => <NavLink key={para} to={para}>{nome}</NavLink>)}</nav>
      </aside>
      <div className="conteudo">
        <header className="barra">
          <span>Olá, {u.nome}</span>
          <div className="d-flex gap-3 align-items-center">
            <Sino destino="/pedidos" />
            <button className="btn btn-sm btn-outline-secondary" onClick={sair}>Sair</button>
          </div>
        </header>
        <main><Outlet /></main>
      </div>
    </div>
  );
}

export function Cliente() {
  const u = usuarioLogado();
  const [carrinho, setCarrinho] = useState([]);
  if (!u || !ehCliente(u)) return <Navigate to="/login" replace />;
  const qtd = carrinho.reduce((s, i) => s + i.quantidade, 0);
  return (
    <>
      <header className="topo-loja">
        <Link to="/loja" className="text-decoration-none"><Marca /></Link>
        <nav>
          <NavLink to="/loja">Loja</NavLink>
          <NavLink to="/compras">Minhas compras</NavLink>
          <NavLink to="/carrinho">Carrinho <span className="contador-fixo">{qtd}</span></NavLink>
          <Sino filtro={`?usuarioId=${u.id}`} destino="/compras" />
          <button className="btn btn-sm btn-outline-secondary" onClick={sair}>Sair</button>
        </nav>
      </header>
      <main><Outlet context={{ carrinho, setCarrinho, usuario: u }} /></main>
    </>
  );
}
