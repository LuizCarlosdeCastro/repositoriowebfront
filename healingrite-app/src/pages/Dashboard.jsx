import { Link } from 'react-router-dom';
import UserTable from '../components/UserTable';

export default function Dashboard() {
  return (
    <div className="container my-4" style={{ maxWidth: '960px' }}>
      <div className="card shadow-sm border-0">
        <div className="card-body p-4">
          {/* Cabeçalho do Painel */}
          <div className="d-flex justify-content-between align-items-center pb-3 mb-4 border-bottom">
            <h1 className="h3 fw-bold text-dark mb-0">Painel de Administração</h1>
            <Link to="/" className="btn btn-outline-danger btn-sm">
              Sair
            </Link>
          </div>

          {/* Espaço reservado para futuros cards de métricas/produtos do Dashboard */}

          {/* Tabela independente */}
          <UserTable />
        </div>
      </div>
    </div>
  );
}