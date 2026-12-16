import { api } from './api';

/* Completa o endereço pelo CEP (ViaCEP, via back-end). */
export async function enderecoPorCep(cep) {
  const d = cep.replace(/\D/g, '');
  if (d.length !== 8) return null;
  const e = await api(`/usuarios/cep/${d}`).catch(() => null);
  return e?.localidade ? { cep: d, logradouro: e.logradouro, bairro: e.bairro, cidade: e.localidade, uf: e.uf } : null;
}

/* GPS -> CEP (OpenStreetMap), como no EcoCiclo. */
export async function cepPorLocalizacao() {
  const { coords } = await new Promise((ok, falha) => {
    if (!navigator.geolocation) return falha(new Error('Sem suporte a localização.'));
    navigator.geolocation.getCurrentPosition(ok, () => falha(new Error('Não foi possível obter sua localização. Digite o CEP.')), { timeout: 15000 });
  });
  const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${coords.latitude}&lon=${coords.longitude}`);
  const cep = (await r.json()).address?.postcode?.replace(/\D/g, '');
  if (cep?.length !== 8) throw new Error('CEP não encontrado para este local. Digite o CEP.');
  return cep;
}
