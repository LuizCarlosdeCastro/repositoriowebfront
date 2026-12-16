import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';

export function useLista(caminho) {
  const [dados, setDados] = useState([]);
  const [erro, setErro] = useState('');
  const recarregar = useCallback(
    () => api(caminho).then(setDados).catch((e) => setErro(e.message)),
    [caminho],
  );
  useEffect(() => { recarregar(); }, [recarregar]);
  return [dados, recarregar, erro];
}

export const lerImagem = (arquivo) => new Promise((ok, falha) => {
  if (!arquivo?.type.startsWith('image/') || arquivo.size > 2_000_000) return falha(new Error('Envie uma imagem de até 2 MB.'));
  const leitor = new FileReader();
  leitor.onload = () => ok(leitor.result);
  leitor.readAsDataURL(arquivo);
});

/* campos: { name, label, type, options, required } */
export function Formulario({ titulo, campos, onSalvar, botao = 'Salvar', inicial = {}, aoSair }) {
  const [valores, setValores] = useState(inicial);
  const [aviso, setAviso] = useState(null);
  const mudar = (name, value) => setValores((v) => ({ ...v, [name]: value }));

  const enviar = async (e) => {
    e.preventDefault();
    const form = e.target;
    try {
      await onSalvar(valores);
      setValores(inicial);
      form.reset();
      setAviso({ tipo: 'success', texto: 'Salvo.' });
    } catch (err) {
      setAviso({ tipo: 'danger', texto: err.message });
    }
  };

  return (
    <form onSubmit={enviar} className="card shadow-sm border-0 p-3 mb-3">
      <h2 className="h5">{titulo}</h2>
      <div className="row g-2">
        {campos.map(({ name, label, type = 'text', options, required = true }) => {
          const comum = { id: titulo + name, required, value: valores[name] ?? '', onChange: (e) => mudar(name, e.target.value) };
          return (
            <div className="col-md-4" key={name}>
              <label className="form-label mb-1" htmlFor={comum.id}>{label}</label>
              {type === 'file' ? (
                <input id={comum.id} className="form-control" type="file" accept="image/*" required={required}
                  onChange={(e) => {
                    const arquivo = e.target.files[0];
                    if (!arquivo) return mudar(name, '');
                    lerImagem(arquivo).then((v) => mudar(name, v))
                      .catch((err) => { e.target.value = ''; mudar(name, ''); setAviso({ tipo: 'danger', texto: err.message }); });
                  }} />
              ) : options ? (
                <select className="form-select" {...comum}>
                  <option value="">Selecione</option>
                  {options.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}
                </select>
              ) : (
                <input className="form-control" type={type} step="any" {...comum}
                  onBlur={aoSair && ((e) => aoSair(name, e.target.value, mudar))} />
              )}
            </div>
          );
        })}
      </div>
      {aviso && <div className={`alert alert-${aviso.tipo} py-2 mt-3 mb-0`} role="alert">{aviso.texto}</div>}
      <button className="btn btn-primary mt-3 align-self-start">{botao}</button>
    </form>
  );
}

/* colunas: [titulo, funcao(linha)] */
export function Tabela({ colunas, linhas }) {
  return (
    <div className="table-responsive mb-4">
      <table className="table table-custom table-striped table-hover table-bordered align-middle mb-0">
        <thead><tr>{colunas.map(([t]) => <th key={t}>{t}</th>)}</tr></thead>
        <tbody>
          {linhas.map((l) => <tr key={l.id}>{colunas.map(([t, f]) => <td key={t}>{f(l)}</td>)}</tr>)}
          {!linhas.length && <tr><td colSpan={colunas.length}>Nada cadastrado ainda.</td></tr>}
        </tbody>
      </table>
    </div>
  );
}

/* lista que se atualiza sozinha a cada 8 segundos */
export function usePolling(caminho) {
  const [dados, recarregar, erro] = useLista(caminho);
  useEffect(() => {
    const t = setInterval(recarregar, 8000);
    return () => clearInterval(t);
  }, [recarregar]);
  return [dados, recarregar, erro];
}

const cores = { PENDENTE: 'badge-pendente', ACEITO: 'badge-ativo', RECUSADO: 'badge-inativo', CANCELADO: 'badge-inativo' };

export function CartaoPedido({ pedido: p, children }) {
  return (
    <article className="card p-3 mb-3">
      <div className="d-flex justify-content-between gap-2">
        <h2 className="h6 mb-1">Pedido #{p.id}, {new Date(p.data).toLocaleString('pt-BR')}</h2>
        <span className={`badge align-self-start ${cores[p.status]}`}>{p.status.toLowerCase()}</span>
      </div>
      <p className="mb-1">{p.itens.map((i) => `${i.quantidade}x ${i.produtoNome}`).join(', ')}</p>
      <p className="text-secondary mb-2">
        {p.enderecoLogradouro}, {p.enderecoNumero}, {p.enderecoBairro}, {p.enderecoCidade}/{p.enderecoUf}, CEP {p.enderecoCep}
      </p>
      {p.dataEntrega && <p className="fw-bold">Entrega em {p.dataEntrega.split('-').reverse().join('/')}</p>}
      <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
        <strong>{Number(p.total).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</strong>
        <div className="d-flex gap-2">{children}</div>
      </div>
    </article>
  );
}
