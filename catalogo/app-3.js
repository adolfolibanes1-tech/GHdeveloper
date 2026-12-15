
// Mantém a prévia visível durante a edição de todas as seções.
const mainCatalog=document.querySelector('main');
const catalogSections=[...mainCatalog.children].filter(n=>!n.classList.contains('intro'));
const workspace=elFrom('<div class="workspace"></div>');
const controls=elFrom('<div class="controls"></div>');
const dock=elFrom('<aside class="dock" aria-label="Prévia ao vivo"><div class="dock-head"><h3>Prévia ao vivo</h3><button type="button" class="dock-toggle" aria-expanded="true" aria-controls="dockcontent">Recolher</button></div><p class="dock-status" id="dockstatus" aria-live="polite"></p><div class="dock-content" id="dockcontent"></div></aside>');
const previewPanel=$('preview').closest('.panel');
mainCatalog.insertBefore(workspace,catalogSections[0]);workspace.append(controls,dock);
document.getElementById('dockcontent').append(previewPanel);
const dockDetails=elFrom('<details><summary>Mapa e cores atuais</summary><div class="dock-palette" id="dockpalette"></div><div class="dock-routes" id="dockroutes"></div></details>');
document.getElementById('dockcontent').append(dockDetails);
catalogSections.forEach(n=>controls.append(n));
function dockStatus(){let t=themes[state.theme],a=archs[state.arch];$('dockstatus').textContent=t.name+' · '+a.name+' · Atualização automática';$('dockpalette').replaceChildren(...fields.map(([k,l])=>{let el=document.createElement('i');el.style.background=state.palette[k];el.title=l+' '+state.palette[k];return el;}));let paths=[...a.routes,...state.modules.flatMap(i=>modules[i]?.[2]||[])];let seen=new Set();$('dockroutes').replaceChildren(...paths.filter(([p])=>{if(seen.has(p))return false;seen.add(p);return true;}).map(([p,d])=>{let el=document.createElement('div');el.className='dock-route';el.textContent=p+' · '+d;return el;}));}
const saveCatalog=save;save=function(){saveCatalog();dockStatus();};
dock.querySelector('.dock-toggle').addEventListener('click',e=>{let collapsed=dock.classList.toggle('is-collapsed');e.currentTarget.setAttribute('aria-expanded',String(!collapsed));e.currentTarget.textContent=collapsed?'Expandir':'Recolher';});
dockStatus();
