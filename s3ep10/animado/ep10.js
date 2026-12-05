// ===== S3 EP10 — "Quem é ele?" — FINAL DA TEMPORADA 3 — cenas =====
const R10a={l:['Agora chega.','Para com a música.']};
const h10_=s=>'DIA 10 · '+s;
const HUD10=['','',h10_('08:00'),h10_('08:01'),h10_('08:02'),h10_('08:03'),h10_('08:03'),h10_('08:04'),h10_('08:04'),h10_('10:00'),h10_('10:02'),h10_('10:03'),h10_('10:04'),'',
  h10_('15:00'),h10_('15:01'),h10_('15:01'),h10_('15:01'),h10_('15:02'),h10_('15:02'),h10_('15:02'),h10_('15:03'),h10_('15:03'),h10_('15:03'),h10_('15:04'),h10_('15:04'),h10_('15:05'),
  h10_('23:59'),h10_('23:59'),h10_('23:59'),h10_('23:59'),'DIA 11 · 00:00','DIA 11 · 00:00','DIA 11 · 00:01','DIA 11 · 00:02','','','',''];
const JX10=330,MX10=800,CH10=1720;
function e10Sala(t,o){o=o||{};e1Apto(t,{noSofa:1,noTV:1,day:o.day});e1SofaF(250,830,1500,1.3,o.day?1:0);
  matheus5(o.mx||470,1560,1.3,Object.assign({t,expr:'feliz',blink:tzBlink(t,4)},o.m||{}));e1TableFront(t,{});if(o.env)e9Envelope(760,1450,.34,.08,t,{})}
function e10Open(t,u,D){const M=D*.5;ctx.save();
  if(u<M){const z=lerp(1,1.12,easeOut(u/M));fRect(0,0,W,H,'#120d26');tzRays(540,1050,t,'rgba(255,210,120,1)',.1);ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-540,-1050);
    const q=easeOut(seg(u,.1,M*.9));e9Envelope(540,1250,1.15,0,t,{});ctx.save();ctx.beginPath();ctx.rect(0,0,W,1250);ctx.clip();e10Photo(540,lerp(1500,900,q),.9,-.03,t,{sil:1});ctx.restore();
    ctx.setTransform(1,0,0,1,0,0);tzTitle('QUEM É ELE? 😳',440,seg(u,.15,.35),100,'#ffd23f')}
  else{const v=u-M,sh=Math.max(0,1-v*3);ctx.translate(Math.sin(t*90)*sh*22,0);fRect(0,0,W,H,'#2b1d4a');tzRays(540,1050,t*1.5,'rgba(255,200,120,1)',.12);
    e10Photo(540,1050,1.2,-.05,t,{sil:1});ctx.setTransform(1,0,0,1,0,0);tzTitle('O GRANDE FINAL',440,seg(v,.1,.35),96,'#fff')}
  ctx.restore();tzKicker('IMAGINE...',300,seg(u,.05,.3),'#e0463d');
  const fl=Math.max(0,1-Math.abs(u-M)/.07)*.85;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
