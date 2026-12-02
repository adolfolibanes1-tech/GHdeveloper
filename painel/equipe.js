import { projectUrl, publishableKey } from './config.js';

const endpoint = projectUrl.replace(/\/$/, '');
const pronto = /^https:\/\/[a-z0-9]+\.supabase\.co$/.test(endpoint) &&
  publishableKey.startsWith('sb_publishable_');
const login = $('loginEquipe');
const acoes = $('voltar').parentElement;
let sessao = null;
let operador = null;
let revisao = null;

async function api(path, { method = 'GET', data, token, prefer } = {}) {
  const headers = { apikey: publishableKey };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (data) headers['Content-Type'] = 'application/json';
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(endpoint + path, {
    method, headers, body: data ? JSON.stringify(data) : undefined, cache: 'no-store'
  });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.status === 204 ? null : response.json();
}

async function tokenAtual() {
  if (sessao.expires_at > Date.now() / 1000 + 30) return sessao.access_token;
  sessao = await api('/auth/v1/token?grant_type=refresh_token', {
    method: 'POST', data: { refresh_token: sessao.refresh_token }
  });
  return sessao.access_token;
}

function exibirPainel() {
  login.hidden = !!operador;
  for (const id of ['dadosCliente', 'chamadasEquipe', 'nav', 'sairOp']) $(id).hidden = !operador;
  acoes.hidden = !operador;
  $('opNome').value = operador?.nome || '';
  $('consultor').value = operador?.nome || '';
  $('sessaoOp').textContent = operador ? 'Operador: ' + operador.nome :
    pronto ? 'Entre com sua conta da equipe.' : 'Acesso da equipe aguardando configuração.';
  render();
}

async function listarChamadas() {
  const token = await tokenAtual();
  const registros = await api('/rest/v1/atendimentos?select=numero,revisao,atualizado_em,cliente,status&order=atualizado_em.desc', { token });
  const lista = $('historicoChamadas');
  lista.replaceChildren();
  if (!registros.length) lista.textContent = 'Nenhum atendimento salvo.';
  for (const registro of registros) {
    const linha = document.createElement('div');
    linha.className = 'row';
    const texto = document.createElement('p');
    texto.textContent = [registro.cliente || 'Sem cliente', registro.status || 'Em conversa',
      new Date(registro.atualizado_em).toLocaleString('pt-BR')].join(' • ');
    const abrir = document.createElement('button');
    abrir.textContent = 'Reabrir';
    abrir.onclick = buscarAtendimento.bind(null, registro.numero);
    linha.append(texto, abrir);
    lista.append(linha);
  }
}

async function buscarAtendimento(id) {
  if (!confirm('Reabrir este atendimento? Salve alterações do atendimento atual antes de continuar.')) return;
  $('chamadasEquipe').inert = true;
  try {
    const token = await tokenAtual();
    const [registro] = await api('/rest/v1/atendimentos?select=conteudo,revisao&numero=eq.' + encodeURIComponent(id), { token });
    if (!registro) throw new Error('Atendimento indisponível');
    for (const campo of fields) {
      if (campo.type === 'checkbox') campo.checked = false;
      else if (campo.tagName === 'SELECT') campo.selectedIndex = 0;
      else campo.value = '';
    }
    restaurar(registro.conteudo);
    revisao = registro.revisao;
    assinada = false;
    for (const campo of ['assinatura', 'fotos']) $(campo).value = '';
    for (const campo of ['assinaturas', 'preview', 'contrato']) $(campo).replaceChildren();
    $('consultor').value = operador.nome;
    ir(0);
    aviso('Atendimento reaberto.');
  } catch {
    aviso('Não foi possível reabrir o atendimento.');
  } finally {
    $('chamadasEquipe').inert = false;
  }
}

login.onsubmit = async event => {
  event.preventDefault();
  if (!pronto) return;
  $('entrarOp').disabled = true;
  try {
    sessao = await api('/auth/v1/token?grant_type=password', {
      method: 'POST', data: { email: val('emailEquipe'), password: $('senhaEquipe').value }
    });
    const [membro] = await api('/rest/v1/equipe?select=nome', { token: sessao.access_token });
    if (!membro) throw new Error('Conta sem acesso');
    operador = membro;
    login.reset();
    exibirPainel();
    try { await listarChamadas(); }
    catch { aviso('Login confirmado. O histórico não pôde ser carregado.'); }
  } catch {
    sessao = null;
    $('senhaEquipe').value = '';
    aviso('Não foi possível entrar. Confira a conta cadastrada e a senha.');
  } finally {
    $('entrarOp').disabled = false;
  }
};

