// ===== S4 EP1 — "O pensamento do chefe" — estreia da TEMPORADA 4 — cenas =====
const hD=s=>'DOMINGO · '+s;
const HUD41=['','','',hD('08:00'),hD('08:05'),hD('08:20'),hD('08:20'),hD('08:20'),hD('08:21'),hD('08:21'),hD('08:21'),hD('08:22'),hD('08:22'),hD('08:22'),'',
  hD('08:23'),hD('08:30'),hD('08:31'),hD('08:31'),hD('08:32'),hD('08:32'),'',hD('08:33'),hD('08:33'),hD('08:40'),hD('08:40'),hD('08:40'),hD('08:41'),hD('08:41'),hD('08:41'),hD('08:42'),hD('22:00'),'','','',''];
const CA41=['USAR O QUE OUVIU E','LEVAR A IDEIA PRO CHEFE'],CB41=['CONTAR A DICA PRO DUDU','E DEIXAR ELE APRESENTAR'];
const DUDU={hood:'#2aa876',hoodS:'#22956a',hoodD:'#1b7f59',hoodL:'#3cc28c',skin:'#b77a52',skinS:'#a66b45',skinD:'#8f5a38',hair:'#1f1712',hairD:'#140e0a',hairM:'#2c211a',hairL:'#3b2c22',jean:'#3b3f58',jeanS:'#30344a',jeanD:'#262a3c'};
function s4Dudu(x,chao,s,o){matheus5(x,chao,s,Object.assign({pal:DUDU,hair:'curly',top:'tee'},o||{}))}
function s4Pill(txt,y,k,bg,fg){if(k<=0)return;ctx.save();ctx.font='900 40px Inter';const w=ctx.measureText(txt).width+70;const q=easeBack(Math.min(1,k));ctx.translate(W/2,y);ctx.scale(q,q);fRect(-w/2,-38,w,76,bg,38);txtC(txt,0,2,'900 40px Inter',fg||'#fff');ctx.restore()}
// rua de lado (calçada horizontal); cx = quanto ele já andou
function s4Street(t,cx,o){o=o||{};const ox=-cx;ctx.fillStyle=lg(0,1300,['#9fd6f6','#d8f1ff']);ctx.fillRect(0,0,W,1300);fCirc(880,240,70,'#fff3b0');
  const B=[['#e8b4a0',520],['#c9d6ea',420],['#f2d49b',560],['#d9c2e8',470],['#bfe0c9',520],['#f0c0a8',440]];
  for(let k=-1;k<9;k++){const b=B[((k%6)+6)%6];const x=ox*.55+k*300;if(x<-320||x>W+20)continue;fRect(x,1300-b[1]-200,290,b[1]+200,b[0]);for(let r=0;r<4;r++)for(let q=0;q<2;q++)fRect(x+50+q*120,1300-b[1]-150+r*130,70,80,'rgba(255,255,255,.6)',6)}
  // padaria no fim da calçada
  const px=ox+1500;if(px<W+50&&px>-700){fRect(px,700,620,600,'#f6e2bf');fRect(px,640,620,80,'#c8323c');txtC('PADARIA',px+310,682,'900 52px Oswald','#fff');
    for(let i=0;i<8;i++)fRect(px+i*78,720,40,40,i%2?'#fff':'#c8323c');fRect(px+60,820,220,480,'#8a5530',8);fRect(px+80,840,180,440,'#bfe6ff',6);fRect(px+340,820,230,260,'#bfe6ff',8);for(let i=0;i<3;i++)m5ell(px+390+i*70,1050,28,12,'#e9b864')}
  fRect(0,1300,W,300,'#cfc6b8');ctx.fillStyle='#bdb3a4';for(let x=((ox%140)+140)%140-140;x<W;x+=140)ctx.fillRect(x,1300,6,300);
  fRect(0,1590,W,30,'#8d8577');fRect(0,1620,W,H-1620,'#55575f');
  // árvores na calçada
  for(let k=0;k<6;k++){const x=ox+k*620+300;if(x<-200||x>W+200)continue;fRect(x-14,1060,28,250,'#7a5236');fCirc(x,1000,120,'#5cae5a');fCirc(x-70,1050,80,'#4f9e4e');fCirc(x+70,1050,80,'#62b85f')}
  // folhas voando com o vento (ambiente)
  if(o.leaves)for(let i=0;i<6;i++){const q=(t*.18+i/6)%1;const lx=W-q*(W+200)+Math.sin(t*2+i)*30,ly=700+i*90+Math.sin(t*3+i)*40;ctx.save();ctx.translate(lx,ly);ctx.rotate(t*4+i);m5ell(0,0,14,7,i%2?'#e08a2e':'#c9a227');ctx.restore()}}
