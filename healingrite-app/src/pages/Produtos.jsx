import { api, reais } from '../api';
import { Formulario, Tabela, useLista, lerImagem } from '../components/ui';

const simNao = [{ id: 'false', nome: 'Não' }, { id: 'true', nome: 'Sim' }];

export default function Produtos() {
  const [produtos, recarregar, erro] = useLista('/produtos');
  const [categorias, recarregarCat] = useLista('/categorias');
  const [fabricantes, recarregarFab] = useLista('/fabricantes');
  const salvar = (caminho, depois) => async (v) => { await api(caminho, 'POST', v); await depois(); };
  const excluir = (id) => window.confirm('Excluir este produto?') &&
    api(`/produtos/${id}`, 'DELETE').then(recarregar).catch((e) => alert(e.message));

  const enviarFoto = (id, imagem) => api(`/produtos/${id}/imagem`, 'PUT', { imagem });
  const trocarFoto = (id, arquivo) => arquivo && lerImagem(arquivo)
    .then((imagem) => enviarFoto(id, imagem)).then(recarregar).catch((e) => alert(e.message));
  const criar = async ({ imagem, ...dados }) => {
    const novo = await api('/produtos', 'POST', dados);
    if (imagem) await enviarFoto(novo.id, imagem);
    await recarregar();
  };

  return (
    <div className="container my-4">
      <h1 className="h3 fw-bold">Produtos e estoque</h1>
      {erro && <div className="alert alert-danger">{erro}</div>}
      <Tabela linhas={produtos} colunas={[
        ['Foto', (p) => (
          <label className="foto-produto">
            {p.imagem ? <img src={p.imagem} alt={p.nome} /> : <span>+ foto</span>}
            <input type="file" accept="image/*" className="visually-hidden" aria-label={`Foto de ${p.nome}`}
              onChange={(e) => trocarFoto(p.id, e.target.files[0])} />
          </label>
        )],
        ['Produto', (p) => p.nome], ['Categoria', (p) => p.categoriaNome], ['Fabricante', (p) => p.fabricanteNome],
        ['Preço', (p) => reais(p.preco)],
        ['Estoque', (p) => <span className={`badge ${p.estoque <= p.estoqueMinimo ? 'badge-pendente' : 'badge-ativo'}`}>{p.estoque}</span>],
        ['Receita', (p) => (p.exigeReceita ? 'Exige' : 'Livre')],
        ['Ações', (p) => <button className="btn btn-sm btn-outline-danger" onClick={() => excluir(p.id)}>Excluir</button>],
      ]} />
      <Formulario titulo="Novo produto" onSalvar={criar} campos={[
        { name: 'nome', label: 'Nome' }, { name: 'preco', label: 'Preço', type: 'number' },
        { name: 'estoqueMinimo', label: 'Estoque mínimo', type: 'number' },
        { name: 'categoriaId', label: 'Categoria', options: categorias },
        { name: 'fabricanteId', label: 'Fabricante', options: fabricantes },
        { name: 'exigeReceita', label: 'Exige receita?', options: simNao },
        { name: 'imagem', label: 'Foto do remédio (opcional)', type: 'file', required: false },
      ]} />
      <Formulario titulo="Entrada de lote" onSalvar={salvar('/lotes', recarregar)} campos={[
        { name: 'produtoId', label: 'Produto', options: produtos }, { name: 'codigo', label: 'Código do lote' },
        { name: 'validade', label: 'Validade', type: 'date' }, { name: 'quantidade', label: 'Quantidade', type: 'number' },
      ]} />
      <Formulario titulo="Nova categoria" onSalvar={salvar('/categorias', recarregarCat)} campos={[{ name: 'nome', label: 'Nome' }]} />
      <Formulario titulo="Novo fabricante" onSalvar={salvar('/fabricantes', recarregarFab)} campos={[{ name: 'nome', label: 'Nome' }]} />
    </div>
  );
}
