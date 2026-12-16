import { api } from '../api';
import { Formulario, Tabela, useLista } from '../components/ui';

export default function Clientes() {
  const [clientes, recarregar, erro] = useLista('/clientes');
  const [receitas, recarregarReceitas] = useLista('/receitas');

  return (
    <div className="container my-4">
      <h1 className="h3 fw-bold">Clientes e receitas</h1>
      {erro && <div className="alert alert-danger">{erro}</div>}
      <Tabela linhas={clientes} colunas={[
        ['Nome', (c) => c.nome], ['E-mail', (c) => c.email || '-'], ['CPF', (c) => c.cpf || 'não informado'],
        ['Telefone', (c) => c.telefone || 'não informado'],
        ['Cidade', (c) => [c.enderecoCidade, c.enderecoUf].filter(Boolean).join('/')],
      ]} />
      <Formulario titulo="Registrar receita"
        onSalvar={async (v) => { await api('/receitas', 'POST', v); await recarregarReceitas(); }}
        campos={[
          { name: 'clienteId', label: 'Cliente', options: clientes }, { name: 'medico', label: 'Médico' },
          { name: 'crm', label: 'CRM' }, { name: 'dataEmissao', label: 'Data de emissão', type: 'date' },
        ]} />
      <Tabela linhas={receitas} colunas={[
        ['Cliente', (r) => r.clienteNome], ['Médico', (r) => `${r.medico} (${r.crm})`],
        ['Emissão', (r) => r.dataEmissao], ['Situação', (r) => (r.utilizada ? 'Utilizada' : 'Disponível')],
      ]} />
    </div>
  );
}
