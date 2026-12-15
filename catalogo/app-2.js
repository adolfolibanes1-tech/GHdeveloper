
// Opções adicionais de personalização e planejamento.
const initialFontNames=['Sistema','Georgia','Trebuchet MS','Courier New','Verdana','Arial'];
const webFonts=[['Inter','sans-serif'],['Manrope','sans-serif'],['Montserrat','sans-serif'],['Poppins','sans-serif'],['Lato','sans-serif'],['Roboto','sans-serif'],['Open Sans','sans-serif'],['Nunito','sans-serif'],['Raleway','sans-serif'],['Oswald','sans-serif'],['Bebas Neue','sans-serif'],['Playfair Display','serif'],['Lora','serif'],['Merriweather','serif'],['Cormorant Garamond','serif'],['DM Serif Display','serif'],['Space Grotesk','sans-serif'],['IBM Plex Mono','monospace']];
const fontNames=[...initialFontNames];
webFonts.forEach(([name,fallback])=>{let value=`'${name}', ${fallback}`;fonts.push(value);fontNames.push(name);let o=document.createElement('option');o.value=value;o.textContent=name+' · online';$('font').append(o);});
function elFrom(html){let t=document.createElement('template');t.innerHTML=html.trim();return t.content.firstElementChild;}
const fontExtra=elFrom(`<div class="enhanced"><h4>Tipografia combinada</h4><label class="field">Fonte do texto<select id="bodyfont"></select></label><div id="fontpairs"></div><p class="note">Fontes online são carregadas do Google Fonts quando selecionadas e precisam de internet. Sem conexão, a prévia usa uma fonte alternativa.</p></div>`);
$('font').closest('label').after(fontExtra);
fonts.forEach((f,i)=>{let o=document.createElement('option');o.value=i;o.textContent=fontNames[i]+(i>=6?' · online':'');$('bodyfont').append(o);});
const pairs=[['Moderno','Inter','Manrope'],['Elegante','Playfair Display','Lora'],['Comercial','Montserrat','Open Sans'],['Acolhedor','Poppins','Nunito'],['Técnico','Space Grotesk','IBM Plex Mono'],['Editorial','Cormorant Garamond','Merriweather']];
function fontIndex(name){return Math.max(0,fontNames.indexOf(name));}
$('fontpairs').innerHTML=pairs.map(([label,h,b],i)=>`<button type="button" class="mini-action" data-pair="${i}">${label}</button>`).join('');
const mixBox=elFrom(`<div class="enhanced"><h4>Mesclar cores</h4><p class="note">Combine duas cores em uma cor sólida ou use um degradê na prévia.</p><div class="colors"><label class="colorfield"><input id="mix1" type="color" value="#14232e">Cor 1</label><label class="colorfield"><input id="mix2" type="color" value="#d99a70">Cor 2</label></div><label class="field">Participação da cor 2 <span id="mixpct">50%</span><input type="range" id="mixratio" min="0" max="100" value="50"></label><div id="mixresult" data-space="mix"></div><span class="color-read" id="mixhex"></span><label class="field">Aplicar cor resultante em<select id="mixtarget"><option value="a">Destaque</option><option value="b">Fundo</option><option value="h">Cabeçalho</option><option value="f">Rodapé</option><option value="t">Texto</option></select></label><button type="button" id="applymix" class="mini-action">Aplicar cor</button><label class="field"><input type="checkbox" id="gradient"> Usar degradê no fundo da prévia</label></div>`);
$('colors').after(mixBox);
const cornerBox=elFrom(`<div class="enhanced"><h4>Cantos personalizados</h4><p class="note">Ajuste cada canto em pixels ou escolha uma forma rápida.</p><div id="cornerpresets"></div><div class="cornergrid" id="cornerinputs"></div><label class="field"><input type="checkbox" id="lockcorners" checked> Manter os quatro cantos iguais</label></div>`);
$('radius').closest('label').after(cornerBox);
const shapeField=elFrom(`<label class="field">Forma dos elementos<select id="cornershape"><option value="round">Arredondamento por raio</option><option value="cut">Cantos chanfrados</option><option value="ticket">Recorte nos cantos</option></select></label>`);cornerBox.append(shapeField);
const cornerNames=['Superior esquerdo','Superior direito','Inferior direito','Inferior esquerdo'];
const cornerPresets=[['Reto',[0,0,0,0]],['Suave',[8,8,8,8]],['Redondo',[24,24,24,24]],['Assimétrico',[32,4,32,4]],['Cartão',[20,20,4,4]],['Pílula',[80,80,80,80]]];
$('cornerpresets').innerHTML=cornerPresets.map(([n],i)=>`<button type="button" class="mini-action" data-corner="${i}">${n}</button>`).join('');
$('cornerinputs').innerHTML=cornerNames.map((n,i)=>`<label class="field">${n}<input id="corner${i}" type="number" min="0" max="100" value="10"></label>`).join('');
const compositions=[['split','Texto e imagem lado a lado'],['center','Apresentação centralizada'],['editorial','Editorial com imagem à esquerda'],['catalog','Vitrine com cartões'],['banner','Banner com fundo destacado'],['compact','Abertura compacta'],['gallery','Galeria em destaque'],['service','Lista de serviços'],['dashboard','Painéis e indicadores']];
compositions.slice(4).forEach(([v,n])=>{let o=document.createElement('option');o.value=v;o.textContent=n;$('composition').append(o);});
const headOptions=[['centered','Marca centralizada'],['sticky','Fixo ao rolar'],['minimal','Compacto com destaque']];
const footOptions=[['columns','Colunas de links'],['contact','Contato em destaque'],['simple','Linha simples']];
[[headOptions,'headerstyle'],[footOptions,'footerstyle']].forEach(([arr,id])=>arr.forEach(([v,n])=>{let o=document.createElement('option');o.value=v;o.textContent=n;$(id).append(o);}));
const deviceTools=elFrom(`<div class="preview-tools"><span class="note">Visualização</span><button type="button" class="mini-action" data-device="desktop" aria-pressed="true">Desktop</button><button type="button" class="mini-action" data-device="phone" aria-pressed="false">Celular</button></div>`);
$('preview').before(deviceTools);