function s4Door(t,o){o=o||{};s4Bakery(t,{counter:false});fRect(300,520,480,1060,'#8a5530',12);fRect(330,550,420,1010,'#bfe6ff',8);
  ctx.save();rr(330,550,420,1010,8);ctx.clip();fRect(330,1250,420,320,'#cfc6b8');fCirc(560,1000,140,'#5cae5a');fRect(546,1060,28,200,'#7a5236');ctx.restore();
  fRect(330,880,420,10,'#8a5530');fRect(700,960,24,90,'#d8b35a',6)}
function s4Desk(t){fRect(0,0,W,H,'#dfe7f2');fRect(0,1180,W,H-1180,'#b9c4d4');for(let x=0;x<W;x+=180)fRect(x,0,4,1180,'rgba(150,165,190,.25)');
  fRect(120,560,320,220,'#fff',10);txtC('ALMEIDA & CIA',280,610,'900 30px Inter','#2f3f6e');fRect(160,650,240,8,'#c8d2e0');fRect(160,680,180,8,'#c8d2e0');fRect(160,710,210,8,'#c8d2e0')}
function s4DeskFront(t,o){o=o||{};fRect(120,1280,840,40,'#8a6a48');fRect(140,1320,800,280,'#a07a52');fRect(160,1340,760,6,'#8a6a48');
  // monitor + porta-retrato do bebê
  fRect(560,1080,300,190,'#2a2e3c',12);fRect(575,1095,270,160,'#4f8cff',6);fRect(690,1270,40,14,'#2a2e3c');
  ctx.save();ctx.translate(320,1200);ctx.rotate(-.06);fRect(-75,-85,150,170,'#f2c230',8);fRect(-62,-72,124,144,'#ffe9f2',4);
  fCirc(0,-12,34,'#b77a52');fCirc(0,-48,22,'#1f1712');m5ell(0,50,46,26,'#9ad3ff');fCirc(-11,-14,4,'#1d0e06');fCirc(11,-14,4,'#1d0e06');ctx.restore();
  if(o.heart){ctx.save();ctx.globalAlpha=.9;txtC('👶',320,1060,'60px Inter','#fff');ctx.restore()}}
