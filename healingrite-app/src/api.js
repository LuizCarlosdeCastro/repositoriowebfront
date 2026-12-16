export const API_URL = (import.meta.env.VITE_API_URL || 'https://repositoriowebback.onrender.com').replace(/\/+$/, '');

export async function api(caminho, metodo = 'GET', corpo) {
  let resposta;
  try {
    resposta = await fetch(API_URL + caminho, {
      method: metodo,
      headers: corpo && { 'Content-Type': 'application/json' },
      body: corpo && JSON.stringify(corpo),
    });
  } catch {
    throw new Error('Sem conexão com o servidor. O back-end está rodando?');
  }
  const texto = await resposta.text();
  const dados = texto ? JSON.parse(texto) : null;
  if (!resposta.ok) {
    throw new Error(dados?.errors ? Object.values(dados.errors).join('. ') : dados?.message || 'Não foi possível concluir.');
  }
  return dados;
}

export const usuarioLogado = () => JSON.parse(sessionStorage.getItem('farmacia.usuario'));
export const salvarSessao = (u) => sessionStorage.setItem('farmacia.usuario', JSON.stringify(u));
export const sair = () => {
  sessionStorage.removeItem('farmacia.usuario');
  window.location.assign('/login');
};
export const reais = (v) => Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const ehCliente = (u) => u.tipoUsuario === 'CLIENTE';
export const inicio = (u) => (ehCliente(u) ? '/loja' : '/dashboard');