const moreThemes=[
{name:'Botânico',use:'Paisagismo, bem-estar e produtos naturais',b:'#f1f4e8',h:'#e1e9d4',f:'#253b2b',t:'#243526',a:'#456b46',ht:'#243526',ft:'#ffffff',ct:'#ffffff',font:6,r:'24px'},
{name:'Luxo Noturno',use:'Joalheria, eventos e marcas premium',b:'#191820',h:'#24212b',f:'#111018',t:'#f5e7cf',a:'#d4ad6a',ht:'#f5e7cf',ft:'#f5e7cf',ct:'#191820',font:17,r:'2px'},
{name:'Azul Institucional',use:'Serviços profissionais e instituições',b:'#eff5ff',h:'#123b72',f:'#102a50',t:'#172b49',a:'#1758ae',ht:'#ffffff',ft:'#ffffff',ct:'#ffffff',font:11,r:'10px'},
{name:'Papel e Tinta',use:'Educação, artigos e editoras',b:'#faf7f0',h:'#fffdf8',f:'#42382c',t:'#302920',a:'#8b452e',ht:'#302920',ft:'#ffffff',ct:'#ffffff',font:18,r:'2px'},
{name:'Coral Criativo',use:'Estúdios, eventos e serviços criativos',b:'#fff3ed',h:'#7a2d26',f:'#4d2324',t:'#492520',a:'#b43e32',ht:'#ffffff',ft:'#ffffff',ct:'#ffffff',font:9,r:'24px'},
{name:'Monocromático',use:'Portfólios, arquitetura e design',b:'#f5f5f5',h:'#ffffff',f:'#202020',t:'#202020',a:'#353535',ht:'#202020',ft:'#ffffff',ct:'#ffffff',font:22,r:'2px'}];
themes.push(...moreThemes);looks.push('center','editorial','split','editorial','gallery','compact');
// Novas estruturas mantêm mapas e ações próprios.
const moreArchs=[
{name:'Site de conteúdo',use:'Blogs, revistas e educação',cta:'Ler conteúdos',tiles:['Artigos','Temas','Busca'],routes:[['/','Destaques e conteúdos recentes'],['/artigos','Lista de artigos'],['/artigos/{slug}','Artigo completo'],['/temas/{slug}','Conteúdo por tema'],['/sobre','Responsáveis pelo conteúdo']]},
{name:'Imobiliário',use:'Imóveis e locações',cta:'Consultar imóvel',tiles:['Comprar','Alugar','Filtros'],routes:[['/','Busca e imóveis em destaque'],['/imoveis','Listagem com filtros'],['/imoveis/{slug}','Detalhes e fotos'],['/contato','Solicitação de visita']]},
{name:'Cursos e eventos',use:'Turmas, oficinas e inscrições',cta:'Inscrever-se',tiles:['Cursos','Datas','Inscrição'],routes:[['/','Cursos e eventos'],['/cursos','Lista de ofertas'],['/cursos/{slug}','Programa, datas e valores'],['/inscricao','Cadastro ou checkout'],['/confirmacao','Confirmação protegida']]},
{name:'Diretório',use:'Guias de empresas e profissionais',cta:'Encontrar opção',tiles:['Categorias','Regiões','Busca'],routes:[['/','Busca principal'],['/categorias/{slug}','Resultados por categoria'],['/perfil/{slug}','Perfil público'],['/contato','Contato com a equipe']]},
{name:'Assinaturas',use:'Planos e serviços recorrentes',cta:'Escolher plano',tiles:['Planos','Benefícios','Dúvidas'],routes:[['/','Apresentação dos planos'],['/planos','Comparação de opções'],['/assinar','Contratação com provedor'],['/conta','Área privada autenticada']]},
{name:'Portal de membros',use:'Conteúdo reservado e clientes',cta:'Acessar área',tiles:['Acesso','Recursos','Suporte'],routes:[['/','Apresentação pública'],['/entrar','Autenticação'],['/area','Área privada'],['/suporte','Atendimento protegido']]},
{name:'Serviços locais',use:'Manutenção, reformas e prestadores',cta:'Pedir orçamento',tiles:['Serviços','Regiões','Orçamento'],routes:[['/','Serviços e regiões'],['/servicos/{slug}','Detalhe do serviço'],['/regioes','Área atendida'],['/orcamento','Solicitação de orçamento']]},
{name:'Franquias e unidades',use:'Redes com várias lojas',cta:'Encontrar unidade',tiles:['Unidades','Serviços','Contato'],routes:[['/','Marca e busca de unidades'],['/unidades','Lista de unidades'],['/unidades/{slug}','Endereço e contato local'],['/contato','Contato institucional']]}];
archs.push(...moreArchs);looks.push('editorial','catalog','center','dashboard','service','dashboard','service','compact');
integrations.push('Editor de conteúdo, busca e categorias. Revisar autoria e URLs dos artigos.','Sincronizar disponibilidade dos imóveis e encaminhar contatos ao responsável.','Validar vagas e pagamentos quando houver. Integrar inscrições e confirmações.','Busca e filtros com dados atualizados. Definir regras de cadastro e moderação.','Integrar cobrança recorrente a provedor e tratar cancelamentos e falhas.','Autenticação, autorização por usuário e proteção dos dados privados.','Formulário por serviço e região com registro e notificação.','Gerenciar dados de cada unidade e contatos locais.');
const modules=[
['FAQ','Perguntas frequentes',[['/#faq','Dúvidas frequentes na página principal']]],['Blog','Conteúdo e artigos',[['/blog','Lista de artigos'],['/blog/{slug}','Artigo']]],['Catálogo','Produtos ou serviços',[['/catalogo','Catálogo público']]],['Agenda','Solicitação de horários',[['/agendar','Agendamento']]],['Formulário','Captação de contatos',[['/contato','Contato']]],['Depoimentos','Prova social autorizada',[['/#depoimentos','Depoimentos autorizados']]],['Unidades','Endereços por região',[['/unidades','Lista de unidades'],['/unidades/{slug}','Detalhe da unidade']]],['Busca','Pesquisa interna',[['/busca','Resultados de busca']]],['Área privada','Acesso de clientes',[['/entrar','Autenticação'],['/area','Área restrita']]]];
const modulePanel=elFrom(`<div class="panel" data-space="top"><h3>Serviços e módulos opcionais</h3><p class="sub">Selecione os recursos que o cliente realmente precisa. Alguns modelos já incluem esses recursos.</p><div class="modulegrid" id="modules"></div></div>`);
$('integration').closest('.panel').before(modulePanel);
const insightPanel=elFrom(`<div class="panel" data-space="top"><h3>Orientações para esta estrutura</h3><div class="insights" id="insights"></div></div>`);
$('integration').closest('.panel').after(insightPanel);
const perspectives=[
['Explicar a oferta logo no início e destacar uma ação principal.','Abertura curta com benefícios e prova social.','Formulário acessível, registro de leads e evento de envio.'],
['Organizar serviços por necessidade e apresentar credenciais verificáveis.','Navegação previsível e hierarquia clara entre páginas.','URLs estáveis, conteúdo editável e links internos.'],
['Mostrar serviços, duração e como solicitar um horário.','Facilitar a escolha em telas pequenas e apresentar a confirmação.','Consultar disponibilidade real e impedir reservas duplicadas.'],
['Exibir preços, prazos e condições de retirada ou entrega.','Priorizar fotos, categorias e revisão do pedido.','Validar preços, disponibilidade e dados do pedido no servidor.'],
['Facilitar descoberta de produtos e explicar entrega e trocas.','Variações claras, carrinho visível e checkout simples.','Integrar estoque e pagamento com provedor confiável.'],
['Mostrar trabalhos relevantes e convidar à solicitação de proposta.','Galeria com contexto, imagens leves e leitura confortável.','Gerenciar projetos, permissões de imagens e contatos.'],
['Planejar temas úteis e conectar artigos a serviços pertinentes.','Leitura confortável, sumário e categorias claras.','Editor, autoria, busca e URLs estáveis para artigos.'],
['Destacar localização, preço e formas de contato.','Filtros fáceis de usar e fotos com informações claras.','Sincronizar disponibilidade e encaminhar contatos por imóvel.'],
['Explicar conteúdo, datas, público e condições de inscrição.','Comparação clara de turmas e confirmação de inscrição.','Validar vagas e integrar cobrança quando necessária.'],
['Facilitar a busca por categoria e região.','Resultados consistentes com filtros e perfis legíveis.','Definir dados dos perfis e processo de moderação.'],
['Comparar benefícios, preços e condições dos planos.','Tabelas legíveis em celular e contratação simples.','Integrar cobrança recorrente e gestão de cancelamentos.'],
['Explicar o valor da área de membros antes do acesso.','Separar navegação pública e privada com estados claros.','Autenticar usuários e autorizar cada acesso no servidor.'],
['Apresentar regiões atendidas e um caminho rápido para orçamento.','Priorizar serviços, evidências e contato em celular.','Registrar solicitações com serviço e região.'],
['Ajudar o visitante a encontrar a unidade mais próxima.','Padronizar páginas de unidade e facilitar a busca.','Manter endereços e contatos atualizados por unidade.']];
function renderInsights(){let titles=['Marketing','Design','Desenvolvimento'];$('insights').replaceChildren(...perspectives[state.arch].map((v,i)=>{let d=document.createElement('div');d.className='insight';let h=document.createElement('h4'),p=document.createElement('p');h.textContent=titles[i];p.textContent=v;d.append(h,p);return d;}));}
state.bodyfont=Number.isInteger(state.bodyfont)?state.bodyfont:0;
state.corners=Array.isArray(state.corners)?state.corners:Array(4).fill(parseInt(state.palette.r)||0);
state.modules=Array.isArray(state.modules)?state.modules:[];
state.mix=state.mix||{one:'#14232e',two:'#d99a70',ratio:50,target:'a',gradient:false};
state.device=state.device||'desktop';
function renderModules(){let routeSet=new Set(archs[state.arch].routes.map(r=>r[0]));$('modules').innerHTML=modules.map(([n,d,r],i)=>{let included=r.every(x=>routeSet.has(x[0]));return `<label><input type="checkbox" data-module="${i}" ${included||state.modules.includes(i)?'checked':''} ${included?'disabled':''}><span><b>${n}</b><br><small>${d}${included?' · Incluído':''}</small></span></label>`;}).join('');}
const originalArchRender=renderArch;
renderArch=function(){originalArchRender();renderModules();renderInsights();let routes=new Set(archs[state.arch].routes.map(r=>r[0]));state.modules.forEach(i=>{if(!modules[i])return;modules[i][2].forEach(([path,desc])=>{if(routes.has(path))return;routes.add(path);$('map').append(elFrom(`<div class="route"><code></code><small></small></div>`));let d=$('map').lastElementChild;d.querySelector('code').textContent=path;d.querySelector('small').textContent=desc+' · opcional';});});};
const checkHelp=[
'Confere se textos, menus e botões se adaptam a telas diferentes, sem cortes ou rolagem lateral.',
'Verifica se o texto é legível e se uma pessoa consegue navegar usando o teclado.',
'Ajuda visitantes e buscadores a entender cada página. Revise a descrição e os endereços antes de publicar.',
'É uma lista de URLs públicas que ajuda buscadores a descobrir páginas. Carrinho e áreas privadas ficam de fora.',
'Confere se links e chamadas para ação levam ao destino correto, inclusive WhatsApp e formulários.',
'Reduz o peso das imagens e descreve seu conteúdo quando necessário para quem usa leitor de tela.',
'Protege a conexão e limita quem pode administrar o site. Também exige revisar senhas e permissões.',
'Define quais dados são necessários, como serão usados e como informar o visitante sobre a coleta.',
'Confirma que uma solicitação de teste chega ao destino e que a equipe recebe a notificação, quando houver.',
'Verifica se ações relevantes, como envio de formulário, são registradas corretamente quando houver medição.' ];
renderChecks=function(){$('checks').classList.add('explained');$('checks').innerHTML=checks.map((c,i)=>`<div class="checkitem"><label><input type="checkbox" data-check="${i}" ${state.checked.includes(i)?'checked':''}>${c}</label><p>${checkHelp[i]}</p></div>`).join('');};
let loadedFonts=new Set();
function loadFonts(){let indexes=[state.palette.font,state.bodyfont];let names=indexes.filter(i=>i>=6&&fontNames[i]).map(i=>fontNames[i]);names.forEach(n=>{if(loadedFonts.has(n))return;loadedFonts.add(n);let l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+encodeURIComponent(n)+'&display=swap';document.head.append(l);});}
function mixed(){let m=state.mix,a=m.one.match(/[\da-f]{2}/gi).map(x=>parseInt(x,16)),b=m.two.match(/[\da-f]{2}/gi).map(x=>parseInt(x,16)),t=m.ratio/100;return '#'+a.map((v,i)=>Math.round(v*(1-t)+b[i]*t).toString(16).padStart(2,'0')).join('');}
function updateMix(){let m=state.mix;['mix1','mix2','mixratio','mixtarget','gradient'].forEach((id,i)=>{let v=[m.one,m.two,m.ratio,m.target,m.gradient][i];if(id==='gradient')$(id).checked=v;else $(id).value=v;});$('mixpct').textContent=m.ratio+'%';$('mixhex').textContent=mixed().toUpperCase();$('mixresult').style.background=`linear-gradient(90deg,${m.one},${m.two})`;}
function enhancePreview(){let p=state.palette,el=$('preview');el.style.setProperty('--heading-font',fonts[p.font]||fonts[0]);el.style.fontFamily=fonts[state.bodyfont]||fonts[0];el.style.setProperty('--custom-radius',state.corners.map(n=>n+'px').join(' '));el.style.setProperty('--mix-accent',mixed());el.style.setProperty('--preview-bg',state.mix.gradient?`linear-gradient(135deg,${state.mix.one},${state.mix.two})`:p.b);el.dataset.device=state.device;document.querySelectorAll('[data-device][aria-pressed]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.device===state.device)));$('bodyfont').value=state.bodyfont;loadFonts();if(state.mix.gradient){let min=Math.min(ratio(state.mix.one,p.t),ratio(state.mix.two,p.t));$('contrast').textContent+=' Degradê, contraste mínimo nas pontas: '+min.toFixed(2)+':1. Verifique também a área sob o texto.';}}
const oldPreview=preview;preview=function(){oldPreview();enhancePreview();};
function syncCorners(){state.corners.forEach((n,i)=>$('corner'+i).value=n);}
const oldBrief=briefing;briefing=function(){let c=state.corners,m=state.mix;return oldBrief()+'\nFonte do texto: '+(fontNames[state.bodyfont]||fontNames[0])+'\nCantos (SE, SD, ID, IE): '+c.map(n=>n+'px').join(' ')+'\nMistura: '+m.one+' + '+m.two+' ('+m.ratio+'% da cor 2), resultado '+mixed()+'\nDegradê: '+(m.gradient?'sim':'não')+'\nMódulos opcionais: '+(state.modules.map(i=>modules[i]?.[0]).filter(Boolean).join(', ')||'Nenhum')+'\nOrientação de marketing: '+perspectives[state.arch][0]+'\nOrientação de design: '+perspectives[state.arch][1]+'\nOrientação de desenvolvimento: '+perspectives[state.arch][2]+'\nComposição: '+(compositions.find(c=>c[0]===state.composition)?.[1]||state.composition);};
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;
if(b.dataset.pair!==undefined){let pair=pairs[+b.dataset.pair];state.palette.font=fontIndex(pair[1]);state.bodyfont=fontIndex(pair[2]);$('font').value=fonts[state.palette.font];preview();save();}
if(b.dataset.corner!==undefined){state.corners=[...cornerPresets[+b.dataset.corner][1]];syncCorners();preview();save();}
if(b.dataset.device!==undefined){state.device=b.dataset.device;preview();save();}
if(b.id==='applymix'){state.palette[state.mix.target]=mixed();$('color-'+state.mix.target).value=mixed();preview();save();}
if(b.dataset.theme!==undefined){state.corners=Array(4).fill(parseInt(state.palette.r)||0);syncCorners();preview();save();}
if(b.dataset.arch!==undefined){renderModules();renderInsights();}
});
document.addEventListener('input',e=>{let id=e.target.id,v=e.target.value,m=state.mix,handled=true;
if(id==='bodyfont')state.bodyfont=+v;
else if(/^corner[0-3]$/.test(id)){let i=+id.slice(-1),n=Math.max(0,Math.min(100,Number(v)||0));if($('lockcorners').checked)state.corners=Array(4).fill(n);else state.corners[i]=n;syncCorners();}
else if(id==='radius'){state.corners=Array(4).fill(parseInt(v)||0);syncCorners();}
else if(id==='mix1')m.one=v;else if(id==='mix2')m.two=v;else if(id==='mixratio')m.ratio=+v;else if(id==='mixtarget')m.target=v;else if(id==='gradient')m.gradient=e.target.checked;
else if(e.target.dataset.module!==undefined){let i=+e.target.dataset.module;state.modules=state.modules.filter(n=>n!==i);if(e.target.checked)state.modules.push(i);renderArch();}
else handled=false;
if(handled){updateMix();preview();save();}
});

