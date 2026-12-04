// ===== S3 EP9 — "A rádio" — cenas =====
const R9j={l:['Do Matheus? 😕','E eu?'],time:'19:06'},R9a={l:['Viu? Começou a briga.','Igual na minha vida.']},R9b={l:['Deixa ela esfriar.','Não bate naquela porta.']},
  R9c={l:['Desculpa a demora.','Tava procurando','os meus óculos.'],red:1,time:'00:01'},R9d={l:['Bate na porta.','Eu não bati. E me','arrependi a vida toda.'],red:1,time:'00:01'};
const h9_=s=>'DIA 9 · '+s,h10=s=>'DIA 10 · '+s;
const HUD9=['','',h9_('09:00'),h9_('09:02'),h9_('09:03'),h9_('09:03'),h9_('09:04'),h9_('19:00'),h9_('19:00'),h9_('19:01'),h9_('19:02'),h9_('19:02'),h9_('19:04'),h9_('19:04'),h9_('19:05'),h9_('19:06'),h9_('19:06'),h9_('19:06'),h9_('19:07'),h9_('19:07'),'',
  h9_('23:59'),h9_('23:59'),h9_('23:59'),h10('00:01'),h10('00:01'),h10('00:01'),h10('00:01'),h10('00:01'),h10('00:02'),h10('00:02'),h10('00:02'),'','','',''];
const JUL={who:'Júlia 🎹 303',av:'J',avc:'#e8b400',sub:'online'};
function e9Sala(t,o){o=o||{};e1Apto(t,{noSofa:1,noTV:1});e1SofaF(250,830,1500,1.3,0);
  matheus5(o.mx||470,1560,1.3,Object.assign({t,expr:'feliz',blink:tzBlink(t,4)},o.m||{}));e1TableFront(t,{});e9Radio(760,1440,.42,t,{on:o.on,notes:o.notes})}
function e9Open(t,u,D){const M=D*.46;ctx.save();
  if(u<M){const z=lerp(1,1.1,easeOut(u/M));ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);e9Facade(t,1);e9Radio(540,1180,1.35,t,{on:1,notes:1});
    ctx.setTransform(1,0,0,1,0,0);tzTitle('TOCOU NO RÁDIO 📻',440,seg(u,.15,.35),92,'#ffd23f')}
  else{const v=u-M,sh=Math.max(0,1-v*3);ctx.translate(Math.sin(t*90)*sh*24,0);fRect(0,0,W,H,'#5a1d2a');tzRays(540,1100,t*1.6,'rgba(255,120,140,1)',.12);
    matheus5(300,2250,1.8,{t,expr:'assustado',blink:0});
    {const k=easeBack(seg(v,0,.3));ctx.save();ctx.translate(lerp(1300,770,k),1080);ctx.rotate(.06);tzPhone(0,0,.9,0,()=>e9Chat(v,[Object.assign({k:1},R9j)],JUL));ctx.restore()}
    ctx.setTransform(1,0,0,1,0,0);tzTitle('...E DEU BRIGA? 😳',440,seg(v,.15,.4),88,'#fff')}
  ctx.restore();tzKicker('IMAGINE...',300,seg(u,.05,.3),'#e0463d');
  const fl=Math.max(0,1-Math.abs(u-M)/.07)*.85;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
