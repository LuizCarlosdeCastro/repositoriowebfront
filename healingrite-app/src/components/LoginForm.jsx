import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LoginForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReset = () => {
    setFormData({ nome: '', email: '', password: '' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="card shadow-sm border-0 w-100 mx-auto" style={{ maxWidth: '420px' }}>
      <div className="card-body p-4">
        <h1 className="h4 text-center fw-bold text-dark mb-4">Formulário de cadastro</h1>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="nome" className="form-label fw-bold">
              Nome
            </label>
            <input
              type="text"
              className="form-control"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
              placeholder="Digite seu nome"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              E-mail
            </label>
            <input
              type="email"
              className="form-control"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Digite seu email"
            />
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="form-label">
              Senha
            </label>
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              minLength={6}
              maxLength={18}
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Digite sua senha"
            />
          </div>

          <div className="row g-2">
            <div className="col-8">
              <button type="submit" className="btn btn-primary w-100 fw-semibold">
                Enviar
              </button>
            </div>
            <div className="col-4">
              <button
                type="button"
                onClick={handleReset}
                className="btn btn-outline-secondary w-100"
              >
                Limpar
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}