state.shape=state.shape||'round';state.harmony=state.harmony||'analog';
const harmonyBox=elFrom(`<div class="enhanced"><h4>Harmonias de cor</h4><label class="field">Relação com o destaque<select id="harmonytype"><option value="analog">Análogas</option><option value="complement">Complementar</option><option value="triad">Triádica</option><option value="mono">Monocromática</option></select></label><div class="harmony" id="harmonycolors"></div><p class="note">Selecione uma amostra para usá-la como cor 2 da mistura.</p></div>`);mixBox.after(harmonyBox);
function hueColors(hex,type){let [r,g,b]=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255),max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2,h=0,s=d===0?0:d/(1-Math.abs(2*l-1));if(d){if(max===r)h=((g-b)/d)%6;else if(max===g)h=(b-r)/d+2;else h=(r-g)/d+4;h=(h*60+360)%360;}let shifts={analog:[-30,0,30],complement:[0,180],triad:[0,120,240],mono:[-.22,0,.22]}[type];return shifts.map(k=>{let hh=(h+(type==='mono'?0:k)+360)%360,ll=type==='mono'?Math.max(0,Math.min(1,l+k)):l,c=(1-Math.abs(2*ll-1))*s,x=c*(1-Math.abs((hh/60)%2-1)),m=ll-c/2;let v=hh<60?[c,x,0]:hh<120?[x,c,0]:hh<180?[0,c,x]:hh<240?[0,x,c]:hh<300?[x,0,c]:[c,0,x];return '#'+v.map(n=>Math.round((n+m)*255).toString(16).padStart(2,'0')).join('');});}
function extraLook(){let p=$('preview');p.dataset.shape=state.shape;$('cornershape').value=state.shape;$('harmonytype').value=state.harmony;$('harmonycolors').replaceChildren(...hueColors(state.palette.a,state.harmony).map(c=>{let b=document.createElement('button');b.type='button';b.dataset.hue=c;b.style.background=c;b.title=c;b.setAttribute('aria-label','Usar '+c+' na mistura');return b;}));}
const previewWithExtras=preview;preview=function(){previewWithExtras();extraLook();};
document.addEventListener('click',e=>{let b=e.target.closest('[data-hue]');if(b){state.mix.two=b.dataset.hue;updateMix();preview();save();}});
document.addEventListener('input',e=>{if(e.target.id==='cornershape'){state.shape=e.target.value;preview();save();}if(e.target.id==='harmonytype'){state.harmony=e.target.value;preview();save();}});
const briefWithExtras=briefing;briefing=function(){return briefWithExtras()+'\nForma dos cantos: '+({round:'Raio',cut:'Chanfro',ticket:'Recorte'}[state.shape])+'\nHarmonia: '+state.harmony+'\nRotas opcionais: '+(state.modules.flatMap(i=>modules[i]?.[2]||[]).map(r=>r[0]).join(', ')||'Nenhuma');};
const originalUpdateMix=updateMix;updateMix=function(){originalUpdateMix();$('mixhex').style.background=mixed();$('mixhex').style.color=ratio(mixed(),'#ffffff')>=4.5?'#ffffff':'#000000';$('mixhex').style.padding='4px 8px';$('mixhex').style.borderRadius='5px';$('mixhex').style.display='inline-block';$('mixhex').style.marginTop='5px';};
const fontLabel=$('font').closest('label');fontLabel.firstChild.textContent='Fonte dos títulos';
document.addEventListener('click',e=>{let b=e.target.closest('[data-corner]');if(b)$('lockcorners').checked=state.corners.every(n=>n===state.corners[0]);});
$('reset').onclick=()=>{if(!confirm('Restaurar o estilo e a estrutura padrão? Os dados do cliente e o checklist serão mantidos.'))return;state.theme=0;state.arch=0;state.palette={...themes[0]};state.composition='split';state.headerstyle='solid';state.footerstyle='inline';state.bodyfont=0;state.corners=[10,10,10,10];state.modules=[];state.mix={one:'#14232e',two:'#d99a70',ratio:50,target:'a',gradient:false};state.device='desktop';state.shape='round';state.harmony='analog';$('lockcorners').checked=true;render();look();syncCorners();updateMix();preview();save();$('status').textContent='Configuração visual e estrutura restauradas.';};
document.addEventListener('click',e=>{let t=e.target.closest('[data-theme]');if(!t)return;let bodyChoices=[0,11,1,0,2,4,7,18,0,1,2,0,12,0];state.bodyfont=bodyChoices[+t.dataset.theme]||0;preview();save();});
// Reconstrói os controles após carregar as preferências existentes.
$('reset').onclick=()=>{if(!confirm('Restaurar o estilo e a estrutura padrão? Os dados do cliente e o checklist serão mantidos.'))return;state.theme=0;state.arch=0;state.palette={...themes[0]};state.composition='split';state.headerstyle='solid';state.footerstyle='inline';state.bodyfont=0;state.corners=[10,10,10,10];state.modules=[];state.mix={one:'#14232e',two:'#d99a70',ratio:50,target:'a',gradient:false};state.device='desktop';render();look();syncCorners();updateMix();preview();save();$('status').textContent='Configuração visual e estrutura restauradas.';};
renderArch();renderChecks();syncCorners();updateMix();preview();save();
