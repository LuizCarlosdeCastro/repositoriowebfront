import { useEffect, useState } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import { api, reais } from '../api';
import { cepPorLocalizacao, enderecoPorCep } from '../cep';

const campos = [['cep', 'CEP'], ['logradouro', 'Rua'], ['numero', 'Número'], ['bairro', 'Bairro'], ['cidade', 'Cidade'], ['uf', 'UF']];

export default function Carrinho() {
  const { carrinho, setCarrinho, usuario } = useOutletContext();
  const navigate = useNavigate();
  const [end, setEnd] = useState({});
  const [receita, setReceita] = useState('');
  const [aviso, setAviso] = useState('');
  const exige = carrinho.some((i) => i.exigeReceita);
  const total = carrinho.reduce((s, i) => s + i.preco * i.quantidade, 0);

  const [dados, setDados] = useState({ cpf: '', telefone: '' });

  // preenche com o que o cliente já informou antes
  useEffect(() => {
    api(`/clientes/conta/${usuario.id}`).then((c) => {
      setDados({ cpf: c.cpf ?? '', telefone: c.telefone ?? '' });
      if (c.enderecoCep) {
        setEnd({ cep: c.enderecoCep, logradouro: c.enderecoLogradouro, numero: c.enderecoNumero,
          bairro: c.enderecoBairro, cidade: c.enderecoCidade, uf: c.enderecoUf });
      }
    }).catch((e) => setAviso(e.message));
  }, [usuario.id]);

  const completar = async (cep) => {
    const e = await enderecoPorCep(cep);
    if (e) setEnd((atual) => ({ ...atual, ...e }));
    setAviso(e ? '' : 'CEP não encontrado. Preencha o endereço.');
  };
  const mudar = (campo, valor) => {
    const v = campo === 'cep' ? valor.replace(/\D/g, '').slice(0, 8) : valor;
    setEnd((atual) => ({ ...atual, [campo]: v }));
    if (campo === 'cep' && v.length === 8) completar(v);
  };
  const localizar = async () => {
    setAviso('Localizando...');
    try {
      const cep = await cepPorLocalizacao();
      setEnd((atual) => ({ ...atual, cep }));
      await completar(cep);
    } catch (e) {
      setAviso(e.message);
    }
  };
  const anexar = (arquivo) => {
    setReceita('');
    if (!arquivo) return;
    if (!arquivo.type.startsWith('image/') || arquivo.size > 2_000_000) return setAviso('Envie uma imagem de até 2 MB.');
    const leitor = new FileReader();
    leitor.onload = () => setReceita(leitor.result);
    leitor.readAsDataURL(arquivo);
  };
  const enviar = async (ev) => {
    ev.preventDefault();
    try {
      if (exige) await api(`/clientes/conta/${usuario.id}`, 'PUT', { ...end, ...dados });
      await api('/pedidos', 'POST', {
        ...end, clienteId: usuario.id, receita: exige ? receita : null,
        itens: carrinho.map((i) => ({ produtoId: i.id, quantidade: i.quantidade })),
      });
      setCarrinho([]);
      navigate('/compras');
    } catch (e) {
      setAviso(e.message);
    }
  };

  if (!carrinho.length) return <div className="container my-5 text-center"><p>Seu carrinho está vazio.</p><Link className="btn btn-primary" to="/loja">Ver produtos</Link></div>;

  return (
    <form className="container my-4" onSubmit={enviar}>
      <h1 className="h3">Finalizar pedido</h1>
      <div className="row g-4">
        <div className="col-lg-7">
          <section className="card p-3 mb-3">
            <div className="d-flex justify-content-between mb-2">
              <h2 className="h5">Endereço de entrega</h2>
              <button type="button" className="btn btn-sm btn-outline-secondary" onClick={localizar}>Usar minha localização</button>
            </div>
            <div className="row g-2">
              {campos.map(([c, rotulo]) => (
                <div className="col-md-4" key={c}>
                  <label className="form-label mb-1" htmlFor={c}>{rotulo}</label>
                  <input id={c} className="form-control" required={c !== 'bairro'} value={end[c] ?? ''} onChange={(e) => mudar(c, e.target.value)} />
                </div>
              ))}
            </div>
          </section>
          {exige && (
            <section className="card p-3 mb-3">
              <h2 className="h5">Seus dados</h2>
              <p className="text-secondary mb-2">Obrigatórios para remédio com receita. Ficam salvos para o próximo pedido.</p>
              <div className="row g-2">
                <div className="col-md-6">
                  <label className="form-label mb-1" htmlFor="cpf">CPF (11 números)</label>
                  <input id="cpf" className="form-control" required inputMode="numeric" pattern="\d{11}" value={dados.cpf}
                    onChange={(e) => setDados({ ...dados, cpf: e.target.value.replace(/\D/g, '').slice(0, 11) })} />
                </div>
                <div className="col-md-6">
                  <label className="form-label mb-1" htmlFor="telefone">Telefone</label>
                  <input id="telefone" className="form-control" required type="tel" value={dados.telefone}
                    onChange={(e) => setDados({ ...dados, telefone: e.target.value })} />
                </div>
              </div>
            </section>
          )}
          {exige && (
            <section className="card p-3">
              <label className="h5" htmlFor="receita">Foto da receita</label>
              <p className="text-secondary mb-2">Um item do carrinho exige receita. A farmácia confere antes de aceitar.</p>
              <input id="receita" className="form-control" type="file" accept="image/*" required onChange={(e) => anexar(e.target.files[0])} />
              {receita && <img className="receita-previa mt-2" src={receita} alt="Receita anexada" />}
            </section>
          )}
        </div>
        <aside className="col-lg-5">
          <div className="card p-3">
            <h2 className="h5">Resumo</h2>
            {carrinho.map((i) => (
              <div className="d-flex justify-content-between mb-2 gap-2" key={i.id}>
                <span>{i.quantidade}x {i.nome}</span>
                <span>{reais(i.preco * i.quantidade)}{' '}
                  <button type="button" className="btn btn-sm btn-link text-danger" onClick={() => setCarrinho(carrinho.filter((x) => x.id !== i.id))}>remover</button>
                </span>
              </div>
            ))}
            <p className="preco border-top pt-2">Total: {reais(total)}</p>
            {aviso && <div className="alert alert-warning py-2" role="alert">{aviso}</div>}
            <button className="btn btn-primary btn-lg">Enviar pedido</button>
          </div>
        </aside>
      </div>
    </form>
  );
}