$('guardarChamada').onclick = async () => {
  if (!operador) return;
  if (!val('cliente') && !val('razao')) return aviso('Informe o nome do cliente antes de salvar.');
  const dados = pacote();
  const anterior = revisao;
  const seletor = 'numero=eq.' + encodeURIComponent(dados.numero) + '&revisao=eq.' + anterior;
  const data = {
    cliente: val('razao') || val('cliente'), status: val('status'),
    conteudo: dados, revisao: anterior === null ? 1 : anterior + 1,
    atualizado_em: new Date().toISOString()
  };
  $('chamadasEquipe').inert = true;
  acoes.inert = true;
  try {
    const token = await tokenAtual();
    const [registro] = await api('/rest/v1/atendimentos' + (anterior === null ? '' : '?' + seletor), {
      method: anterior === null ? 'POST' : 'PATCH', token, prefer: 'return=representation',
      data: anterior === null ? { ...data, numero: dados.numero } : data
    });
    if (!registro) return aviso('Este atendimento mudou em outra sessão. Reabra o histórico antes de salvar outra alteração.');
    if (numero === dados.numero) revisao = registro.revisao;
    aviso('Atendimento salvo.');
    try { await listarChamadas(); }
    catch { aviso('Atendimento salvo. O histórico não pôde ser atualizado.'); }
  } catch {
    aviso('Não foi possível salvar. Confira a conexão e a sessão da equipe.');
  } finally {
    $('chamadasEquipe').inert = false;
    acoes.inert = false;
  }
};

const novo = $('novo').onclick;
$('novo').onclick = () => {
  const anterior = numero;
  novo();
  if (numero !== anterior) {
    revisao = null;
    $('consultor').value = operador.nome;
    render();
  }
};
$('importar').addEventListener('change', () => { revisao = null; });
$('sairOp').onclick = async () => {
  if (!confirm('Sair do painel? Alterações que ainda não foram salvas serão perdidas.')) return;
  try { await api('/auth/v1/logout?scope=local', { method: 'POST', token: sessao.access_token }); }
  catch {}
  finally { window.location.reload(); }
};
$('entrarOp').disabled = !pronto;
exibirPainel();

const recuperar = $('pedirRecuperacao');
const redefinir = $('redefinirSenha');
const enderecoPainel = 'https://ghdeveloper.com.br/painel/';
const fragmento = new URLSearchParams(window.location.hash.slice(1));
let tokenRecuperacao = fragmento.get('type') === 'recovery' ? fragmento.get('access_token') : null;
if (fragmento.has('access_token') || fragmento.has('error') || fragmento.has('error_code')) {
  window.history.replaceState(null, '', window.location.pathname);
}

recuperar.disabled = !pronto;
recuperar.onclick = async () => {
  const email = $('emailEquipe');
  if (!email.reportValidity()) return;
  recuperar.disabled = true;
  try {
    await api('/auth/v1/recover?redirect_to=' + encodeURIComponent(enderecoPainel), {
      method: 'POST', data: { email: email.value.trim() }
    });
    aviso('Se o e-mail estiver cadastrado, confira a caixa de entrada e o spam.');
  } catch {
    aviso('Não foi possível solicitar a recuperação agora. Tente novamente mais tarde.');
  } finally {
    recuperar.disabled = false;
  }
};

if (pronto && tokenRecuperacao) {
  login.hidden = true;
  redefinir.hidden = false;
  $('sessaoOp').textContent = 'Escolha uma nova senha para sua conta.';
} else if (fragmento.has('error') || fragmento.has('error_code') || fragmento.get('type') === 'recovery') {
  aviso('O link de recuperação é inválido ou expirou. Solicite outro.');
}

redefinir.onsubmit = async event => {
  event.preventDefault();
  if (!pronto || !tokenRecuperacao) return;
  const senha = $('novaSenha').value;
  if (senha !== $('confirmarSenha').value) {
    aviso('As senhas precisam ser iguais.');
    return;
  }
  const botao = redefinir.querySelector('button[type="submit"]');
  botao.disabled = true;
  try {
    await api('/auth/v1/user', {
      method: 'PUT', token: tokenRecuperacao, data: { password: senha }
    });
  } catch {
    aviso('Não foi possível salvar a senha. Confira se ela é diferente da anterior e se o link ainda está válido.');
    botao.disabled = false;
    return;
  }
  try { await api('/auth/v1/logout?scope=local', { method: 'POST', token: tokenRecuperacao }); }
  catch {}
  tokenRecuperacao = null;
  redefinir.reset();
  redefinir.hidden = true;
  exibirPainel();
  aviso('Senha atualizada. Entre com seu e-mail e a nova senha.');
};
