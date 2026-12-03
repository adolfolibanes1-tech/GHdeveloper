'use strict';
(() => {
  const $ = id => document.getElementById(id);
  const menu = $('menu'), nav = $('nav'), chat = $('chat');
  menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); nav.classList.toggle('open', open); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }));
  document.querySelectorAll('[data-specialty]').forEach(button => button.addEventListener('click', () => { $('specialty').value = button.dataset.specialty; $('consulta').scrollIntoView(); $('specialty').focus({preventScroll:true}); }));
  $('booking').addEventListener('submit', event => {
    event.preventDefault();
    if (!$('booking').reportValidity()) return;
    const name = $('name').value.trim();
    if (!name) { $('name').setCustomValidity('Informe um nome fictício.'); $('name').reportValidity(); return; }
    $('result').textContent = `${name}, este é o resumo da sua simulação:\nEspecialidade: ${$('specialty').value}\nPeríodo: ${$('period').value}\n\nNenhuma consulta foi agendada. Em uma implantação real, a equipe precisaria confirmar data e horário.`;
    $('result').hidden = false;
  });
  $('name').addEventListener('input', () => $('name').setCustomValidity(''));
  $('booking').addEventListener('input', () => { $('result').hidden = true; });
  function say(text, user = false) { const p = document.createElement('p'); p.className = 'bubble' + (user ? ' user' : ''); p.textContent = text; $('messages').append(p); $('messages').scrollTop = $('messages').scrollHeight; }
  function options(items) { $('chat-options').replaceChildren(); items.forEach(([label, action]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', () => { say(label, true); action(); }); $('chat-options').append(b); }); }
  function home() { options([['Solicitar consulta', specialties], ['Horários', () => { say('Horários ilustrativos: segunda a sexta, das 8h às 18h; sábado, das 8h às 12h. Não há atendimento real conectado.'); home(); }], ['Falar com a equipe', () => { say('Nesta demonstração não há equipe humana conectada. Em um projeto comercial, esta etapa pode encaminhar a conversa à central de atendimento.'); home(); }]]); }
  function specialties() { say('Qual especialidade você quer conhecer?'); options(['Clínica geral','Pediatria','Nutrição','Dermatologia'].map(area => [area, () => { say('Qual é o seu período de preferência?'); options(['Manhã','Tarde','Sem preferência'].map(period => [period, () => { say(`Resumo: ${area}, período: ${period}. Esta é apenas uma simulação; nenhum horário foi reservado.`); options([['Preencher formulário', () => { $('specialty').value = area; $('period').value = period; chat.close(); $('consulta').scrollIntoView(); $('name').focus({preventScroll:true}); }], ['Voltar ao início', home]]); }])); }])); }
  function reset() { $('messages').replaceChildren(); say('Olá! Sou o assistente demonstrativo da Aurora. Não realizo atendimento médico ou agendamento real. Como posso ajudar a explorar o projeto?'); home(); }
  $('chat-launch').addEventListener('click', () => chat.showModal());
  document.querySelectorAll('[data-chat]').forEach(b => b.addEventListener('click', () => chat.showModal()));
  $('chat-close').addEventListener('click', () => chat.close());
  $('chat-reset').addEventListener('click', reset);
  $('privacy-open').addEventListener('click', () => $('privacy').showModal());
  $('privacy-close').addEventListener('click', () => $('privacy').close());
  reset();
})();
