/* Desenhos usados quando o item não tem foto. Luz vem da esquerda. */
window.DESENHOS = (() => {
  const r=(x,y,w,h,c,q=h/2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${c}"/>`;
  const p=(d,c,e='')=>`<path d="${d}" fill="${c}" ${e}/>`;
  const o=(x,y,a,b,c,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" ${e}/>`;
  const em=(x,y,k,s,g=0)=>`<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">${s}</g>`;
  const sombra=(w=70,y=176)=>o(104,y,w,8,'#2a1509','opacity=".18"');
  const tres=s=>sombra(80,168)+em(100,78,1.05,s)+em(58,124,1.1,s)+em(144,126,1.1,s);
  const dois=(a,b=a)=>sombra(78,168)+em(110,74,1.3,a,-6)+em(92,130,1.4,b,4);
  const pontos=(l,c,a=2.4)=>l.map(([x,y])=>o(x,y,a,a*.75,c)).join('');
  const migalha=pontos([[-14,-14],[4,-20],[-2,-4],[14,-6],[-18,4],[6,10],[-8,16],[20,8]],'#a8641a',1.8);
  const bola=(c,s,l,R=34)=>o(0,0,R,R,c)+p(`M${R*.35} ${-R*.94}A${R} ${R} 0 1 1 ${-R*.6} ${R*.8}A${R*1.25} ${R*1.25} 0 0 0 ${R*.35} ${-R*.94}Z`,s)+o(-R*.4,-R*.42,R*.2,R*.13,l,`transform="rotate(-35 ${-R*.4} ${-R*.42})"`);

  /* salgados */
  const coxa=p('M0 -50Q6 -30 24 -12Q42 10 27 26Q0 40 -27 26Q-42 10 -24 -12Q-6 -30 0 -50Z','#e39331')+p('M0 -50Q6 -30 24 -12Q42 10 27 26Q12 34 0 33Q28 4 0 -50Z','#c47520')+o(-14,4,5,12,'#f8c273','transform="rotate(20 -14 4)"')+em(2,8,.8,migalha);
  const pastel=c=>r(-46,-28,92,56,'#e9ab4c',8)+p('M20 -28H38q8 0 8 8V20q0 8 -8 8H8Q30 4 20 -28Z','#cf8a2e')+[-38,-26,-14,-2,10,22,34].map(x=>r(x,-27,3,8,'#b87423',1)+r(x,19,3,8,'#b87423',1)).join('')+o(-20,-5,9,5,'#f8d08a')+p('M14 -28H46V14Q34 8 30 -4T14 -28Z',c[0])+pontos([[34,-18],[40,-6],[28,-20],[41,4]],c[1],3.4);
  const folhado=c=>p('M-46 6L-30 -26H46L34 6Z','#eeb75c')+p('M-46 6H34L30 14H-44Z',c)+p('M-46 14H32L28 28H-42Z','#d99a3c')+p('M34 6L46 -26V-4L30 28Z','#b87423')+r(-42,18,72,2.5,'#f6cf8c')+r(-41,23,69,2,'#b87423')+[-24,-6,12].map(x=>`<path d="M${x} -20L${x-9} 0" stroke="#c47f29" stroke-width="4" stroke-linecap="round"/>`).join('');
  const torta=(topo,extra)=>p('M-44 -6H44L32 30H-32Z','#d99a3c')+p('M18 -6H44L32 30H8Z','#b87423')+[-28,-14,0,14,28].map(x=>`<path d="M${x*1.2} -2L${x*.95} 28" stroke="#b06a1c" stroke-width="2.5"/>`).join('')+o(0,-8,46,17,'#eeb75c')+o(0,-9,38,12,topo)+extra;
  const S={
    coxinha:()=>tres(coxa),
    bolinha:()=>sombra(80,168)+em(100,76,1,bola('#e39331','#c47520','#f8c273')+migalha)+em(56,126,1.05,bola('#e39331','#c47520','#f8c273')+migalha)+em(142,126,1.1,bola('#e39331','#c47520','#f8c273')+o(2,2,25,25,'#ffe28a')+p('M-14 6Q0 -8 20 6L16 20Q4 14 0 28Q-12 24 -14 6Z','#ffc220')),
    risolis:()=>dois(p('M-46 16A46 44 0 0 1 46 16Q0 32 -46 16Z','#e39331')+p('M14 -27A46 44 0 0 1 46 16Q26 25 4 24Q34 4 14 -27Z','#c47520')+[-36,-24,-12,0,12,24,36].map(x=>o(x,18+(1-(x/40)**2)*5,5,4,'#b06a1c')).join('')+em(-4,-4,1,migalha)+o(-20,-8,8,4,'#f8c273','transform="rotate(-35 -20 -8)"')),
    pastelCarne:()=>dois(pastel(['#6b3118','#9a5a34'])),
    pastelPizza:()=>dois(pastel(['#d8321c','#ffd34d'])),
    quibe:()=>tres(p('M-46 0Q-24 -24 0 -24T46 0Q24 24 0 24T-46 0Z','#8a4a20')+p('M10 -23Q28 -20 46 0Q24 24 0 24Q-10 24 -18 20Q26 14 10 -23Z','#6b3514')+o(-16,-10,12,4,'#b97642','transform="rotate(-18 -16 -10)"')+pontos([[-22,2],[-6,-2],[4,10],[14,-6],[-8,12],[24,4]],'#4d240c',2)),
    trouxinha:()=>tres(p('M-34 28Q-46 -2 -9 -10L-22 -36Q-8 -28 0 -38Q8 -28 22 -36L9 -10Q46 -2 34 28Q0 40 -34 28Z','#eab45a')+p('M9 -10Q46 -2 34 28Q16 36 2 34Q30 14 9 -10Z','#cc8a33')+r(-12,-15,24,8,'#5f9e35',4)+`<path d="M-8 -4Q-22 8 -22 26M2 -4Q4 12 0 30" stroke="#c47f29" stroke-width="3" fill="none"/>`),
    enroladoVina:()=>dois(r(-52,-13,104,26,'#d9583b',13)+r(-46,-9,30,5,'#f39a7d')+[-34,-12,10].map(x=>p(`M${x} -20h16q8 0 10 8l6 24q0 8 -8 8h-16q-6 0 -8 -8l-6 -24q0 -8 6 -8Z`,'#eab45a')+p(`M${x+12} -20h4q8 0 10 8l6 24q0 8 -8 8h-6q4 -20 -6 -40Z`,'#cc8a33')).join('')),
    enroladoPizza:()=>tres(o(0,0,38,34,'#e9ab4c')+p('M12 -32A38 34 0 1 1 -20 29Q44 22 12 -32Z','#cf8a2e')+'<path d="M2 0q6 -8 12 0q2 14 -14 14q-20 -2 -18 -18q4 -18 22 -16q22 4 20 24" fill="none" stroke="#d8321c" stroke-width="6" stroke-linecap="round"/>'+pontos([[-14,-8],[12,-12],[14,10],[-8,12]],'#ffe28a',3.4)),
    barquete:()=>dois(p('M-52 -6H52Q34 28 0 28T-52 -6Z','#e0a040')+p('M20 -6H52Q34 28 0 28Q26 16 20 -6Z','#c07c26')+p('M-46 -6Q-40 -20 -26 -16Q-16 -30 0 -20Q14 -32 26 -17Q42 -20 46 -6Q0 6 -46 -6Z','#fff3d0')+pontos([[-28,-10],[2,-14],[30,-11]],'#f57c14',3.6)+pontos([[-14,-15],[16,-18]],'#5f9e35',3.6)),
    esfirra:()=>tres(o(0,2,44,34,'#cf8a2e')+o(0,-2,44,33,'#eab45a')+o(0,-3,31,22,'#6b3118')+pontos([[-16,-8],[-4,2],[8,-10],[16,2],[-14,8],[4,11]],'#9a5a34',4.5)+pontos([[0,-13],[-8,-2],[18,-6]],'#d8321c',3)+pontos([[10,5],[-20,1]],'#5f9e35',3)),
    miniPizza:()=>tres(o(0,3,44,38,'#c07c26')+o(0,0,44,37,'#eab45a')+o(0,-1,36,30,'#d8321c')+o(0,-2,33,27,'#ffd34d')+[[-14,-10],[12,-13],[2,8],[20,6],[-18,9]].map(([x,y])=>o(x,y,6.5,5.5,'#c23a22')).join('')+pontos([[0,-6],[-6,18],[24,-4]],'#5f9e35',3)),
    folhadoQueijo:()=>dois(folhado('#f39a8d')),
    folhadoPalmito:()=>dois(folhado('#fff6da')),
    quiche:()=>dois(torta('#ffd34d',pontos([[-18,-10],[10,-13],[22,-7]],'#5f9e35',3.4)+pontos([[-4,-6],[-26,-7]],'#e58a72',3.4))),
    xsalada:()=>sombra(74,170)+r(34,132,136,34,'#d98328',16)+r(110,134,56,30,'#bb6a1b',14)+p('M28 124H176q-3 14 -14 14t-13 -9q-1 9 -13 9t-13 -9q-1 9 -13 9t-13 -9q-1 9 -13 9t-13 -9q-1 9 -13 9t-13 -9q-1 9 -11 7t-8 -21Z','#5f9e35')+r(42,113,58,13,'#d8321c')+r(106,113,58,13,'#d8321c')+p('M32 100H172L154 107L134 124L112 107H76L58 120L46 107Z','#ffb000')+r(34,82,136,22,'#6b3118',10)+r(42,85,80,5,'#9a5a34')+p('M32 84Q28 24 102 24T172 84Z','#e8963a')+p('M126 27Q174 38 172 84H116Q148 58 126 27Z','#cd7821')+[[80,46],[104,38],[128,50],[64,64],[100,62],[142,70]].map(([x,y])=>o(x,y,4.6,2.6,'#fff1d2')).join('')
  };

  /* doces */
  const forma=(a,b)=>p('M-38 4Q0 22 38 4L27 42H-27Z',a)+p('M16 14Q30 11 38 4L27 42H8Z',b)+[-22,-11,0,11,22].map(x=>`<path d="M${x*1.25} ${15-Math.abs(x)*.25}L${x*.95} 41" stroke="${b}" stroke-width="2.5"/>`).join('');
  const LAR=['#f57c14','#c45a06'],OURO=['#e0b04a','#b5852a'],ROSA=['#ee6f93','#c94b71'],AZ=['#3f9fb0','#2b7c8b'];
  const conf=(l=['#fff','#ffc220','#ff9d3c'])=>[[-16,-20],[2,-28],[16,-16],[-4,-12],[-22,-4],[8,-2],[22,-4]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="8" height="3.6" rx="1.8" fill="${l[i%l.length]}" transform="rotate(${i*47} ${x} ${y})"/>`).join('');
  const gran=c=>[[-18,-18],[-2,-30],[14,-22],[-8,-10],[4,-16],[22,-8],[-26,-6],[10,-6]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="7" height="3" rx="1.5" fill="${c}" transform="rotate(${i*38} ${x} ${y})"/>`).join('');
  const doc=(b,x,f=LAR)=>em(0,-8,1,bola(...b))+x+forma(...f);
  const CH=['#5d2f17','#43200d','#8f5733'],BR=['#fff8ea','#e6d8c2','#ffffff'],RS=['#f290ab','#d96b8b','#fbc6d4'];
  const domo=x=>p('M-34 6Q-36 -34 0 -36T34 6Q0 20 -34 6Z','#4d2611')+p('M10 -35Q36 -28 34 6Q18 13 2 13Q28 -6 10 -35Z','#35180a')+o(-16,-18,7,4,'#8f5733','transform="rotate(-35 -16 -18)"')+x+forma(...OURO);
  const mor=(x,y,k=1)=>em(x,y,k,p('M0 20Q-20 6 -17 -8Q-8 -16 0 -11Q8 -16 17 -8Q20 6 0 20Z','#e0281e')+p('M6 -13Q19 -14 17 -6Q19 8 0 20Q14 2 6 -13Z','#b31a12')+pontos([[-8,-3],[0,3],[7,-2],[-3,11]],'#ffe28a',1.7)+p('M-14 -11Q-4 -20 0 -12Q4 -20 14 -11Q4 -6 0 -9Q-4 -6 -14 -11Z','#5f9e35'));
  const cer=(x,y,k=1)=>em(x,y,k,'<path d="M0 -8Q4 -24 14 -28" stroke="#5f7a2c" stroke-width="3" fill="none"/>'+bola('#d01f2e','#9c1220','#ff8a8f',12));
  const D={
    brigadeiro:()=>tres(doc(CH,gran('#2f1407')+conf(['#a8683f']))),
    beijinho:()=>tres(doc(BR,gran('#d8c7ab')+r(-2,-46,4,14,'#6b3b1c',2)+o(0,-46,5,4,'#6b3b1c'),AZ)),
    bichoPe:()=>tres(doc(RS,conf(['#fff','#fbd5df']),ROSA)),
    cajuzinho:()=>tres(p('M-24 10Q-34 -18 -10 -36Q14 -48 24 -26Q30 -6 22 12Z','#b87333')+p('M8 -40Q26 -36 26 -14Q26 2 22 12H4Q20 -10 8 -40Z','#94561f')+gran('#8a4f1d')+o(4,-38,11,7,'#e5b56b','transform="rotate(20 4 -38)"')+forma(...LAR)),
    doisAmores:()=>tres(em(0,-8,1,bola(...BR)+p('M0 -34A34 34 0 0 1 0 34Z','#5d2f17')+p('M12 -32A34 34 0 0 1 0 34Q30 14 12 -32Z','#43200d'))+conf(['#d8c7ab','#a8683f'])+forma(...LAR)),
    olhoSogra:()=>tres(p('M-34 2Q-32 -30 0 -34T34 2Q0 22 -34 2Z','#3d1a22')+p('M12 -32Q34 -24 34 2Q18 12 4 12Q28 -8 12 -32Z','#270e15')+o(0,-14,18,13,'#fff3cf')+o(0,-14,18,4,'#f0dca4')+r(-2,-28,4,14,'#6b3b1c',2)+forma(...OURO)),
    doceUva:()=>tres(doc(['#dff0b8','#b9d784','#ffffff'],o(4,-16,15,15,'#7fae3a')+o(-1,-21,5,4,'#c6e08c')+gran('#fff'),['#7d5aa6','#5f4186'])),
    camafeu:()=>tres(doc(BR,o(0,-22,17,12,'#a86a35')+'<path d="M0 -33V-11M-8 -30Q-12 -22 -7 -14M8 -30Q12 -22 7 -14" stroke="#6f3f18" stroke-width="3" fill="none"/>',OURO)),
    bombomAmeixa:()=>tres(domo(em(0,-32,1,o(0,0,17,12,'#54224a')+o(-5,-4,6,3,'#93578a')))),
    bombomCereja:()=>tres(domo(cer(0,-34,1.15))),
    bombomUva:()=>tres(domo(em(0,-34,1,bola('#8fbf45','#6b9a2b','#dcf0ae',14)))),
    bombomDamasco:()=>tres(domo(o(0,-32,18,12,'#f59a24')+p('M4 -43Q18 -42 18 -32Q18 -21 2 -20Q12 -30 4 -43Z','#d97a0c')+o(-6,-36,5,3,'#ffd08a'))),
    bombomMorango:()=>tres(domo(mor(0,-34,1.1))),
    trufa:()=>tres(doc(['#4a2310','#331507','#7a4526'],'<path d="M-26 -22Q-8 -34 4 -20T30 -22M-32 -6Q-12 -18 2 -6T32 -8" stroke="#f3dcc0" stroke-width="4" fill="none" stroke-linecap="round"/>',OURO)),
    copo:()=>tres(p('M-28 -16H28L20 36H-20Z','#4d2611')+p('M10 -16H28L20 36H4Z','#35180a')+o(0,-16,28,9,'#7a4526')+p('M-22 -18Q-20 -34 -6 -32Q0 -46 10 -33Q24 -32 22 -18Q0 -8 -22 -18Z','#fff8ea')+mor(2,-36,.7)),
    pudim:()=>tres(p('M-24 -24H24L36 26Q0 38 -36 26Z','#ffcf5e')+p('M8 -24H24L36 26Q22 32 8 32Z','#e5a836')+o(0,-24,24,9,'#a8560f')+p('M-24 -24Q-26 -6 -22 2Q-17 6 -15 -8Q-8 -4 -6 8Q0 14 3 -4Q10 -6 13 2Q20 6 24 -24Q0 -12 -24 -24Z','#a8560f')+o(-8,-26,8,3,'#d98a3a')),
    tortinha:()=>tres(torta('#fff3cf',mor(-13,-18,.95)+mor(13,-17,.95)+em(0,-26,.6,bola('#8fbf45','#6b9a2b','#dcf0ae',14))))
  };

  /* bolos: fatia com camadas [massa, recheio, cobertura, sombra da cobertura] */
  const fatia=([m,rc,cb,cs],x)=>o(104,172,88,12,'#2a1509','opacity=".14"')+o(100,166,90,13,'#fff')+o(100,164,78,9,'#e9ded2')+[0,1,2,3,4].map(i=>r(24,84+i*15.6,124,16,i%2?rc:m,0)).join('')+p('M24 84H148V162H128Q138 120 118 84Z','#2a1509','opacity=".08"')+p('M148 84L176 60V136L148 162Z',cb)+p('M148 84L176 60V136L148 162Z','#2a1509','opacity=".16"')+p('M24 84Q100 52 176 60L148 84Z',cb)+p('M24 84H148V92q-6 12 -13 2q-7 16 -15 1q-8 10 -15 0q-8 18 -16 0q-8 9 -14 0q-9 13 -16 0q-9 8 -14 0q-8 10 -21 -3Z',cb)+p('M24 84H148V87H24Z',cs)+x;
  const ralado=c=>[[70,78],[92,72],[112,76],[132,70],[150,66],[100,80],[126,79]].map(([x,y],i)=>`<rect x="${x}" y="${y}" width="10" height="3" rx="1.5" fill="${c}" transform="rotate(${i*50} ${x} ${y})"/>`).join('');
  const M={choc:'#5d2f17',br:'#ffe3a6',pt:'#4a2310'};
  const bomb=(c,s)=>em(126,56,.62,bola(c,s,'#fff8',26)+'<path d="M-24 -4Q-8 -16 4 -4T24 -8" stroke="#fff8ea" stroke-width="4" fill="none"/>');
  const B={
    bPrestigio:()=>fatia([M.choc,'#fff8ea','#5a2c14','#7a4526'],ralado('#fff8ea')),
    bDoisAmores:()=>fatia([M.choc,'#fff3d6','#fff3d6','#ffffff'],em(112,58,.6,bola(...CH))+em(140,56,.6,bola(...BR))),
    bSonho:()=>fatia([M.br,'#b87a4a','#6b3118','#8f5733'],bomb('#ee5c8a','#c43a68')),
    bBrigadeiro:()=>fatia([M.choc,'#3d1a0a','#4a2310','#7a4526'],ralado('#a8683f')+em(126,54,.6,bola(...CH)+gran('#a8683f'))),
    bBrigadeirao:()=>fatia(['#4a2310','#4a2310','#331507','#7a4526'],ralado('#a8683f')),
    bCocada:()=>fatia([M.br,'#fffaf0','#fffaf0','#fff'],ralado('#d9c7a5')+em(128,56,.7,p('M-24 0A24 24 0 0 0 24 0Z','#7a4526')+o(0,0,24,8,'#fff'))),
    bFrutas:()=>fatia([M.br,'#fffaf0','#fffaf0','#fff'],mor(104,58,.95)+em(130,56,1,bola('#8fbf45','#6b9a2b','#dcf0ae',12))+em(150,54,1,bola('#f59a24','#d97a0c','#ffd08a',11))),
    bAbacaxi:()=>fatia([M.br,'#ffd34d','#fffaf0','#fff'],ralado('#e8d9ba')+em(126,56,1,o(0,0,22,13,'#ffc220')+o(0,0,7,4,'#fff3cf')+'<path d="M-20 0H-9M9 0H20M0 -12V-5M0 5V12" stroke="#d99a14" stroke-width="2"/>')),
    bOuro:()=>fatia([M.br,'#fff3d6','#fffaf0','#fff'],bomb('#f3c64a','#c99522')),
    bQuatroLeites:()=>fatia([M.br,'#fff3d6','#fff3d6','#fff'],mor(108,56,1)+mor(138,52,1)),
    bFloresta:()=>fatia([M.pt,'#fffaf0','#fffaf0','#fff'],ralado('#4a2310')+cer(108,62,.95)+cer(138,56,.95)),
    bMarta:()=>fatia([M.br,'#f0b34a','#fff3d6','#fff'],p('M96 62l10 -14l9 12l10 -16l10 14l11 -13l8 15q-28 12 -58 2Z','#fff')+em(124,64,.6,o(0,0,17,12,'#54224a')+o(-5,-4,6,3,'#93578a'))),
    bMorango:()=>fatia([M.br,'#ee6f82','#fffaf0','#fff'],mor(124,50,1.35))
  };
  const bolo=()=>sombra(58,178)+r(34,166,140,10,'#fff',5)+r(34,171,140,5,'#e3c9c0',3)+p('M50 100H158V160q0 7 -8 7H58q-8 0 -8 -7Z','#f7a8b8')+p('M128 100H158V160q0 7 -8 7H122q8 -30 6 -67Z','#de7f95')+r(50,130,108,9,'#fff6ea',0)+p('M46 100q0 -20 20 -20H142q20 0 20 20q0 14 -9 14t-9 -10q0 20 -10 20t-10 -18q0 12 -10 12t-10 -12q0 22 -10 22t-10 -20q0 14 -10 14t-10 -14q0 16 -9 16t-9 -14Z','#fffaf0')+[76,104,132].map((x,k)=>r(x-4,46,8,36,k===1?'#1b8a8f':'#c8230f',2)+r(x+1,46,3,36,'#2a150930',1)+p(`M${x} 24q10 12 0 20q-10 -8 0 -20Z`,'#ff8a00')).join('');
  const churros=()=>sombra(70,170)+[[-14,70],[0,100],[14,130]].map(([g,y])=>em(100,y,1,r(-62,-13,124,26,'#d08a3a',13)+r(-58,-8,114,4,'#eeb872')+r(-58,0,114,4,'#a8641a')+r(-58,7,114,3,'#eeb872')+o(58,0,8,10,'#5d2f17'),g)).join('');
  const un={...S,...D,...B,bolo,churros};
  const mini=doc(CH,conf());
  const festa=()=>p('M10 212a170 170 0 0 1 340 0Z','#f57c14')+[[44,46,'#ffc220',20],[96,16,'#fff',-30],[300,34,'#ffc220',40],[330,84,'#fff',10],[22,104,'#fff',60],[258,12,'#f57c14',15]].map(([x,y,c,g])=>`<rect x="${x}" y="${y}" width="12" height="7" fill="${c}" transform="rotate(${g} ${x} ${y})"/>`).join('')+em(62,-10,1.14,bolo())+r(6,196,128,9,'#fff',4)+em(34,176,.68,coxa)+em(102,176,.68,coxa)+em(68,176,.78,coxa)+r(228,196,128,9,'#fff',4)+[[256,176],[292,176],[328,176],[274,146],[310,146],[292,116]].map(([x,y])=>em(x,y,.5,mini)).join('');
  return d=>d==='festa'?`<svg viewBox="0 0 360 212" aria-hidden="true">${festa()}</svg>`:`<svg viewBox="0 0 200 200" aria-hidden="true">${(un[d]||bolo)()}</svg>`;
})();
