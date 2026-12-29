{
const C=window.CARDAPIO, L=C.loja, AG=C.agendarRetirada, $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>`&#${c.charCodeAt(0)};`);
const cent=v=>Math.round((v||0)*100);
const din=c=>'R$ '+(c/100).toFixed(2).replace('.',',').replace(/\B(?=(\d{3})+(?!\d))/g,'.');
const norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const limpo=s=>String(s||'').replace(/[\s*_~`]+/g,' ').trim(); // não quebra o formato da mensagem
// Só redesenha quando muda, para não perder o foco nem a rolagem.
const poe=(el,h)=>{if(el._h!==h){el.innerHTML=h;el._h=h}};

/* ---------- itens ---------- */
// Completa cada item com id, nome para o pedido e unidade de venda da categoria.
for(const c of C.categorias)for(const i of c.itens){i.tipo=c.tipo;i.un=c.unidade||'';i.min=c.minimo||1;i.passo=c.passo||1;i.ini=c.inicial||i.min;
  i.cheio=c.tipo==='kit'?i.nome:`${i.nome} (${c.tipo})`;i.id=i.id||norm(i.cheio).replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')}
const itens=new Map(C.categorias.flatMap(c=>c.itens).map(i=>[i.id,i]));
const quanto=(i,q)=>i.un==='cento'?`${q.toLocaleString('pt-BR')} un.`:i.un==='kg'?`${String(q).replace('.',',')} kg`:String(q);
const teto=i=>i.un==='cento'?9999:99;
const vale=(i,q)=>q>=i.min&&q<=teto(i);
// + e − andam de passo em passo, caindo em valores redondos (15 → 20 ou 10).
const anda=(i,q,s)=>Math.min(teto(i),s>0?Math.floor(q/i.passo)*i.passo+i.passo:Math.ceil(q/i.passo)*i.passo-i.passo);
const grupos=i=>(i.opcoes||[]).map(k=>C.opcoes[k]).filter(Boolean);
const figura=i=>i.foto?`<img src="${esc(i.foto)}" alt="" loading="lazy">`:DESENHOS(i.desenho);
const LEVA={bolo:['bolo','de bolo'],salgados:['coxinha','salgados'],doces:['brigadeiro','doces'],churros:['churros','mini churros']};
const leva=i=>i.leva?`<span class="leva">${Object.entries(i.leva).map(([k,v])=>`<span>${DESENHOS(LEVA[k][0])}<strong>${esc(v)}</strong>${LEVA[k][1]}</span>`).join('')}</span>`:'';
const unit=(i,ops)=>cent(i.preco)+grupos(i).reduce((s,g)=>s+g.itens.filter(o=>ops[g.nome]?.includes(o.nome)).reduce((a,o)=>a+cent(o.preco),0),0);
const tot=(i,ops,q)=>Math.round(unit(i,ops)*q/(i.un==='cento'?100:1));

/* ---------- memória no aparelho do cliente ---------- */
const CH='cardapio-v2';
let mem={};try{mem=JSON.parse(localStorage.getItem(CH))||{}}catch{}
const cli=mem.cli||{};
// Descarta da sacola o que saiu do cardápio ou mudou de opções.
let sac=(mem.sac||[]).filter(l=>{const i=itens.get(l.id);return i&&!i.esgotado&&vale(i,l.qtd)&&valido(i,l.ops)});
function valido(i,ops){const g=grupos(i);return Object.keys(ops).every(n=>g.some(x=>x.nome===n))&&g.every(x=>{const e=ops[x.nome]||[];return e.length>=x.min&&e.length<=x.max&&e.every(n=>x.itens.some(o=>o.nome===n))})}
const salva=()=>{try{localStorage.setItem(CH,JSON.stringify({sac,cli}))}catch{}};

/* ---------- datas, no relógio da loja ---------- */
const ROT=['Domingo','Segunda','Terça','Quarta','Quinta','Sexta','Sábado'];
const min=h=>{const [a,b]=h.split(':');return a*60+ +b};
const hm=m=>String(m/60|0).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function agora(){const o={};for(const p of new Intl.DateTimeFormat('en-US',{timeZone:L.fusoHorario,hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).formatToParts(new Date()))o[p.type]=p.value;return o.hour*60+ +o.minute}
const dia=n=>new Intl.DateTimeFormat('en-CA',{timeZone:L.fusoHorario,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(Date.now()+n*864e5));
const sem=s=>{const [a,m,d]=s.split('-');return ROT[new Date(a,m-1,d).getDay()]};
const dataTxt=s=>`${sem(s)}, ${s.split('-').reverse().join('/')}`;
const abs=(d,m)=>Date.parse(d+'T00:00:00Z')/6e4+m;
// 'ok' = no prazo; 'confirmar' = menos de 24h, depende da loja; '' = não dá.
function prazo(d,h){const n=agora(),hoje=dia(0),f=abs(d,min(h))-abs(hoje,n);
  if(f>=AG.antecedenciaHoras*60)return'ok';
  if(f<=0||n>min(AG.urgentePedidoAte)||(d===hoje&&min(h)<min(AG.mesmoDiaAPartirDe)))return'';
  return'confirmar'}
function vagas(d){const l=[];if(/^\d{4}-\d\d-\d\d$/.test(d||''))for(let m=min(AG.das);m<=min(AG.ate);m+=AG.intervaloMin)if(prazo(d,hm(m)))l.push(hm(m));return l}
const proximos=()=>{const l=[];for(let k=0;k<20&&l.length<7;k++)if(vagas(dia(k)).length)l.push(k);return l};

/* ---------- página ---------- */
const NUM=String(L.whatsapp||'').replace(/\D/g,''),wa=t=>`https://wa.me/${NUM}?text=${encodeURIComponent(t)}`;
document.title=L.nome;$('nome').textContent=L.nome;$('desc').textContent=L.descricao;$('end').textContent=L.endereco;
$('aviso').hidden=!L.aviso;$('aviso').textContent=L.aviso||'';$('tel').textContent=L.telefone?'Telefone: '+L.telefone:'';
if(L.logo){$('logo').src=L.logo;$('logo').hidden=false}
$('arte').innerHTML=DESENHOS(L.desenho);$('okArte').innerHTML=DESENHOS('festa');$('fimArte').innerHTML=DESENHOS('festa');
$('retHoras').textContent=`Todos os dias, das ${AG.das} às ${AG.ate}`;
$('regra').textContent=`Peça com ${AG.antecedenciaHoras}h de antecedência. Para o mesmo dia, peça até ${AG.urgentePedidoAte} e aguarde nossa confirmação.`;
$('ajuda').href=wa('Olá! Preciso de ajuda para fazer um pedido.');
const TABS=[['kit','Kits festa','bolo'],['salgado','Salgados','coxinha'],['doce','Doces','brigadeiro'],['bolo','Bolos','bMorango']].filter(t=>C.categorias.some(c=>c.tipo===t[0]));
let aba=TABS[0][0];
$('tabs').innerHTML=TABS.map(([t,n,d])=>`<button type="button" data-t="${t}">${DESENHOS(d)}${n}</button>`).join('');
const cartao=x=>x.tipo==='kit'
  ?`<button type="button" class="item kit" data-id="${esc(x.id)}" ${x.esgotado?'disabled':''}><span class="cab">Kit para <strong>${x.pessoas}</strong> pessoas</span>${leva(x)}<span class="p">${din(cent(x.preco))}</span><span class="bt">${x.esgotado?'Acabou hoje':'Quero este'}</span></button>`
  :`<button type="button" class="item" data-id="${esc(x.id)}" ${x.esgotado?'disabled':''}><span class="f">${figura(x)}</span><b>${esc(x.nome)}</b><span class="p">${din(cent(x.preco))}<small>${x.un==='cento'?'100 unidades':x.un==='kg'?'1 kg':''}</small></span><span class="bt">${x.esgotado?'Acabou hoje':'Quero'}</span></button>`;
function menu(){for(const b of $('tabs').children)b.setAttribute('aria-pressed',b.dataset.t===aba);
  $('menu').innerHTML=C.categorias.filter(c=>c.tipo===aba).map(c=>`<section><h2>${esc(c.nome)}</h2><div class="lista${aba==='kit'?' kits':''}">${c.itens.map(cartao).join('')}</div></section>`).join('')}
$('tabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;aba=b.dataset.t;menu();
  const n=document.querySelector('nav');if(n.getBoundingClientRect().top<=0)scrollTo(0,document.querySelector('main').offsetTop-n.offsetHeight)});
$('menu').addEventListener('click',e=>{const b=e.target.closest('.item');if(b)abre(b.dataset.id)});
for(const d of document.querySelectorAll('dialog'))d.addEventListener('click',e=>{if(e.target===d||e.target.closest('[data-fecha]'))d.close()});

/* ---------- escolher um item ---------- */
let at=null; // {i, idx, qtd}
const RAP={cento:[25,50,100,200],kg:[1,1.5,2,3]};
function abre(id,idx=-1){const i=itens.get(id),l=sac[idx];at={i,idx,qtd:l?.qtd||i.ini};
  $('iArte').hidden=i.tipo==='kit'&&!i.foto;$('iArte').innerHTML=figura(i);$('iNome').textContent=i.nome;
  $('iNome').style.paddingRight=$('iArte').hidden?'56px':'';
  $('iPreco').textContent=din(cent(i.preco))+(i.un==='cento'?' cada 100 unidades':i.un==='kg'?' cada kg':'');$('iLeva').innerHTML=leva(i);
  $('iObs').value=l?.obs||'';$('iObs').placeholder=['kit','bolo'].includes(i.tipo)?'Ex.: escrever Feliz Aniversário no bolo':'Ex.: minha irmã vai buscar';$('iErro').textContent='';
  $('iOps').innerHTML=grupos(i).map((g,n)=>`<fieldset id="gr${n}"><legend>${esc(g.pergunta||g.nome)}</legend><p class="sub">${esc(g.dica||(g.max===1?'Escolha um':''))}</p>${g.max>=g.itens.length?`<button type="button" class="todos" data-g="${n}">Quero de todos</button>`:''}<div class="fotos">${g.itens.map((o,k)=>`<label><input type="${g.min===1&&g.max===1?'radio':'checkbox'}" name="g${n}" id="g${n}-${k}" value="${esc(o.nome)}" ${l?.ops[g.nome]?.includes(o.nome)?'checked':''}><span>${figura(o)}${esc(o.nome)}${o.preco?`<br>+ ${din(cent(o.preco))}`:''}</span></label>`).join('')}</div></fieldset>`).join('');
  $('iPerg').textContent=i.un==='cento'?'Quantas unidades?':i.un==='kg'?'Quantos quilos?':'Quantos kits?';
  $('iRap').hidden=!RAP[i.un];$('iRap').innerHTML=(RAP[i.un]||[]).map(q=>`<button type="button" data-q="${q}">${i.un==='kg'?quanto(i,q):q}</button>`).join('');
  $('iDicaQ').textContent=i.un==='cento'?'Ou toque no número abaixo e escreva quantas quiser.':'';
  pinta();$('dItem').showModal();$('fItem').querySelector('.corpo').scrollTop=0}
const lidas=()=>{const o={};grupos(at.i).forEach((g,n)=>{const e=[...document.querySelectorAll(`[name=g${n}]:checked`)].map(x=>x.value);if(e.length)o[g.nome]=e});return o};
function pinta(){const o=lidas(),nu=at.i.un==='cento';$('iNum').hidden=!nu;$('iQtd').hidden=nu;$('iQtd').textContent=quanto(at.i,at.qtd);if(nu&&+$('iNum').value!==at.qtd)$('iNum').value=at.qtd||'';
  for(const b of $('iRap').children)b.classList.toggle('on',+b.dataset.q===at.qtd);
  $('iAdd').textContent=`${at.idx<0?'Colocar no pedido':'Salvar'}: ${din(tot(at.i,o,at.qtd))}`;
  grupos(at.i).forEach((g,n)=>{const m=(o[g.nome]||[]).length,t=document.querySelector(`[data-g="${n}"]`);if(t)t.textContent=m===g.itens.length?'Desmarcar todos':'Quero de todos';
    for(const x of document.querySelectorAll(`[type=checkbox][name=g${n}]`))x.disabled=m>=g.max&&!x.checked})}
const muda=q=>{at.qtd=q;$('iErro').textContent='';pinta()};
$('iOps').addEventListener('change',()=>{$('iErro').textContent='';pinta()});
$('iOps').addEventListener('click',e=>{const b=e.target.closest('.todos');if(!b)return;const l=[...document.querySelectorAll(`[name=g${b.dataset.g}]`)],v=!l.every(x=>x.checked);for(const x of l){x.disabled=false;x.checked=v}$('iErro').textContent='';pinta()});
$('iRap').addEventListener('click',e=>{const b=e.target.closest('button');if(b)muda(+b.dataset.q)});
$('iMais').onclick=()=>muda(anda(at.i,at.qtd,1));$('iMenos').onclick=()=>muda(Math.max(at.i.min,anda(at.i,at.qtd,-1)));
$('iNum').addEventListener('input',()=>{const v=$('iNum').value.replace(/\D/g,'');$('iNum').value=v;muda(+v)});
$('iNum').addEventListener('focus',()=>$('iNum').select());
$('fItem').addEventListener('submit',e=>{e.preventDefault();const ops=lidas(),G=grupos(at.i),f=G.findIndex(g=>(ops[g.nome]||[]).length<g.min);
  if(f>=0){$('iErro').textContent='Falta escolher: '+G[f].nome.toLowerCase();$(`g${f}-0`).focus({preventScroll:true});$('gr'+f).scrollIntoView();return}
  if(!vale(at.i,at.qtd)){$('iErro').textContent='Escreva a quantidade';$('iNum').focus();return}
  const l={id:at.i.id,qtd:at.qtd,ops,obs:limpo($('iObs').value)},ch=x=>JSON.stringify([x.id,x.ops,x.obs]),ed=at.idx>=0;
  if(ed)sac.splice(at.idx,1);
  const ig=sac.find(x=>ch(x)===ch(l));if(ig)ig.qtd=Math.min(teto(at.i),ig.qtd+l.qtd);else sac.splice(ed?at.idx:sac.length,0,l);
  $('dItem').close();tudo();
  if(ed)passo(1);else{$('okNome').textContent=`${at.i.un?quanto(at.i,l.qtd):l.qtd+'x'} ${at.i.nome}`;$('dOk').showModal()}});
$('okFim').onclick=()=>{$('dOk').close();passo(1)};

/* ---------- fechar o pedido ---------- */
let P=1;
const TIT=['','Seu pedido','Quando vai buscar?','Pagamento','Quase pronto!'];
$('cPag').innerHTML=C.pagamento.map((v,k)=>`<label><input type="radio" name="pag" id="pag-${k}" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('');
for(const c of ['cNome','cTroco'])$(c).value=cli[c]||'';
if(!C.pagamento.includes(cli.pag))cli.pag='';for(const x of document.getElementsByName('pag'))x.checked=x.value===cli.pag;
const valor=s=>{s=String(s||'').replace(/[^\d.,]/g,'');if(!s)return 0;if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');else if(/^\d{1,3}(\.\d{3})+$/.test(s))s=s.replace(/\./g,'');return cent(+s)};
const total=()=>sac.reduce((s,l)=>s+tot(itens.get(l.id),l.ops,l.qtd),0);
function sinal(){const S=C.sinal,t=total();if(!S||!(t>cent(S.acimaDe)||sac.some(l=>itens.get(l.id).pessoas>=S.pessoas)))return'';
  return S.percentual?`${din(Math.round(t*S.percentual/100))} (${S.percentual}%)`:'valor a combinar'}
function texto(){const s=sinal(),S=C.sinal,t=[`Cliente: ${limpo(cli.cNome)}`,`Data: ${cli.cData?dataTxt(cli.cData):''}`,`Horário: ${cli.cHora||''}`];
  if(cli.cData&&cli.cHora&&prazo(cli.cData,cli.cHora)==='confirmar')t.push(`Menos de ${AG.antecedenciaHoras}h: aguardando confirmação da loja`);
  t.push('','*Itens*');
  sac.forEach((l,k)=>{const i=itens.get(l.id),ops=Object.entries(l.ops);
    if(k&&(i.leva||itens.get(sac[k-1].id).leva))t.push(''); // separa os kits dos outros itens
    t.push(`${i.un?quanto(i,l.qtd):l.qtd+'x'} ${i.cheio} - ${din(tot(i,l.ops,l.qtd))}`);
    if(i.leva)t.push('',`Quantidade${l.qtd>1?' em cada kit':''}: ${Object.entries(i.leva).map(([k,v])=>`${v} ${LEVA[k][1]}`).join(', ')}`);
    if(ops.length)t.push('',...ops.map(([g,e])=>`${g}: ${e.join(', ')}`));
    if(l.obs)t.push(`Obs.: ${l.obs}`)});
  t.push('',`*Total: ${din(total())}*`);
  if(s)t.push(`Sinal para reservar: ${s}`);
  // Com sinal, o cliente paga só o restante ao retirar.
  const resto=s&&S.percentual?total()-Math.round(total()*S.percentual/100):0;
  t.push(resto?`Pagamento do restante na retirada (${din(resto)}): ${cli.pag}`:`Pagamento ${s?'':'total '}na retirada: ${cli.pag}`);
  if(cli.pag==='Dinheiro')t.push(valor(cli.cTroco)?`Troco para ${din(valor(cli.cTroco))}`:'Não precisa de troco');
  return t.join('\n')}
// O que falta em cada passo: [passo, campo, aviso]
function falta(ate){
  if(!sac.length)return[1,'','Escolha algo no cardápio primeiro'];
  if(ate>1){if(!limpo(cli.cNome))return[2,'cNome','Escreva seu nome'];
    if(!vagas(cli.cData).length)return[2,cli.outra?'cData':'dia-0',cli.cData?'Para esse dia não dá mais tempo. Escolha outro':'Escolha o dia'];
    if(!cli.cHora||!prazo(cli.cData,cli.cHora))return[2,'hora-0','Escolha o horário']}
  if(ate>2){if(!cli.pag)return[3,'pag-0','Escolha como vai pagar'];
    if(cli.pag==='Dinheiro'&&limpo(cli.cTroco)&&valor(cli.cTroco)<total())return[3,'cTroco','O troco precisa ser para um valor maior que o total']}
  return null}
function agenda(){const l=proximos();
  poe($('cDias'),l.map((k,n)=>{const d=dia(k);return`<label><input type="radio" name="dia" id="dia-${n}" value="${d}"><span>${k===0?'Hoje':k===1?'Amanhã':sem(d)}<small>${d.slice(8)}/${d.slice(5,7)}</small></span></label>`}).join('')+'<label><input type="radio" name="dia" id="dia-x" value="x"><span>Outro dia</span></label>');
  const nos=l.some(k=>dia(k)===cli.cData);if(cli.cData&&!nos&&!cli.outra)cli.outra=true;
  for(const x of document.getElementsByName('dia'))x.checked=cli.outra?x.value==='x':x.value===cli.cData;
  $('bData').hidden=!cli.outra;$('cData').min=dia(l[0]);if($('cData').value!==(cli.outra&&cli.cData||''))$('cData').value=cli.outra&&cli.cData||'';
  const v=vagas(cli.cData);if(!v.includes(cli.cHora))cli.cHora='';
  $('fHora').hidden=!v.length;poe($('cHoras'),v.map((h,n)=>`<label><input type="radio" name="hora" id="hora-${n}" value="${h}"><span>${h}</span></label>`).join(''));
  for(const x of document.getElementsByName('hora'))x.checked=x.value===cli.cHora;
  const u=cli.cHora?prazo(cli.cData,cli.cHora)==='confirmar':v.length>0&&prazo(cli.cData,v[0])==='confirmar',nao=cli.cData&&!v.length;
  $('retNota').hidden=!u&&!nao;$('retNota').textContent=nao?`Para esse dia não dá mais tempo. O primeiro dia disponível é ${dataTxt(dia(l[0])).toLowerCase()}.`:'Está em cima da hora! Vamos confirmar pelo WhatsApp se dá tempo.'}
function tudo(){const n=sac.length,t=total();$('barra').hidden=!n;$('bt').textContent=din(t);
  poe($('linhas'),sac.map((l,k)=>{const i=itens.get(l.id);return`<div class="lin"><div class="f">${figura(i.tipo==='kit'&&!i.foto?{desenho:'bolo'}:i)}</div><div><b>${esc(i.nome)}</b>${Object.values(l.ops).map(o=>`<small>${esc(o.join(', '))}</small>`).join('')}${l.obs?`<small>${esc(l.obs)}</small>`:''}</div><b>${din(tot(i,l.ops,l.qtd))}</b><div class="ac"><div class="qtd"><button type="button" data-q="${k},-1" aria-label="Diminuir ${esc(i.nome)}">−</button><output>${quanto(i,l.qtd)}</output><button type="button" data-q="${k},1" aria-label="Aumentar ${esc(i.nome)}">+</button></div><button type="button" class="liso" data-e="${k}" aria-label="Mudar ${esc(i.nome)}">Mudar</button><button type="button" class="liso" data-r="${k}" aria-label="Tirar ${esc(i.nome)}">Tirar</button></div></div>`}).join('')||'<p class="vazio">Seu pedido está vazio.<br>Feche e escolha algo no cardápio.</p>');
  agenda();$('bTroco').hidden=cli.pag!=='Dinheiro';
  $('resumo').innerHTML=cli.cData&&cli.cHora?`<p><b>Buscar em:</b> ${esc(dataTxt(cli.cData))}, às ${esc(cli.cHora)}</p><p>${esc(L.endereco)}</p>`:'';
  const s=sinal();$('sinal').hidden=!s;$('sinal').innerHTML=s?`<b>Para reservar, pedimos um sinal de ${esc(s)}.</b> Combinamos pelo WhatsApp.`:'';
  $('pTotal').innerHTML=n&&P<4?`<span>Total</span><span>${din(t)}</span>`:'';
  $('segue').hidden=P>2||!n;$('enviar').hidden=P!==3;$('volta').hidden=P===1;$('denovo').hidden=$('copiar').hidden=$('novo').hidden=P!==4;
  $('enviar').href=$('denovo').href=wa(texto());salva()}
function passo(n){P=n;$('pErro').textContent='';$('pTit').textContent=TIT[n];for(let k=1;k<5;k++)$('p'+k).hidden=k!==n;tudo();
  if(!$('dPed').open)$('dPed').showModal();$('pCorpo').scrollTop=0;$('pTit').focus({preventScroll:true})}
function checa(ate,e){const f=falta(ate);if(!f)return true;e?.preventDefault();if(P!==f[0])passo(f[0]);else tudo();$('pErro').textContent=f[2];
  if(f[1]){const c=$(f[1]);c.setAttribute('aria-invalid','true');c.focus();c.closest('fieldset')?.scrollIntoView({block:'nearest'})}return false}
$('barra').onclick=()=>passo(1);
$('volta').onclick=()=>passo(P-1);
$('fPed').addEventListener('submit',e=>{e.preventDefault();if(P<3&&checa(P))passo(P+1)});
$('fPed').addEventListener('input',e=>{const t=e.target,v=t.value;
  if(t.name==='dia'){cli.outra=v==='x';cli.cData=v==='x'?'':v}else if(t.name==='hora')cli.cHora=v;else if(t.name==='pag')cli.pag=v;else cli[t.id]=v;
  for(const x of $('fPed').querySelectorAll('[aria-invalid]'))x.removeAttribute('aria-invalid');$('pErro').textContent='';tudo();
  if(t.name==='dia'&&v!=='x')$('fHora').scrollIntoView({block:'nearest'})});
$('linhas').addEventListener('click',e=>{const q=e.target.closest('[data-q]'),d=e.target.closest('[data-e]'),r=e.target.closest('[data-r]');
  if(q){const [k,v]=q.dataset.q.split(',').map(Number),i=itens.get(sac[k].id),n=anda(i,sac[k].qtd,v);if(n>=i.min)sac[k].qtd=n;else if(i.un==='cento')sac[k].qtd=i.min;tudo();document.querySelector(`[data-q="${k},${v}"]`)?.focus()}
  if(r){sac.splice(+r.dataset.r,1);tudo();$('pTit').focus()}
  if(d){const k=+d.dataset.e;$('dPed').close();abre(sac[k].id,k)}});
$('enviar').addEventListener('click',e=>{if(checa(3,e))setTimeout(()=>passo(4),300)});
$('denovo').addEventListener('click',e=>checa(3,e));
$('copiar').addEventListener('click',async()=>{const b=$('copiar'),t=b.textContent;try{await navigator.clipboard.writeText(texto());b.textContent='Copiado! Agora cole na conversa do WhatsApp'}catch{b.textContent='Não foi possível copiar'}setTimeout(()=>b.textContent=t,3500)});
$('novo').onclick=()=>{sac=[];cli.outra=false;for(const c of ['cTroco','cData','cHora'])cli[c]='';$('cTroco').value='';$('dPed').close();P=1;tudo()};
menu();tudo();

/* ---------- data de abertura ---------- */
$('breveZ').href=wa('Olá! Quero fazer um pedido.');
function abertura(){const f=!!L.abreEm&&dia(0)<L.abreEm&&location.hash!=='#teste';
  $('breve').hidden=!f;$('aberto').hidden=f;$('desc').hidden=f;$('barra').hidden=f||!sac.length;
  if(f)$('breveT').textContent=`Nosso cardápio abre em ${L.abreEm.split('-').reverse().join('/')}!`}
abertura();addEventListener('hashchange',abertura);setInterval(abertura,30000);
}
