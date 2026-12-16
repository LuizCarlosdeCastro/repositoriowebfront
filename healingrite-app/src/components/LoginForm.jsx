import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, inicio, salvarSessao } from '../api';
import { Formulario } from './ui';

const email = { name: 'email', label: 'E-mail', type: 'email' };
const senha = { name: 'senha', label: 'Senha', type: 'password' };
const codigo = { name: 'codigo', label: 'Código recebido por e-mail' };
const telas = {
  entrar: ['Entrar', [{ name: 'email', label: 'E-mail' }, senha]],
  cadastro: ['Criar conta', [{ name: 'nome', label: 'Nome' }, email, { ...senha, label: 'Senha (mínimo 6)' }]],
  confirmar: ['Confirmar e-mail', [email, codigo]],
  esqueci: ['Recuperar senha', [email]],
  redefinir: ['Nova senha', [email, codigo, { ...senha, label: 'Nova senha' }]],
};

export default function LoginForm() {
  const navigate = useNavigate();
  const [tela, setTela] = useState('entrar');
  const [endereco, setEndereco] = useState('');
  const ir = (nova, para = endereco) => { setEndereco(para); setTela(nova); };

  const enviar = async (v) => {
    if (tela === 'entrar') {
      try {
        const u = await api('/usuarios/login', 'POST', { login: v.email, senha: v.senha });
        salvarSessao(u);
        navigate(inicio(u));
      } catch (e) {
        if (!e.message.startsWith('Confirme')) throw e;
        await api('/usuarios/codigo', 'POST', { email: v.email });
        ir('confirmar', v.email);
      }
    } else if (tela === 'cadastro') {
      if (v.senha.length < 6) throw new Error('A senha precisa de 6 caracteres.');
      await api('/usuarios/save', 'POST', { ...v, login: v.email });
      ir('confirmar', v.email);
    } else if (tela === 'esqueci') {
      await api('/usuarios/codigo', 'POST', v);
      ir('redefinir', v.email);
    } else {
      await api(`/usuarios/${tela}`, 'POST', v);
      ir('entrar', v.email);
    }
  };

  const [titulo, campos] = telas[tela];
  return (
    <div className="w-100">
      <Formulario key={tela} titulo={titulo} botao={titulo} campos={campos} onSalvar={enviar} inicial={endereco ? { email: endereco } : {}} />
      {['entrar', 'cadastro', 'esqueci'].filter((t) => t !== tela).map((t) => (
        <button key={t} className="btn btn-link" onClick={() => ir(t)}>{telas[t][0]}</button>
      ))}
    </div>
  );
}
