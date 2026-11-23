import { useState } from 'react';

const INITIAL_USERS = [
  { id: 1, nome: 'Ana Silva', email: 'ana.silva@email.com', status: 'Ativo' },
  { id: 2, nome: 'Carlos Oliveira', email: 'carlos.oliveira@email.com', status: 'Ativo' },
  { id: 3, nome: 'Mariana Santos', email: 'mariana.santos@email.com', status: 'Pendente' },
  { id: 4, nome: 'Lucas Pereira', email: 'lucas.pereira@email.com', status: 'Inativo' },
  { id: 5, nome: 'Beatriz Souza', email: 'beatriz.souza@email.com', status: 'Ativo' },
];

export default function UserTable() {
  const [users, setUsers] = useState(INITIAL_USERS);

  const getBadgeClass = (status) => {
    if (status === 'Ativo') return 'badge badge-ativo';
    if (status === 'Pendente') return 'badge badge-pendente';
    return 'badge badge-inativo';
  };

  const handleDelete = (id) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
  };

  const handleEdit = (user) => {
    alert(`Editando usuário: ${user.nome}`);
  };

  return (
    <section>
      <h2 className="h5 fw-semibold text-secondary mb-3">Usuários Cadastrados</h2>

      <div className="table-responsive">
        <table className="table table-custom table-striped table-hover table-bordered align-middle mb-0">
          <thead>
            <tr>
              <th scope="col" style={{ width: '5%' }}>ID</th>
              <th scope="col">Nome</th>
              <th scope="col">E-mail</th>
              <th scope="col" style={{ width: '15%' }}>Status</th>
              <th scope="col" className="text-end" style={{ width: '20%' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td className="fw-medium">{user.nome}</td>
                <td>{user.email}</td>
                <td>
                  <span className={getBadgeClass(user.status)}>{user.status}</span>
                </td>
                <td className="text-end">
                  <button
                    type="button"
                    onClick={() => handleEdit(user)}
                    className="btn btn-sm btn-outline-primary me-1"
                  >
                    Editar
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(user.id)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}