function EP9(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD9[oi];
  const bl=(sd)=>tzBlink(t,sd);
  ctx.save();
  switch(oi){
  case 0:{e9Open(t,u,D);break}
  case 1:{e9Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{e9Station(t,{leaves:1});const q=eIO(seg(p,0,.85));const st_=Math.min(1,seg(p,0,.15))*(1-seg(p,.7,.85));
    matheusView(lerp(-60,470,q),1600,1.2,'side',{t,walk:t*7,stride:st_});tzKicker('SEXTA · 9H',300,seg(u,.05,.3),'#ff7a33');break}
  case 3:{const z=lerp(1,1.35,eIO(p));ctx.translate(685,1320);ctx.scale(z,z);ctx.translate(-685,-1320);e9Station(t,{});matheusView(470,1600,1.2,'side',{t});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('RÁDIO VILA · 98,7',300,seg(u,.05,.3),'#e0463d');if(p>.5)tzTitle('MANDE SUA MÚSICA!',420,seg(p,.5,.65),84,'#fff');break}
  case 4:{fRect(0,0,W,H,'#ffd23f');tzRays(540,1000,t,'rgba(255,255,255,1)',.09);const k=easeBack(seg(u,.02,.3));e9Form(540,1050,1.15*k,t,{circle:seg(p,.45,.75)});
    tzKicker('A FICHA',300,seg(u,.05,.25),'#e0463d');if(p>.5)tzTitle('SÓ UMA LINHA 👀',420,seg(p,.5,.65),90,'#16161c');break}
  case 5:{if(p<.55){fRect(0,0,W,H,'#ffd23f');tzRays(540,1000,t,'rgba(255,255,255,1)',.09);const q=seg(p,.05,.45);e9Form(540,1050,1.15,t,{name:q});
      if(q>0&&q<1){const px=540+(-120+380*q)*1.15,py=1050+80*1.15;ctx.save();ctx.translate(px,py);ctx.rotate(.5);fRect(-12,-170,24,170,'#1f2f6b',6);ctx.fillStyle='#16161c';ctx.beginPath();ctx.moveTo(-12,0);ctx.lineTo(12,0);ctx.lineTo(0,26);ctx.fill();ctx.restore()}
      tzTitle('RÁPIDO!',420,seg(u,.05,.25),100,'#16161c')}
    else{e9Box(t,seg(p,.6,.92));if(p>.92)tzKicker('PLOFT!',300,seg(p,.92,1),'#e0463d')}break}
  case 6:{fRect(0,0,W,H,'#2b2140');glow(540,1000,620,'rgba(255,220,150,A)',.28);const z=lerp(1,1.12,eIO(p));e9Form(540,1060,1.05*z,t,{name:1,circle:1});
    tzTitle('REPARA NA FICHA 👀',360,seg(u,.05,.3),86,'#fff');tzKicker('VAI FAZER FALTA',480,seg(p,.4,.6),'#e0463d');break}
  case 7:{e9Sala(t,{on:p>.55,m:p<.6?{expr:'feliz',armR:[80,-5,'point']}:{expr:'rindo'}});tzKicker('19H · EM CASA',300,seg(u,.05,.3),'#ff7a33');
    if(p>.55)tzTitle('LIGOU! 📻',420,seg(p,.55,.7),100,'#ffd23f');break}
  case 8:{fRect(0,0,W,H,'#2b2140');tzRays(540,1100,t,'rgba(255,210,63,1)',.08);e9Radio(540,1200,1.5,t,{on:1});
    e1Bubble(540,620,1.3,['E agora, uma fita','que chegou HOJE!'],0,seg(u,.05,.35),'📻 LOCUTOR · RÁDIO VILA');break}
  case 9:{e9Sala(t,{on:1,notes:1,m:{expr:'rindo',blink:bl(3)}});tzTitle('A MÚSICA DOS DOIS 🎶',360,seg(u,.05,.3),84,'#fff');break}
  case 10:{const z=lerp(1.12,1,eIO(p));ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-1000);e9Facade(t,seg(p,0,.75));ctx.setTransform(1,0,0,1,0,0);
    tzTitle('O PRÉDIO INTEIRO 🔊',330,seg(u,.05,.3),86,'#fff');break}
  case 11:{fRect(0,0,W,H,'#3a3f78');fRect(170,520,740,820,'#e9d2b4',14);ctx.save();rr(200,550,680,760,8);ctx.clip();ctx.fillStyle=lg(550,1310,['#0b1033','#2b2f6e']);ctx.fillRect(200,550,680,760);tzStars(t,3,25);fCirc(760,690,50,'#fff3c4');ctx.restore();
    fRect(536,550,8,760,'#e9d2b4');fRect(140,1300,800,60,'#c9a77e',10);
    const sw=Math.sin(t*5);ctx.save();ctx.translate(540,1305);ctx.rotate(sw*.04);e6Cat(0,0,1.5,1,{t:t*2.2});ctx.restore();
    for(let j=0;j<6;j++){const q=(t*.45+j/6)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',260+j*110,1100-q*380,'900 66px Inter',['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);ctx.restore()}
    tzTitle('ATÉ O GATO 🐱',360,seg(u,.05,.3),96,'#fff');break}
  case 12:{const z=lerp(1,1.15,eIO(p));fRect(0,0,W,H,'#2b2140');glow(540,1150,620,'rgba(255,200,120,A)',.25);ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);e9Radio(540,1200,1.5,t,{on:1});
    ctx.setTransform(1,0,0,1,0,0);tzTitle('O NOME... 😬',380,seg(u,.05,.3),110,'#fff');break}
  case 13:{fRect(0,0,W,H,'#2b2140');tzRays(540,1100,t,'rgba(255,210,63,1)',.08);e9Radio(540,1250,1.3,t,{on:1});
    e1Bubble(540,640,1.25,['A nossa música...','do MATHEUS, do','prédio da esquina!'],0,seg(u,.05,.35),'📻 LOCUTOR · RÁDIO VILA');
    if(p>.65)tzKicker('SÓ DO MATHEUS?!',1560,seg(p,.65,.8),'#e0463d');break}
  case 14:{fRect(0,0,540,H,'#ff7a33');fRect(540,0,540,H,'#6a3fb5');matheus5(290,2150,1.5,{t,expr:'surpreso',blink:bl(3)});
    e5Julia(800,2150,1.5,{t,expr:'triste',blink:bl(5)});const g=seg(p,.3,.6);fRect(540,0,540,H,`rgba(30,30,50,${(.55*g).toFixed(2)})`);
    if(g>0){ctx.save();ctx.globalAlpha=g;fCirc(800,800,90,'#fff');txtC('?',800,812,'900 130px Oswald','#6a3fb5');ctx.restore()}
    tzTitle('SÓ DO MATHEUS',330,seg(u,.05,.3),90,'#fff');tzKicker('E A JÚLIA?',450,seg(p,.3,.5),'#ffd23f');break}
  case 15:{e1PhoneScene(u,()=>{tzLock(u,'19:06');tzNotif(-30,seg(u,.15,.45),'Júlia 🎹 303','1 mensagem')},{buzz:u<1.2,s:1.25});tzKicker('É ELA 😬',220,seg(p,.4,.6),'#6a3fb5');break}
  case 16:{e1PhoneScene(u,()=>e9Chat(u,[Object.assign({k:seg(u,.1,.4)},R9j)],JUL));tzKicker('E EU?',220,seg(p,.45,.65),'#e0463d');break}
  case 17:{const sh=Math.sin(t*70)*8*(1-seg(p,0,.4));ctx.translate(sh,0);fRect(0,0,W,H,'#e0463d');tzRays(540,1000,t,'rgba(255,255,255,1)',.1);
    matheus5(300,2250,1.8,{t,expr:'assustado',blink:0});e9Form(790,1000,.5,t,{name:1,circle:seg(p,.2,.5),rot:.08});ctx.setTransform(1,0,0,1,0,0);
    tzTitle('FOI A FICHA! 😱',380,seg(u,.05,.3),100,'#fff');break}
  case 18:{const z=lerp(1,1.08,eIO(p));ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);e5DoorFront(t,{light:.55});matheusView(540,1830,1.15,'back',{t});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('PORTA FECHADA',300,seg(u,.05,.3),'#e0463d');break}
  case 19:{const kn=p<.45&&Math.max(0,Math.sin(u*14))>.6?1:0;ctx.translate(kn*8,0);
    e5DoorFront(t,{light:.45+.25*Math.sin(t*3)});ctx.setTransform(1,0,0,1,0,0);
    tzTitle('TOC TOC',300,seg(u,.05,.25),110,'#fff');if(p>.45)tzKicker('NINGUÉM ABRE...',580,seg(p,.45,.6),'#e0463d');
    if(p>.65){const c=seg(p,.65,.85);ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(540,1640,260,60,0,0,7*c);ctx.stroke()}break}
  case 20:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2),talk:1,armR:[80,-5,'point']});
    tzTitle('E VOCÊ?',360,seg(u,.05,.3),150,'#fff');tzKicker('JÁ LEVOU O CRÉDITO SEM QUERER?',540,seg(u,.35,.6),'#16161c');break}
  case 21:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 22:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.1,.4)},R9a)]));tzKicker('O DE 23:59',220,seg(p,.5,.7),'#7fd3ff');break}
  case 23:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R9a),Object.assign({k:seg(u,.1,.4)},R9b)]));tzKicker('NÃO BATE 🚪',220,seg(p,.5,.7),'#e0463d');break}
  case 24:{if(p<.4){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.2;fRect(140,640,800,480,'#111320',40);txtC(fl?'00:01':'00:00',540,890,'700 300px Oswald','#c08bff');glow(540,880,520,'rgba(170,100,255,A)',.35)}
    else{const v=u-D*.4;e1PhoneScene(v,()=>{tzLock(v,'00:01');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25,red:1})}tzKicker('É O OUTRO 👀',220,seg(p,.45,.6),'#e0463d');break}
  case 25:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.1,.4)},R9c)]),{red:1});tzKicker('ÓCULOS? 👓',220,seg(p,.55,.75),'#ffd23f');break}
  case 26:{fRect(0,0,W,H,'#7fd3ff');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(320,2250,1.7,{t,expr:'desconfiado',blink:bl(4),armR:[24,-145,'fist']});
    {const k=easeBack(seg(u,.1,.4));ctx.save();ctx.translate(790,1050);ctx.scale(k,k);ctx.rotate(Math.sin(t*3)*.08);ctx.strokeStyle='#16161c';ctx.lineWidth=16;
      for(const sx of[-1,1]){ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(sx*95,0,80,0,7);ctx.fill();ctx.stroke()}ctx.beginPath();ctx.moveTo(-15,-10);ctx.quadraticCurveTo(0,-30,15,-10);ctx.stroke();
      ctx.beginPath();ctx.moveTo(-175,-10);ctx.lineTo(-230,-40);ctx.moveTo(175,-10);ctx.lineTo(230,-40);ctx.stroke();ctx.restore()}
    tzTitle('ÓCULOS?! 🤔',380,seg(u,.05,.3),120,'#16161c');tzKicker('QUEM PRECISA DE ÓCULOS?',520,seg(p,.4,.6),'#e0463d');break}
  case 27:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R9c),Object.assign({k:seg(u,.1,.4)},R9d)]),{red:1});tzKicker('BATE NA PORTA!',220,seg(p,.55,.75),'#e0463d');break}
  case 28:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);matheus5(540,1560,1.0,{t,expr:'pensativo',blink:bl(6),look:Math.sin(u*2)>0?-1:1});
    e1Bubble(290,760,1.35,['NÃO BATE 🚪'],0,seg(u,.05,.3),'23:59');e1Bubble(790,760,1.35,['BATE! 🚪'],1,seg(u,.3,.55),'00:01');tzTitle('ORDENS OPOSTAS',380,seg(p,.55,.75),88,'#ffd23f');break}
  case 29:{fRect(0,0,W,H,'#2e2440');ctx.translate(0,-320);e1Door(1,{night:true,under:1});
    const q=easeOut(seg(p,.2,.75));ctx.save();ctx.beginPath();ctx.rect(0,1500,W,H+400);ctx.clip();glow(540,1520,260,'rgba(255,220,130,A)',.4*q);e9Envelope(540,lerp(1380,1580,q),.62,.04,t,{flat:.5});ctx.restore();
    ctx.setTransform(1,0,0,1,0,0);tzKicker('00:02',300,seg(u,.05,.25),'#c08bff');if(p>.5)tzTitle('UM ENVELOPE?!',420,seg(p,.5,.65),96,'#fff');break}
  case 30:{fRect(0,0,W,H,'#2b2140');glow(540,1000,620,'rgba(255,220,150,A)',.25);e5Score(290,1060,.55,1,t,{rot:-.06});e9Envelope(790,1060,.72,.05,t,{name:1});
    {const k=seg(p,.3,.6);if(k>0){ctx.save();ctx.globalAlpha=k;txtC('=',540,1060,'900 120px Oswald','#ffd23f');ctx.restore()}}
    tzTitle('A MESMA LETRA 😳',360,seg(u,.05,.3),92,'#fff');tzKicker('LETRA TREMIDA',480,seg(p,.4,.6),'#ff7a33');break}
  case 31:{fRect(0,0,W,H,'#2b2140');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);const z=lerp(1,1.08,eIO(p));e9Card(540,1050,1.15*z,t,seg(u,.1,.75*D));break}
  case 32:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,9,70);matheus5(540,2250,2.0,{t,expr:'pensativo',blink:bl(5),look:Math.sin(u*2)>0?-1:1});
    tzTitle('ESPERAR...',340,seg(u,.05,.3),100,'#7fd3ff');tzTitle('OU ARRISCAR? 💭',460,seg(p,.45,.65),100,'#ffd23f');break}
  case 33: case 34: case 35:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['Deixar a Júlia','esfriar (23:59)'],CB=['Bater na 303','agora (00:01)'];
    if(oi<35){e1Choice(oi===33?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===34?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      matheus5(540,1640,.8,{expr:'desconfiado',t,look:oi===33?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,.9,'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      if(ec>0){e9Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;
        tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('O GRANDE FINAL',420,ec,104,'#fff');tzTitle('QUEM É ELE?',540,ec,104,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 10',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
