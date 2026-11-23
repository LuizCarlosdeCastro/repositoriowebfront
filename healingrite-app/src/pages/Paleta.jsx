import { Link } from 'react-router-dom';
import paletaImg from '../assets/images/paletafarm.png';

export default function Paleta() {
  return (
    <div className="container my-4" style={{ maxWidth: '860px' }}>
      <div className="p-4 bg-white border rounded shadow-sm">
        <h1 className="h3 fw-bold text-dark mb-3">Paleta de Cores do Projeto</h1>
        <p className="text-secondary">
          Cores base para a identidade visual da farmácia, escolhidas pois as tonalidades de verde e
          branco dão a impressão de ser uma paleta relacionada à saúde, farmácia, hospital.
        </p>

        <picture>
          <img src={paletaImg} alt="imagem paleta de cores" />
        </picture>

        <div className="mt-4">
          <Link to="/" className="text-decoration-none fw-semibold text-primary">
            &larr; Voltar para o Início
          </Link>
        </div>
      </div>
    </div>
  );
}