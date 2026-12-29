// Gera as imagens com os preços atuais do cardapio.js.
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:2});
p.on('pageerror',e=>{console.log('ERR',e.message);process.exitCode=1});
await p.goto('file://'+__dirname+'/artes.html');await p.evaluate(()=>document.fonts.ready);
console.log('fontes',await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').length));
for(const [i,n] of [['kit','kit-festa'],['tabela','salgados-doces-bolos']]){
  const s=await p.$eval('#'+i,e=>{const m=e.querySelector('main');return{sobra:m.scrollHeight-m.clientHeight,total:e.scrollHeight,largo:[...e.querySelectorAll('.li span,.g span,.leva b,.preco')].filter(x=>x.scrollWidth>x.clientWidth+1&&getComputedStyle(x).display!=='inline').map(x=>x.textContent)}});console.log(n,JSON.stringify(s));
  await p.locator('#'+i).screenshot({path:__dirname+'/'+n+'.png'})}
await b.close()})();
