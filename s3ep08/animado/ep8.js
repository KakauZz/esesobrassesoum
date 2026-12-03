// ===== S3 EP8 — "A pergunta" — cenas =====
const R8a={l:['Você disse sim.','Então eu vou te contar.']},R8b={l:['Na minha vida, a gente','também gravou essa fita.']},
  R8c={l:['Depois, a banda brigou','por uma bobagem.','E acabou.']},R8d={l:['Eu nunca mais toquei.','Não quero isso pra você.']},
  R8e={l:['Ele não te contou tudo.','A banda não acabou','sozinha.'],red:1,time:'00:01'},R8f={l:['Quem desistiu foi ele.','Manda a fita pra RÁDIO!'],red:1,time:'00:01'};
const h8=s=>'DIA 8 · '+s,h9=s=>'DIA 9 · '+s;
const HUD8=['','',h8('18:00'),h8('18:00'),h8('18:00'),h8('18:01'),h8('18:01'),h8('18:02'),h8('18:02'),h8('18:02'),'',h8('18:30'),h8('18:31'),h8('18:32'),h8('18:32'),h8('18:35'),h8('18:38'),h8('18:40'),h8('18:41'),'',
  h8('23:59'),h8('23:59'),h8('23:59'),h8('23:59'),h8('23:59'),h8('23:59'),h8('23:59'),h9('00:01'),h9('00:01'),h9('00:01'),h9('00:01'),'','','','',''];
const JK=330,MK8=800,CH8=1720;   // posições na sala da Júlia
function e8Band(t,o){o=o||{};e5Room(t,{noKeys:1});e6JuliaKeys(JK,CH8,1.1,t,{play:o.play?1:0,press:o.play?[(Math.floor(t*4)%7)+3]:[],j:Object.assign({expr:o.jexpr||'feliz',blink:tzBlink(t,4)},o.j||{})});
  e4Play(MK8,CH8,1.2,Object.assign({t,expr:o.mexpr||'feliz',strum:o.play?1:0,blink:tzBlink(t,2)},o.m||{}))}