function EP10(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+4.2;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD10[oi];
  const bl=(sd)=>tzBlink(t,sd);
  ctx.save();
  switch(oi){
  case 0:{e10Open(t,u,D);break}
  case 1:{e10Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{const z=lerp(1.12,1,eIO(p));ctx.translate(540,1300);ctx.scale(z,z);ctx.translate(-540,-1300);e10Sala(t,{day:1,env:1,m:{expr:'triste',blink:Math.sin(t*1.3)>.6?1:0}});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('SÁBADO · 8H',300,seg(u,.05,.3),'#ff7a33');tzTitle('NÃO DORMIU 😵',420,seg(p,.35,.55),96,'#fff');break}
  case 3:{fRect(0,0,W,H,'#2b2140');glow(540,1050,620,'rgba(255,220,150,A)',.25);const z=lerp(1,1.15,eIO(p));e9Envelope(540,1050,1.2*z,-.04,t,{name:1});
    tzTitle('AINDA FECHADO ✉️',380,seg(u,.05,.3),90,'#fff');tzKicker('O ENVELOPE DE ONTEM',500,seg(p,.4,.6),'#c08bff');break}
  case 4:{const q=eIO(seg(p,0,.9));const cx=lerp(0,700,q);e3HallSide(cx,{});const sd=Math.max(.15,Math.sin(Math.PI*clamp(q*1.05)));
    matheusView(540,1600,1.15,'side',{t,walk:q<1?t*6.5:null,stride:q<1?sd:0,expr:'pensativo'});
    tzKicker('MAS ANTES...',300,seg(u,.05,.3),'#ffd23f');tzTitle('A JÚLIA 🎹',420,seg(p,.35,.55),100,'#fff');break}
  case 5:{const op=seg(p,.3,.7);const z=lerp(1,1.08,eIO(p));ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);
    e5DoorFront(t,{open:op,light:op?0:.5,inside:()=>e5Julia(540,1610,1.12,{t,expr:'desconfiado',blink:bl(3)})});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('TOC TOC',300,seg(u,.05,.25),'#e0463d');if(p>.55)tzTitle('ABRIU! 😬',420,seg(p,.55,.7),100,'#fff');break}
  case 6:{fRect(0,0,W,H,'#6a3fb5');tzRays(540,1000,t,'rgba(255,255,255,1)',.06);e5Julia(540,2200,1.75,{t,expr:'bravo',blink:bl(3),talk:1});
    e1Bubble(540,640,1.55,['Você esperou a','NOITE INTEIRA','pra vir?'],1,seg(u,.05,.35),'JÚLIA 🎹 303');break}
  case 7:{fRect(0,0,W,H,'#ff7a33');tzRays(540,1000,t,'rgba(255,255,255,1)',.07);matheus5(540,2200,1.75,{t,expr:p<.5?'envergonhado':'feliz',blink:bl(2),talk:1});
    if(p<.5)e1Bubble(540,640,1.5,['Desculpa. A ficha','só tinha UMA linha...'],0,seg(u,.05,.3),'MATHEUS');
    else e1Bubble(540,640,1.6,['...mas a música','é NOSSA.'],0,seg(p,.5,.62),'MATHEUS');break}
  case 8:{fRect(0,0,540,H,'#ff7a33');fRect(540,0,540,H,'#6a3fb5');matheus5(290,1900,1.45,{t,expr:'envergonhado',blink:bl(3)});
    e5Julia(800,1900,1.45,{t,expr:p<.6?'desconfiado':'feliz',blink:bl(5),armL:[20,-120,'fist'],armR:[20,-120,'fist']});
    e1Bubble(780,700,1.5,['Então...','CONSERTA.'],1,seg(u,.1,.4),'JÚLIA');break}
  case 9:{const z=lerp(1,1.12,eIO(p));ctx.translate(540,1400);ctx.scale(z,z);ctx.translate(-540,-1400);e9Station(t,{});
    matheus5(380,1640,.95,{t,expr:'feliz',blink:bl(2)});e5Julia(600,1640,.95,{t,expr:'feliz',blink:bl(4)});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('10H · RÁDIO VILA',300,seg(u,.05,.3),'#e0463d');tzTitle('OS DOIS JUNTOS',420,seg(p,.3,.5),92,'#fff');break}
  case 10:{e10Studio(t,{talk:0});matheus5(300,1850,1.0,{t,expr:'feliz',talk:1,blink:bl(2),look:1});e5Julia(800,1850,1.0,{t,expr:'desconfiado',blink:bl(5)});
    tzTitle('CORRIGE AO VIVO! 🎙️',1050,seg(u,.05,.3),84,'#ffd23f');break}
  case 11:{fRect(0,0,W,H,'#2b2140');tzRays(540,1100,t,'rgba(255,210,63,1)',.08);e9Radio(540,1330,1.1,t,{on:1});
    e1Bubble(540,600,1.4,['CORREÇÃO! A nossa','música é da banda','Acordes e Teclas:','JÚLIA e MATHEUS!'],0,seg(u,.05,.3),'📻 LOCUTOR · RÁDIO VILA');
    if(p>.6)e7Banner(540,1040,.8,seg(p,.6,.8),t);if(p>.7)tzConfetti(u-D*.7,13,40);break}
  case 12:{fRect(0,0,W,H,'#3ddc97');tzRays(540,1000,t,'rgba(255,255,255,1)',.09);const pu=Math.max(0,Math.sin(seg(p,.3,.6)*Math.PI));
    matheus5(400-pu*20,1900,1.4,{t,expr:'rindo',blink:bl(2)});e5Julia(720,1900,1.4,Object.assign({t,expr:'rindo',blink:bl(4)},pu>.05?{armL:[90,-5,'fist']}:{}));
    if(pu>.5)txtC('POF!',520,1050,'900 90px Oswald','#fff');tzTitle('PERDOADO? 😅',380,seg(u,.05,.3),104,'#fff');break}
  case 13:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2),talk:1,armR:[80,-5,'point']});
    tzTitle('E VOCÊ?',360,seg(u,.05,.3),150,'#fff');tzKicker('JÁ PEDIU DESCULPA EM PÚBLICO?',540,seg(u,.35,.6),'#16161c');break}
  case 14:{e10Sala(t,{day:1,m:{expr:'pensativo',blink:bl(3)}});const q=easeOut(seg(p,.2,.8));ctx.save();ctx.translate(lerp(760,540,q),lerp(1450,1050,q));
    const sc=lerp(.34,.9,q);e9Envelope(0,0,sc,lerp(.08,-.03,q),t,{});ctx.restore();tzKicker('15H · EM CASA',300,seg(u,.05,.3),'#ff7a33');tzTitle('ABRIU! ✉️',420,seg(p,.6,.75),100,'#fff');break}
  case 15:{fRect(0,0,W,H,'#2b2140');tzRays(540,1000,t,'rgba(255,220,120,1)',.08);const q=easeOut(seg(u,.05,.6));
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,1450);ctx.clip();e10Photo(540,lerp(1700,1000,q),1.05,-.03,t,{});ctx.restore();e9Envelope(540,1450,1.05,0,t,{});
    tzTitle('QUEM É ESSE? 😳',330,seg(p,.3,.5),92,'#fff');if(p>.6){ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(520,850,170,110,0,0,7*seg(p,.6,.85));ctx.stroke()}break}
  case 16:{fRect(0,0,W,H,'#2b2140');glow(540,1000,620,'rgba(255,220,150,A)',.25);const k=seg(p,.05,.45);
    e10Flip(540,1020,1.15,t,k,{back:seg(p,.5,1)});tzTitle('A LETRA TREMIDA ✍️',330,seg(u,.05,.3),86,'#fff');break}
  case 17:{fRect(0,0,W,H,'#120d26');tzRays(540,1000,t,'rgba(255,200,120,1)',.1);const z=lerp(1,1.1,eIO(p));e10Photo(540,1020,1.15*z,-.04,t,{backSide:1,back:seg(u,.05,D*.8)});break}
  case 18:{const sh=Math.sin(t*70)*10*(1-seg(p,0,.5));ctx.translate(sh,0);fRect(0,0,W,H,'#e0463d');tzRays(540,1000,t,'rgba(255,255,255,1)',.1);
    matheus5(540,2250,2.0,{t,expr:'assustado',blink:0});ctx.setTransform(1,0,0,1,0,0);tzTitle('ERA ELE?! 😱',380,seg(u,.05,.3),120,'#fff');tzKicker('TODAS AS PISTAS...',520,seg(p,.45,.65),'#16161c');break}
  case 19:{fRect(0,0,W,H,'#1d2350');tzRays(540,1000,t,'rgba(255,210,63,1)',.06);
    e10Clue(300,700,1,seg(p,0,.2),'OS ÓCULOS',()=>e10Glasses(1));
    e10Clue(780,780,1,seg(p,.28,.48),'A FITA',()=>e8Cassette(0,0,.62,-.05,0,'a nossa música',1),'#6a3fb5');
    e10Clue(540,1250,1.1,seg(p,.6,.8),'CONTADOR 070',()=>e10Counter(1),'#ff7a33');tzKicker('PISTA POR PISTA',300,seg(u,.05,.3),'#ffd23f');break}
  case 20:{fRect(0,0,W,H,'#1d2350');tzRays(540,1000,t,'rgba(255,210,63,1)',.06);
    e10Clue(300,800,1,seg(p,0,.25),'O SELO 70',()=>e10Seal(1));
    e10Clue(780,800,1,seg(p,.35,.6),'A LETRA',()=>{fRect(-160,-110,320,220,'#fbf6e6',8);e5Tremble('Matheus',0,20,58,t,'#1f2f6b')},'#6a3fb5');
    if(p>.65){const k=seg(p,.65,.85);ctx.save();ctx.globalAlpha=k;txtC('= 70 ANOS',540,1260,'900 110px Oswald','#ffd23f');ctx.restore()}break}
  case 21:{fRect(0,0,W,H,'#2b2140');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);e10Old(300,1650,1.0,{t,expr:'feliz',blink:bl(4),armR:[80,-5,'point']});
    const q=seg(p,.2,.6);ctx.strokeStyle='#ffd23f';ctx.lineWidth=12;ctx.setLineDash([26,20]);ctx.beginPath();ctx.moveTo(430,1050);ctx.quadraticCurveTo(620,850,lerp(430,790,q),lerp(1050,1080,q));ctx.stroke();ctx.setLineDash([]);
    if(q>.95){fRect(700,990,180,90,'#d8b35a',12);txtC('303',790,1037,'900 56px Inter','#3a2418');e3Star(880,990,24,'#f2c230')}
    tzTitle('O TEMPO TODO',380,seg(u,.05,.3),100,'#fff');tzKicker('O MATHEUS DE 70',500,seg(p,.1,.3),'#ff7a33');break}
  case 22:{fRect(0,0,W,H,'#1b2a4a');glow(540,1050,620,'rgba(255,220,150,A)',.2);e10Letter(540,1000,1.05,t,seg(u,.05,D*.85),['O de 34 tem medo,','porque a banda brigou.']);
    tzKicker('A CARTA DELE',330,seg(u,.05,.3),'#c08bff');break}
  case 23:{fRect(0,0,W,H,'#1b2a4a');glow(540,1050,620,'rgba(255,220,150,A)',.2);const z=lerp(1,1.06,eIO(p));e10Letter(540,1000,1.05*z,t,seg(u,.05,D*.85),['Mas eu sei uma coisa','que ele ainda não sabe.'],{rot:.03});break}
  case 24:{fRect(0,0,W,H,'#f1a04a');tzRays(540,1000,t,'rgba(255,255,255,1)',.1);e10Photo(540,1050,1.1,.03,t,{});
    tzTitle('A MELHOR PARTE',300,seg(u,.05,.3),100,'#fff');tzTitle('DA MINHA VIDA ❤️',420,seg(p,.3,.5),100,'#fff');break}
  case 25:{fRect(0,0,W,H,'#1b2a4a');glow(540,1050,620,'rgba(255,220,150,A)',.2);e10Letter(540,1000,1.0,t,seg(u,.05,D*.85),['O meu arrependimento','não foi a briga.','Foi parar de tocar.'],{sign:1});break}
  case 26:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);matheus5(540,1600,1.0,{t,expr:'pensativo',blink:bl(6),look:Math.sin(u*2)>0?-1:1});
    e1Bubble(290,760,1.3,['34 ANOS','MEDO 😨'],0,seg(u,.05,.35),'23:59');e1Bubble(790,760,1.3,['70 ANOS','SAUDADE 💛'],1,seg(u,.35,.6),'FORA DO HORÁRIO');
    tzTitle('OS DOIS ERAM ELE',380,seg(p,.6,.8),86,'#ffd23f');break}
  case 27:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 28:{fRect(0,0,W,H,'#11163a');tzStars(t,3,40);matheus5(300,2250,1.7,{t,expr:'desconfiado',blink:bl(4)});
    ctx.save();ctx.translate(770,1000);ctx.rotate(.06);tzPhone(0,0,.85,0,()=>{tzLock(u,'23:59');tzNotif(-30,1,'Você (do futuro)','1 mensagem')});ctx.restore();
    if(p>.5){const k=easeBack(seg(p,.5,.7));ctx.save();ctx.translate(770,1000);ctx.scale(k,k);ctx.strokeStyle='#e0463d';ctx.lineWidth=26;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-150,-150);ctx.lineTo(150,150);ctx.moveTo(150,-150);ctx.lineTo(-150,150);ctx.stroke();ctx.restore()}
    tzKicker('O DE 34',300,seg(u,.05,.3),'#7fd3ff');if(p>.5)tzTitle('NÃO ABRE 🙅',420,seg(p,.5,.65),100,'#fff');break}
  case 29:{e10PowerOff(u,seg(p,.15,.75));if(p>.7)tzTitle('DESLIGOU 📴',380,seg(p,.7,.85),110,'#fff');break}
  case 30:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.1);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2)});
    tzTitle('O FUTURO',340,seg(u,.05,.3),120,'#fff');tzTitle('NÃO MANDA EM VOCÊ',470,seg(p,.3,.5),92,'#ffd23f');break}
  case 31:{const kn=u>D*.4;const z=lerp(1,1.06,eIO(p));ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);e5DoorFront(t,{light:.6});
    matheusView(540,1900,1.3,'back',Object.assign({t},kn?{armR:[130+Math.sin(t*20)*10,20,'fist']}:{}));e5GuitarOnBack(540,1900,1.3);ctx.setTransform(1,0,0,1,0,0);
    tzKicker('COM O VIOLÃO 🎸',300,seg(u,.05,.3),'#ffd23f');if(kn)tzTitle('TOC TOC',420,seg(u,D*.4,D*.4+.25),110,'#fff');break}
  case 32:{e5Room(t,{noKeys:1});e6JuliaKeys(540,CH10,1.15,t,{play:0,j:{expr:'feliz',blink:bl(4)}});
    tzTitle('ESPERANDO 🎹',380,seg(u,.05,.3),104,'#fff');break}
  case 33:{e8Band(t,{play:1});e6Cat(170,1880,1.1,1,{t});const k=seg(u,.05,.4);e7Banner(540,420,.75,k,t);
    for(let j=0;j<5;j++){const q=(t*.5+j/5)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',300+j*120,900-q*300,'900 66px Inter',['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);ctx.restore()}break}
  case 34:{const z=lerp(1,1.15,eIO(p));ctx.translate(690,800);ctx.scale(z,z);ctx.translate(-690,-800);e10Window(t,1);ctx.setTransform(1,0,0,1,0,0);
    tzTitle('SÓ OS DOIS',360,seg(u,.05,.3),104,'#fff');tzTitle('E A MÚSICA 🎶',480,seg(p,.35,.55),96,'#ffd23f');break}
  case 35:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,9,70);matheus5(540,2250,2.0,{t,expr:'pensativo',blink:bl(5)});
    tzTitle('MEDO PODE ATÉ',340,seg(u,.05,.3),100,'#7fd3ff');tzTitle('PROTEGER...',460,seg(p,.3,.5),100,'#7fd3ff');break}
  case 36:{ctx.fillStyle=lg(0,H,['#ff9a3c','#ffcf6b','#ffe9b0']);ctx.fillRect(0,0,W,H);tzRays(540,1100,t,'rgba(255,255,255,1)',.14);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(5)});
    tzTitle('...MAS TAMBÉM PODE',340,seg(u,.05,.3),92,'#fff');tzTitle('TIRAR TUDO DE BOM',460,seg(p,.3,.5),92,'#e0463d');break}
  case 37:{fRect(0,0,W,H,'#6a3fb5');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2),talk:1,armR:[80,-5,'point']});
    tzTitle('E VOCÊ?',330,seg(u,.05,.3),140,'#fff');tzKicker('OBEDECERIA O SEU EU DO FUTURO?',480,seg(p,.25,.45),'#ffd23f');tzTitle('COMENTA 👇',600,seg(p,.6,.75),100,'#fff');break}
  case 38:{const ec=seg(u,1.8,2.3);ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e8Band(t,{play:1});fRect(0,0,W,H,'rgba(10,10,30,.55)');tzTitle('FIM',820,seg(u,.05,.3),220,'#fff');tzKicker('DA TEMPORADA 3',1000,seg(u,.2,.45),'#ff7a33');ctx.restore()}
    if(ec>0){e10Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;
      tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('NOVA TEMPORADA',420,ec,104,'#fff');tzTitle('UMA HISTÓRIA NOVA',540,ec,84,'#ffd23f');tzKicker('SEGUE PRA NÃO PERDER 👆',1520,ec,'#ff7a33');ctx.restore()}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