function mvR(x,y,s,o){ctx.save();ctx.translate(x,0);ctx.scale(-1,1);matheusView(0,y,s,'side',o);ctx.restore()}
function S4E1(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+4.2;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=i;let hud=HUD41[oi];
  const bl=(sd)=>tzBlink(t,sd);
  const bak=(o)=>{s4Bakery(t,{cy:1380});};
  const duo=(bo,mo)=>{bak();s4Boss(360,1560,1.05,Object.assign({t,expr:'feliz',blink:bl(3)},bo||{}));matheus5(760,1560,1.05,Object.assign({t,expr:'feliz',blink:bl(2)},mo||{}))};
  const balcao=(bo,mo,cups)=>{s4Bakery(t,{counter:false});s4Boss(330,1520,1.0,Object.assign({t,expr:'pensativo',blink:bl(3)},bo||{}));matheus5(750,1520,1.0,Object.assign({t,expr:'feliz',blink:bl(2)},mo||{}));
    fRect(0,1250,W,36,'#8a5530');fRect(0,1286,W,H,'#a8693a');fRect(0,1286,W,10,'#7a4826');
    if(cups!==false){for(const cx of[400,690]){fRect(cx-34,1186,68,64,'#fff',10);fRect(cx-26,1186,52,12,'#6b3f22',4);ctx.strokeStyle='#fff';ctx.lineWidth=10;ctx.beginPath();ctx.arc(cx+40,1218,18,-1.4,1.4);ctx.stroke();
      ctx.save();ctx.globalAlpha=.5;for(let k=0;k<2;k++){const q=(t*.5+k/2)%1;m5ell(cx-8+k*16+Math.sin(q*6)*6,1170-q*70,7+q*5,10+q*6,'#fff')}ctx.restore()}}};
  ctx.save();
  switch(oi){
  case 0:{s4Open(t,u,D);break}
  case 1:{fRect(0,0,W,H,'#4f8cff');const k=easeBack(seg(u,.0,.35));matheus5(540,1560,1.25*k||.001,{t,expr:'feliz',blink:bl(2),armR:[128,42,'open']});
    s4Pill('MATHEUS',420,seg(u,.25,.5),'#ff7a33');s4Pill('24 ANOS',520,seg(u,.45,.7),'#fff','#2b2140');break}
  case 2:{fRect(0,0,W,H,'#1a1f45');glow(540,950,650,'rgba(120,140,255,A)',.3);const z=lerp(1.1,1,eIO(p));ctx.save();ctx.translate(540,950);ctx.scale(z,z);ctx.translate(-540,-950);
    tzPhone(540,950,1.05,0,()=>{tzLock(u,'08:00')});ctx.restore();tzKicker('DOMINGO',300,seg(u,.05,.3),'#ff7a33');tzTitle('UM DIA NORMAL...',420,seg(p,.35,.55),92,'#fff');break}
  case 3:{e1Apto(t,{noSofa:1,noTV:1,day:1});e1SofaF(250,830,1500,1.3,1);const sh=Math.sin(t*40)*4*seg(p,.15,.3);
    matheus5(540+sh,1560,1.3,{t,expr:p<.25?'feliz':'surpreso',blink:p<.15?1:bl(2),armR:p>.2?[150,40,'open']:undefined===0?0:[10,-60,'pocket']});e1TableFront(t,{});
    s4Buzz(450,880,t,seg(p,.2,.35),'#e0463d');s4Buzz(630,880,t,seg(p,.2,.35),'#e0463d');tzTitle('ZZZZZUMMM?! 🐝',380,seg(p,.3,.5),96,'#fff');break}
  case 4:{if(p<.5){e1Apto(t,{noSofa:1,noTV:1,day:1});e1SofaF(250,830,1500,1.3,1);const sh=seg(p,.2,.35)*(1-seg(p,.4,.5));
      matheus5(620,1560,1.3,Object.assign({t,expr:'desconfiado',blink:bl(2)},sh>.3?{armL:[110,-10,'open'],armR:[110,-10,'open']}:{}));e1TableFront(t,{});
      e1Cat(260,1610,1.0,1,{t});if(p>.05)tzTitle('O GATO ESTRANHOU 🐱',380,seg(p,.05,.2),84,'#fff');}
    else{const q=seg(p,.5,1);const cx=lerp(0,900,eIO(q));s4Street(t,cx,{leaves:1});const sd=Math.max(.15,Math.sin(Math.PI*clamp(q*1.05)));
      mvR(480,1580,1.1,{t,walk:t*6.5,stride:sd,expr:'feliz'});tzKicker('RUMO À PADARIA 🥖',300,seg(p,.52,.62),'#ffd23f')}break}
  case 5:{const z=lerp(1,1.08,eIO(p));ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);s4Queue(t);
    s4Boss(560,1560,1.0,{t,expr:'pensativo',blink:bl(3)});mvR(240,1560,1.0,{t,expr:'feliz'});
    ctx.setTransform(1,0,0,1,0,0);tzKicker('NA FILA DO PÃO',300,seg(u,.05,.3),'#ff7a33');if(p>.45){tzTitle('O CHEFE?! 😬',420,seg(p,.45,.6),100,'#fff');s4Pill('SEU OTÁVIO · O CHEFE',530,seg(p,.55,.7),'#2f3f6e')}break}
  case 6:{fRect(0,0,W,H,'#ffd23f');tzRays(540,1000,t,'rgba(255,255,255,1)',.1);const sh=Math.sin(t*60)*6*(1-seg(u,0,.5));matheus5(540+sh,2250,2.0,{t,expr:'surpreso',blink:0});
    s4Buzz(400,1070,t,1,'#6a3fb5');s4Buzz(680,1070,t,1,'#6a3fb5');tzTitle('UMA VOZ?! 😳',380,seg(u,.05,.3),110,'#16161c');tzKicker('NINGUÉM MEXEU A BOCA',520,seg(p,.4,.6),'#e0463d');break}
  case 7:{bak();const z=lerp(1.05,1.15,eIO(p));ctx.save();ctx.translate(540,1400);ctx.scale(z,z);ctx.translate(-540,-1400);s4Boss(540,1900,1.35,{t,expr:'pensativo',blink:bl(3)});ctx.restore();
    s4Think(540,560,1.15,['SEGUNDA-FEIRA, VOU TER','QUE DEMITIR ALGUÉM','DA EQUIPE...'],seg(u,.05,.35),540,890,{t,tag:'💭 SEU OTÁVIO'});break}
  case 8:{bak();const z=lerp(1,1.25,eIO(seg(p,0,.6)));ctx.save();ctx.translate(540,800);ctx.scale(z,z);ctx.translate(-540,-800);s4Boss(540,1700,1.1,{t,expr:'pensativo',blink:bl(3)});
    s4Think(540,560,.85,['...DEMITIR ALGUÉM...'],1,540,880,{t});ctx.restore();
    if(p>.35){ctx.strokeStyle='#e0463d';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(540,560,330,150,0,0,7*seg(p,.35,.6));ctx.stroke()}
    break}
  case 9:{fRect(0,0,W,H,'#e0463d');tzRays(540,1000,t*1.4,'rgba(255,255,255,1)',.12);matheus5(540,2250,2.0,{t,expr:'surpreso',blink:bl(5),armL:[150,20,'open'],armR:[150,20,'open']});
    tzTitle('ELE OUVE',360,seg(u,.05,.3),130,'#fff');tzTitle('PENSAMENTOS 😱',500,seg(p,.3,.5),110,'#ffd23f');break}
  case 10:{duo({expr:'feliz',talk:1},{expr:'envergonhado'});e1Bubble(430,620,1.45,['Bom dia, Matheus!','Domingão, hein?'],0,seg(u,.05,.3),'SEU OTÁVIO (EM VOZ ALTA)');break}
  case 11:{duo({expr:'feliz'},{expr:'desconfiado'});const k=seg(p,.35,.7);if(k>0){fRect(0,0,W,H,`rgba(40,20,80,${(.25*k).toFixed(2)})`);s4Think(400,600,.8,['...'],k,370,880,{t})}
    tzTitle('MAS O BALÃO...',360,seg(u,.05,.3),96,'#fff');break}
  case 12:{duo({expr:'desconfiado',look:1},{expr:'assustado'});fRect(0,0,W,H,'rgba(40,20,80,.25)');s4Think(450,600,1.3,['SERÁ QUE É ELE?'],seg(u,.0,.3),370,880,{t,col:'#e0463d',tag:'💭 SEU OTÁVIO'});
    if(p>.45){ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(760,1000,170,200,0,0,7*seg(p,.45,.7));ctx.stroke()}break}
  case 13:{const bt=Math.pow(Math.abs(Math.sin(t*7)),6);fRect(0,0,W,H,'#2b2140');glow(540,1000,700,'rgba(224,70,61,A)',.25+bt*.25);
    matheus5(540,2250,2.0,{t,expr:'assustado',blink:0});ctx.save();ctx.translate(820,700);const hs=1+bt*.25;ctx.scale(hs,hs);txtC('❤️',0,0,'150px Inter','#fff');ctx.restore();
    tzTitle('TUM TUM TUM',380,seg(u,.05,.3),110,'#ff4d6d');break}
  case 14:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2),talk:1,armR:[80,-5,'point']});
    tzTitle('E VOCÊ?',360,seg(u,.05,.3),150,'#fff');tzKicker('IA QUERER OUVIR O SEU CHEFE?',540,seg(u,.35,.6),'#16161c');if(p>.6)tzTitle('COMENTA 👇',680,seg(p,.6,.75),96,'#fff');break}
  case 15:{bak();const z=lerp(1,1.12,eIO(p));ctx.save();ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);
    const sc=Math.sin(t*14)*4;s4Boss(540,1900,1.35,{t,expr:'desconfiado',look:1,blink:bl(4),armR:[165+sc,10,'open']});
    if(p>.2){ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(668,1250,110,130,0,0,7*seg(p,.2,.45));ctx.stroke()}ctx.restore();
    tzTitle('REPARA 👀',360,seg(u,.05,.3),110,'#6a3fb5');tzKicker('COÇOU A ORELHA',490,seg(p,.3,.5),'#e0463d');break}
  case 16:{balcao({},{});const n=Math.floor(seg(p,.2,1)*4);const P=[[200,520,'...'],[520,440,'?'],[300,700,'...'],[460,620,'!']];
    for(let j=0;j<n;j++){const [x,y,s]=P[j];s4Think(x,y,.7,[s],1,330,820,{t:t+j})}tzKicker('NO BALCÃO ☕',300,seg(u,.05,.3),'#ff7a33');break}
  case 17:{balcao({expr:'pensativo'},{expr:'surpreso'});fRect(0,0,W,H,'rgba(40,20,80,.2)');s4Think(500,560,1.05,['QUEM ME TROUXER AMANHÃ','UMA IDEIA PRO BAIRRO...','FICA.'],seg(u,.05,.35),330,820,{t,tag:'💭 SEU OTÁVIO'});break}
  case 18:{fRect(0,0,W,H,'#3ddc97');tzRays(540,1000,t,'rgba(255,255,255,1)',.1);matheus5(540,2250,2.0,{t,expr:'rindo',blink:bl(2),armR:[150,20,'fist']});
    {const k=easeBack(seg(u,.1,.4));ctx.save();ctx.translate(820,760);ctx.scale(k,k);txtC('💡',0,0,'170px Inter','#fff');ctx.restore()}
    tzTitle('A RESPOSTA',360,seg(u,.05,.3),120,'#fff');tzTitle('DA PROVA!',490,seg(p,.3,.5),120,'#16161c');break}
  case 19:{balcao({expr:'triste'},{expr:'desconfiado'});const k=seg(p,.2,.8);s4Think(420,580,.6+k*.4,['...'],k,330,820,{t});tzTitle('MAS AÍ...',360,seg(u,.05,.3),104,'#fff');break}
  case 20:{balcao({expr:'triste'},{expr:'triste'});fRect(0,0,W,H,'rgba(40,20,80,.2)');s4Think(540,580,.95,['O DUDU TEM UM BEBÊ NOVINHO.','ELE PRECISA TANTO','DESSE EMPREGO... 👶'],seg(u,.05,.35),330,820,{t,tag:'💭 SEU OTÁVIO'});break}
  case 21:{s4Desk(t);const z=lerp(1.08,1,eIO(p));ctx.save();ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);s4Dudu(540,1600,1.15,{t,expr:'feliz',blink:bl(3)});s4DeskFront(t);ctx.restore();
    tzKicker('NO ESCRITÓRIO',300,seg(u,.05,.3),'#2f3f6e');s4Pill('DUDU · MESA DO LADO',440,seg(u,.25,.5),'#2aa876');break}
  case 22:{fRect(0,0,W,H,'#3ddc97');matheus5(540,2250,2.0,{t,expr:'feliz',blink:bl(2)});{const k=easeBack(seg(u,.2,.5));ctx.save();ctx.translate(840,800);ctx.scale(k,k);fCirc(0,0,90,'#fff');ctx.strokeStyle='#2bb673';ctx.lineWidth=22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-40,0);ctx.lineTo(-8,34);ctx.lineTo(46,-34);ctx.stroke();ctx.restore()}
    tzTitle('ELE SE SALVA...',380,seg(u,.05,.3),110,'#fff');break}
  case 23:{fRect(0,0,W,H,'#4a4f63');s4Dudu(540,2250,2.0,{t,expr:'triste',blink:bl(4)});tzTitle('MAS E O DUDU? 😟',380,seg(u,.05,.3),104,'#fff');break}
  case 24:{balcao({expr:'feliz',lift:seg(p,.4,.8)*30},{expr:'feliz'});const k=seg(p,.1,.3);if(k>0){for(let j=0;j<3;j++){const q=easeOut(seg(p,.1+j*.06,.35+j*.06));fCirc(460+j*30,1230-q*20,18,'#e8c35a');}}
    if(p>.15)tzTitle('PLIM 🪙',380,seg(p,.15,.3),100,'#fff');break}
  case 25:{balcao({expr:'feliz'},{expr:'pensativo'});const k=seg(p,.3,.8);s4Think(760,580,.6+.3*k,['...'],k,760,840,{t});tzKicker('SEM QUERER...',300,seg(u,.05,.3),'#ff7a33');break}
  case 26:{balcao({expr:'feliz'},{expr:'feliz'});s4Think(620,560,1.15,['O SENHOR É UM','BOM CHEFE, SABIA? 😊'],seg(u,.05,.35),760,840,{t,col:'#ff6b1a',tag:'💭 MATHEUS (SÓ PENSOU)',tagCol:'#ff6b1a'});break}
  case 27:{s4Door(t);const q=seg(p,0,.5);const turn=p>.55;
    if(!turn){const e=eIO(q);matheusView(540,lerp(1780,1600,e),lerp(1.45,1.15,e),'back',{t,pal:OTA,walk:q<1?t*6:null,stride:q<1?.6*(1-e*.7):0})}else s4Boss(540,1600,1.15,{t,expr:'feliz',blink:bl(3)});
    tzKicker('NA PORTA...',300,seg(u,.05,.3),'#ff7a33');if(turn)tzTitle('ELE PARA ✋',420,seg(p,.55,.7),100,'#fff');break}
  case 28:{s4Door(t);const sc=Math.sin(t*14)*4;s4Boss(540,1600,1.15,{t,expr:'feliz',talk:1,blink:bl(3),armR:[165+sc,10,'open']});
    e1Bubble(540,520,1.5,['Obrigado pelo','elogio, Matheus.'],0,seg(u,.05,.3),'SEU OTÁVIO (EM VOZ ALTA)');break}
  case 29:{const sh=Math.sin(t*70)*10*(1-seg(u,0,.6));fRect(0,0,W,H,'#bfe6ff');tzRays(540,1000,t,'rgba(255,255,255,1)',.15);
    matheus5(540+sh,2250,2.0,{t,expr:'assustado',blink:0});for(let j=0;j<6;j++){const q=(t*.4+j/6)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC('❄',150+j*160,1300-q*500,'60px Inter','#fff');ctx.restore()}
    tzTitle('ELE NÃO FALOU NADA',360,seg(u,.05,.3),84,'#2b2140');if(p>.5)tzTitle('SÓ PENSOU! 😳',490,seg(p,.5,.65),120,'#e0463d');break}
  case 30:{const q=eIO(p);s4Street(t,lerp(1400,1700,q),{});mvR(lerp(300,820,q),1580,1.0,{t,pal:OTA,walk:t*6,stride:.7,expr:'pensativo'});
    s4Think(lerp(300,820,q)-60,lerp(660,640,q),.7,['...'],1,lerp(300,820,q),930,{t});tzKicker('O BALÃO CONTINUA',300,seg(u,.05,.3),'#6a3fb5');tzTitle('ATÉ MEIA-NOITE 🕛',420,seg(p,.3,.5),96,'#fff');break}
  case 31:{e1Apto(t,{noSofa:1,noTV:1});e1SofaF(250,830,1500,1.3,0);matheus5(540,1560,1.3,{t,expr:'pensativo',blink:bl(4)});e1TableFront(t,{});e1Cat(260,1610,1.0,1,{t});
    tzTitle('E AGORA?',380,seg(u,.05,.3),130,'#fff');break}
  case 32:case 33:case 34:{fRect(0,0,W,H,'#2b2140');tzRays(540,1100,t,'rgba(255,255,255,1)',.05);
    matheus5(540,2250,1.6,{t,expr:'pensativo',blink:bl(3)});
    e1Choice(oi===32?seg(u,.05,.35):1,'A',CA41,'#2bb673',560);e1Choice(oi===33?seg(u,.05,.35):oi>33?1:0,'B',CB41,'#e0463d',840);
    tzKicker(oi===34?'COMENTA A OU B 👇':'VOCÊ DECIDE',300,seg(u,.05,.3),'#ffd23f');break}
  case 35:{const T0=L[L.length-1].b+.1,ec=seg(t,a+.2,a+.7);
    if(ec<1){ctx.save();ctx.globalAlpha=1-ec;fRect(0,0,W,H,'#2b2140');e1Choice(1,'A',CA41,'#2bb673',560);e1Choice(1,'B',CB41,'#e0463d',840);ctx.restore()}
    if(ec>0){s4Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('OUTRO PENSAMENTO 💭',420,ec,90,'#fff');tzTitle('DE QUEM SERÁ?',540,ec,80,'#ffd23f');tzKicker('SEGUE PRA NÃO PERDER 👆',1520,ec,'#ff7a33');ctx.restore()}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