function e8Open(t,u,D){const M=D*.42;ctx.save();
  if(u<M){const kn=Math.max(0,Math.sin(u*14))>.6&&u<M*.7?1:0;const z=lerp(1,1.12,easeOut(u/M));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
    e1Door(u,{night:false,knock:kn,under:1,feet:1});ctx.setTransform(1,0,0,1,0,0);if(u>.15)tzTitle('TOC TOC',800,seg(u,.15,.3),110,'#fff')}
  else{const v=u-M,sh=Math.max(0,1-v*3);ctx.translate(Math.sin(t*90)*sh*24,0);fRect(0,0,W,H,'#ffb000');tzRays(540,1100,t*1.6,'rgba(255,255,255,1)',.14);
    matheus5(540,2300,2.1,{t,expr:'rindo',blink:0,armR:[150,20,'fist'],armL:[150,20,'fist']});
    {const k=easeBack(seg(v,0,.25));ctx.save();ctx.translate(540,1080);ctx.rotate(-.06+Math.sin(t*30)*.02);ctx.scale(k,k);fRect(-250,-110,500,220,'#fff',60);txtC('SIM!!!',0,8,'900 150px Oswald','#e0463d');ctx.restore()}
    tzConfetti(v,5,70)}
  ctx.restore();
  tzKicker('IMAGINE...',300,seg(u,.05,.3),'#e0463d');
  if(u>M){tzTitle('ELE DISSE SIM...',420,seg(u,M+.1,M+.3),88,'#fff');tzTitle('SEM SABER A PERGUNTA 😳',530,seg(u,M+.35,M+.55),66,'#fff')}
  const fl=Math.max(0,1-Math.abs(u-M)/.07)*.85;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
function EP8(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD8[oi];
  const bl=(sd)=>tzBlink(t,sd);const sala=(day)=>{e1Apto(t,{noSofa:1,noTV:1,day});e1SofaF(250,830,1500,1.3,day)};
  const julia=(o)=>e5Julia(540,1500,1.0,Object.assign({t,blink:bl(3)},o));
  const mBack=()=>matheusView(300,2050,1.55,'back',{t});
  ctx.save();
  switch(oi){
  case 0:{e8Open(t,u,D);break}
  case 1:{e8Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{const kn=Math.max(0,Math.sin(u*14))>.6&&p<.75?1:0;const z=lerp(1.08,1,eIO(p));ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);e1Door(u,{night:false,knock:kn,under:1,feet:1});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('QUINTA · 18H',330,seg(u,.05,.3),'#ff7a33');if(p>.35)tzTitle('TOC TOC',800,seg(p,.35,.5),110,'#fff');break}
  case 3:{const op=easeOut(seg(p,0,.45));e8DoorIn(t,op,()=>julia({expr:'feliz',talk:p>.55?1:0}));mBack();
    tzKicker('É A JÚLIA!',330,seg(p,.3,.5),'#6a3fb5');if(p>.6)e1Bubble(780,640,1.1,['Matheus, eu','quero te','perguntar...'],0,seg(p,.6,.8));break}
  case 4:{const sh=Math.sin(t*80)*10*(1-seg(p,.5,1));ctx.translate(sh,0);fRect(0,0,W,H,'#ffb000');tzRays(540,1100,t*1.6,'rgba(255,255,255,1)',.12);
    matheus5(540,2300,2.1,{t,expr:'rindo',blink:0,talk:1,armR:[150,20,'fist'],armL:[150,20,'fist']});ctx.setTransform(1,0,0,1,0,0);
    {const k=easeBack(seg(u,.05,.3));ctx.save();ctx.translate(540,1080);ctx.rotate(-.06);ctx.scale(k,k);fRect(-250,-110,500,220,'#fff',60);txtC('SIM!!!',0,8,'900 150px Oswald','#e0463d');ctx.restore()}
    tzTitle('ELE GRITA:',360,seg(u,.02,.2),96,'#fff');break}
  case 5:{const op=1;e8DoorIn(t,op,()=>{const jy=-Math.abs(Math.sin(t*7))*20;e5Julia(540,1500+jy,1.0,{t,expr:'rindo',blink:0,talk:1})});mBack();
    if(p>.1)e6Tears(540,1500,1.0,t);e1Bubble(760,600,1.15,['Você nem sabe','a PERGUNTA!'],0,seg(u,.1,.4));tzKicker('ELA RI 😂',330,seg(u,.02,.2),'#6a3fb5');break}
  case 6:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.07);const z=lerp(1,1.08,eIO(p));ctx.translate(540,1500);ctx.scale(z,z);ctx.translate(-540,-1500);
    e5Julia(640,2050,1.9,{t,expr:'feliz',blink:bl(2),talk:1,armR:[24,-145,'fist']});ctx.setTransform(1,0,0,1,0,0);
    e1Bubble(420,560,1.4,['Quer GRAVAR','a nossa música','comigo?'],0,seg(u,.1,.4));if(p>.7)tzTitle('GRAVAR! 🎙️',330,seg(p,.7,.85),100,'#6a3fb5');break}
  case 7:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.07);e5Julia(840,2050,1.6,{t,expr:'feliz',blink:bl(2)});
    const k=easeBack(seg(u,.15,.55));if(k>0){ctx.save();ctx.translate(340,lerp(1700,1150,easeOut(seg(u,.15,.55))));ctx.scale(k,k);e8Recorder(0,0,.85,{t,tape:false});ctx.restore()}
    tzKicker('DA BOLSA...',330,seg(u,.02,.2),'#6a3fb5');tzTitle('UM GRAVADOR ANTIGO',450,seg(p,.4,.6),80,'#fff');break}
  case 8:{fRect(0,0,W,H,'#ffd23f');tzRays(540,1000,t,'rgba(255,255,255,1)',.09);const q=seg(p,.35,.7);
    e8Recorder(540,1150,1.25,{t,tape:q>=1,spin:0});if(q>0&&q<1){ctx.save();e7Cassette(540+170*1.25,lerp(650,1130,easeOut(q)),.55,0,t);ctx.restore()}
    e1Bubble(540,560,1.35,['Era do meu avô.','Grava em FITA!'],0,seg(u,.05,.35));if(q>=1)tzKicker('CLIQUE!',1500,seg(p,.7,.8),'#e0463d');break}
  case 9:{fRect(0,0,W,H,'#7fd3ff');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(300,2250,1.7,{t,expr:'surpreso',blink:0,armR:[24,-145,'fist']});
    {const k=seg(u,.15,.45);ctx.save();ctx.translate(lerp(1300,770,easeOut(k)),1050);ctx.rotate(.06);tzPhone(0,0,1.0,0,()=>{e2Chat(u,[Object.assign({k:1},R7f)])});ctx.restore();
      const c=seg(p,.5,.75);if(c>0){ctx.strokeStyle='#e0463d';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(770-40,1050-180,90,40,0,0,7*c);ctx.stroke()}}
    tzTitle('FITA?! 📼',380,seg(u,.05,.3),130,'#16161c');tzKicker('A MENSAGEM DE ONTEM!',520,seg(p,.35,.55),'#e0463d');break}
  case 10:{fRect(0,0,W,H,'#2b2140');glow(540,1000,620,'rgba(255,220,150,A)',.28);const z=lerp(1,1.12,eIO(p));ctx.save();ctx.translate(540,1050);ctx.scale(z,z);e7Cassette(0,0,1.4,-.05,t);ctx.restore();
    tzTitle('COINCIDÊNCIA?',320,seg(u,.05,.3),100,'#fff');tzTitle('OU ALGUÉM SABIA? 👀',440,seg(p,.4,.6),80,'#ffd23f');break}
  case 11:{e8Band(t,{mexpr:'feliz'});e8Recorder(565,1640,.42,{t,rec:p>.35,spin:p>.35});
    if(p>.35){ctx.save();ctx.globalAlpha=Math.floor(t*2.5)%2?1:.35;fCirc(390,345,26,'#ff3b3b');ctx.restore();tzTitle('REC',345,1,96,'#ff3b3b')}else tzKicker('NA SALA DA JÚLIA',330,seg(u,.02,.2),'#6a3fb5');break}
  case 12:{e5Room(t,{noKeys:1});const q=seg(p,.4,.95);e6JuliaKeys(JK,CH8,1.1,t,{play:1,press:[(Math.floor(t*4)%7)+3],j:{expr:'feliz'}});e4Play(MK8,CH8,1.2,{t,expr:'feliz',strum:1,blink:bl(2)});
    e8Recorder(565,1640,.42,{t,rec:1,spin:1});if(q>0)e6Cat(lerp(1200,700,q),1640,1.0,-1,{t,walk:q<1?t*9:null});
    tzKicker('TENTATIVA 1',330,seg(u,.02,.2),'#2bb673');if(p>.55)tzTitle('...ATÉ O GATO 🐱',450,seg(p,.55,.7),90,'#e0463d');break}
  case 13:{const sh=Math.sin(t*60)*8*(1-seg(p,.4,1));ctx.translate(sh,0);e5Room(t,{noKeys:1});e6JuliaKeys(JK,CH8,1.1,t,{j:{expr:'surpreso',blink:0}});e4Play(MK8,CH8,1.2,{t,expr:'surpreso',blink:0});
    e8Recorder(565,1640,.42,{t,rec:1,spin:1});e6Cat(690,1640,1.0,-1,{t});ctx.setTransform(1,0,0,1,0,0);
    {const k=easeBack(seg(u,.02,.25));ctx.save();ctx.translate(560,1180);ctx.scale(k,k);fRect(-170,-70,340,140,'#fff',50);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(40,60);ctx.lineTo(90,140);ctx.lineTo(100,60);ctx.fill();txtC('MIAU!',0,8,'900 84px Oswald','#e0463d');ctx.restore()}
    tzTitle('BEM NO MEIO! 😂',400,seg(p,.3,.5),92,'#e0463d');break}
  case 14:{fRect(0,0,W,H,'#2a2620');tzRays(540,1000,t,'rgba(255,210,63,1)',.06);const c=String(Math.max(0,Math.round(70*(1-seg(p,.1,.8))))).padStart(3,'0');
    e8Recorder(540,1100,1.4,{t,rew:p<.85,spin:p<.85,counter:c});tzTitle('DE NOVO! ⏪',400,seg(u,.05,.3),110,'#ffd23f');tzKicker('DO COMEÇO',540,seg(p,.3,.5),'#ff7a33');break}
  case 15:{e5Room(t,{noKeys:1});e6JuliaKeys(JK,CH8,1.1,t,{play:1,press:[(Math.floor(t*4)%7)+3],j:{expr:'feliz',talk:1}});e4Play(MK8,CH8,1.2,{t,expr:'feliz',strum:1,talk:1,blink:bl(2)});
    e8Recorder(565,1640,.42,{t,rec:1,spin:1});e2CatSleep(150,1710,.6,t);
    for(let j=0;j<6;j++){const q=(t*.5+j/6)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',300+j*100,900-q*240,'900 70px Inter','#6a3fb5');ctx.restore()}
    tzKicker('TENTATIVA 2',330,seg(u,.02,.2),'#2bb673');tzTitle('A VOZ DOS DOIS 🎶',450,seg(p,.5,.7),86,'#6a3fb5');break}
  case 16:{const z=lerp(1.0,1.18,eIO(p));ctx.translate(565,1350);ctx.scale(z,z);ctx.translate(-565,-1350);e5Room(t,{noKeys:1});glow(560,1200,700,'rgba(255,210,120,A)',.3);
    e6JuliaKeys(JK,CH8,1.1,t,{play:1,press:[(Math.floor(t*4)%7)+3],j:{expr:'feliz'}});e4Play(MK8,CH8,1.2,{t,expr:'feliz',strum:1,blink:bl(2)});e8Recorder(565,1640,.42,{t,rec:1,spin:1});
    ctx.setTransform(1,0,0,1,0,0);tzTitle('PERFEITO ✔',420,seg(p,.3,.5),120,'#2bb673');break}
  case 17:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);const k=seg(p,.1,.75);e8Cassette(540,1050,1.7,-.03,0,'a nossa música',k);
    if(k>0&&k<1){const px=540-260+520*k,py=1050-100;ctx.save();ctx.translate(px,py);ctx.rotate(.5);fRect(-12,-150,24,150,'#6a3fb5',6);ctx.fillStyle='#16161c';ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(12,0);ctx.lineTo(0,26);ctx.fill();ctx.restore()}
    tzKicker('NA ETIQUETA...',330,seg(u,.02,.2),'#6a3fb5');break}
  case 18:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.07);
    e5Julia(780,2050,1.6,{t,expr:'feliz',blink:bl(2),talk:p<.5?1:0,armL:[80,-5,'open']});matheus5(300,2050,1.6,{t,expr:p>.55?'rindo':'surpreso',blink:bl(5),armR:[80,-5,'open']});
    const q=easeOut(seg(p,.2,.55));e8Cassette(lerp(640,430,q),1180,.4,-.05,0,'a nossa música',1);
    e1Bubble(780,560,1.3,['Guarda você.'],0,seg(u,.05,.35));break}
  case 19:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2),talk:1,armR:[80,-5,'point']});
    tzTitle('E VOCÊ?',380,seg(u,.05,.3),150,'#fff');tzKicker('TEM MÚSICA NA GAVETA?',560,seg(u,.35,.6),'#16161c');break}
  case 20:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 21:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},R8a)],{typing:u<.15}));tzKicker('ELE VAI CONTAR',220,seg(p,.55,.75),'#ff7a33');break}
  case 22:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R8a),Object.assign({k:seg(u,.1,.4)},R8b)]));tzKicker('A MESMA FITA 📼',220,seg(p,.55,.75),'#ff7a33');break}
  case 23:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R8a),Object.assign({k:1},R8b),Object.assign({k:seg(u,.1,.4)},R8c)]));tzKicker('UMA BRIGA BOBA',220,seg(p,.55,.75),'#e0463d');break}
  case 24:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R8b),Object.assign({k:1},R8c),Object.assign({k:seg(u,.1,.4)},R8d)]));tzKicker('NUNCA MAIS TOCOU',220,seg(p,.55,.75),'#e0463d');break}
  case 25:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);const z=lerp(1,1.1,eIO(p));ctx.translate(540,1500);ctx.scale(z,z);ctx.translate(-540,-1500);
    matheus5(540,2250,2.0,{t,expr:'pensativo',blink:bl(6),armR:[24,-145,'fist']});ctx.setTransform(1,0,0,1,0,0);tzTitle('ERA ESSE',340,seg(u,.05,.3),110,'#fff');tzTitle('O MEDO 😔',460,seg(u,.25,.5),110,'#ffd23f');break}
  case 26:{sala(0);const lk=p<.5?-1:1;matheus5(540,1560,1.3,{t,expr:'pensativo',look:lk,head:lk*6,blink:bl(4)});e1TableFront(t,{});
    e8Cassette(330,1440,.28,-.1,0,'a nossa música',1);e4Guitar(930,1560,.62,-.18);
    {const k=seg(p,.05,.25),k2=seg(p,.55,.75);if(k>0&&p<.5){ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(330,1440,90,62,0,0,7*k);ctx.stroke()}
      if(k2>0){ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(915,1330,110,260,-.18,0,7*k2);ctx.stroke()}}
    tzKicker(p<.5?'A FITA...':'...E O VIOLÃO',330,1,'#ff7a33');break}
  case 27:{if(p<.4){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.2;fRect(140,640,800,480,'#111320',40);txtC(fl?'00:01':'00:00',540,890,'700 300px Oswald','#c08bff');glow(540,880,520,'rgba(170,100,255,A)',.35)}
    else{const v=u-D*.4;e1PhoneScene(v,()=>{tzLock(v,'00:01');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25,red:1})}tzKicker('DE NOVO?!',220,seg(p,.45,.6),'#e0463d');break}
  case 28:{e1PhoneScene(u,()=>e2Chat(u,[],{typing:1}),{red:1});tzTitle('FORA DO HORÁRIO',300,seg(u,.05,.3),84,'#fff');tzKicker('É O OUTRO 👀',420,seg(p,.4,.6),'#e0463d');break}
  case 29:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.1,.4)},R8e)]),{red:1});tzKicker('NÃO CONTOU TUDO?',220,seg(p,.55,.75),'#e0463d');break}
  case 30:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R8e),Object.assign({k:seg(u,.1,.4)},R8f)]),{red:1});tzKicker('PRA RÁDIO?! 📻',220,seg(p,.55,.75),'#ffd23f');break}
  case 31:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);e8Cassette(540,1120,.75,0,t,'a nossa música',1);
    e1Bubble(290,720,1.35,['ESCONDE 🙈'],0,seg(u,.05,.3),'23:59');e1Bubble(790,720,1.35,['MOSTRA 📻'],1,seg(u,.35,.6),'00:01');tzTitle('ESCONDER × MOSTRAR',360,seg(p,.6,.8),78,'#ffd23f');break}
  case 32:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,9,70);matheus5(540,2250,2.0,{t,expr:'pensativo',blink:bl(5),look:Math.sin(u*2)>0?-1:1});
    tzTitle('NÃO SOFRER...',340,seg(u,.05,.3),100,'#7fd3ff');tzTitle('OU VIVER? 💭',460,seg(p,.45,.65),110,'#ffd23f');break}
  case 33: case 34: case 35:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['Guardar a fita','na gaveta (23:59)'],CB=['Mandar pra rádio','do bairro (00:01)'];
    if(oi<35){e1Choice(oi===33?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===34?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      matheus5(540,1640,.8,{expr:'desconfiado',t,look:oi===33?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,.9,'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      if(ec>0){e8Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;
        tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('A FITA SAI',420,ec,110,'#fff');tzTitle('DA GAVETA?',540,ec,110,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 9',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
