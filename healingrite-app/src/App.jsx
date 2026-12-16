import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { usuarioLogado, inicio } from './api';
import { Farmacia, Cliente } from './components/Shell';
import Login from './pages/Login';
import Paleta from './pages/Paleta';
import Dashboard from './pages/Dashboard';
import Pedidos from './pages/Pedidos';
import Produtos from './pages/Produtos';
import Clientes from './pages/Clientes';
import Vendas from './pages/Vendas';
import Loja from './pages/Loja';
import Carrinho from './pages/Carrinho';
import MinhasCompras from './pages/MinhasCompras';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/paleta" element={<Paleta />} />
        <Route element={<Farmacia />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/produtos" element={<Produtos />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/vendas" element={<Vendas />} />
        </Route>
        <Route element={<Cliente />}>
          <Route path="/loja" element={<Loja />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/compras" element={<MinhasCompras />} />
        </Route>
        <Route path="*" element={<Navigate to={usuarioLogado() ? inicio(usuarioLogado()) : '/login'} replace />} />
      </Routes>
    </BrowserRouter>
  );
}
