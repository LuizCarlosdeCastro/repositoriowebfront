import { Link } from 'react-router-dom';
import LoginForm from '../components/LoginForm';
import { Marca } from '../components/Shell';

export default function Login() {
  return (
    <div className="entrada">
      <section className="entrada-capa">
        <Marca />
        <h1>Seus remédios, pedidos de casa.</h1>
        <p>Clientes compram e acompanham pedidos. A equipe cuida do estoque e das entregas.</p>
        <Link to="/paleta">Ver a paleta do projeto</Link>
      </section>
      <section className="entrada-form"><LoginForm /></section>
    </div>
  );
}
