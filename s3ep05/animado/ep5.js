// ===== S3 EP5 — "O rosto da 303" — cenas =====
const R1={l:['Não monta essa banda.','Eu sei como termina.']},ME5={l:['Termina como?'],me:1},R2={l:['Em briga. Eu vi.','Esquece a música.']},
  G5={l:['Ele esqueceu da','melhor parte.'],red:1,time:'00:01'};
const HUD5=['','','DIA 5 · 19:00','DIA 5 · 19:01','DIA 5 · 19:01','DIA 5 · 19:01','DIA 5 · 19:02','DIA 5 · 19:02','DIA 5 · 19:02','DIA 5 · 19:03',
  'DIA 5 · 19:04','DIA 5 · 19:05','DIA 5 · 19:05','','DIA 5 · 19:20','DIA 5 · 19:31','DIA 5 · 19:48','',
  'DIA 5 · 20:10','DIA 5 · 20:11','DIA 5 · 20:11','DIA 5 · 20:12','DIA 5 · 20:12','DIA 5 · 20:12','DIA 5 · 20:13','DIA 5 · 21:30','DIA 5 · 21:30','DIA 5 · 21:32',
  'DIA 5 · 23:59','DIA 5 · 23:59','DIA 5 · 23:59','DIA 5 · 23:59','DIA 6 · 00:01','DIA 6 · 00:01','DIA 6 · 00:02','','','',''];
function e5Open(t,u,D){const M=D*.5;
  ctx.save();const imp=u>.3?Math.max(0,1-(u-.3)*4):0;ctx.translate(Math.sin(t*90)*imp*20,0);
  const z=lerp(1.35,1.08,easeOut(seg(u,0,M)));ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);
  const op=seg(u,M,M+.6);
  e5DoorFront(t,{open:op*.55,light:.6+.4*Math.sin(t*8),inside:()=>{ctx.fillStyle='#000';ctx.beginPath();ctx.arc(560,860,110,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(560,1330,190,330,0,Math.PI,0);ctx.fill();fRect(370,1330,380,300,'#000');txtC('?',560,880,'900 140px Oswald','#ffd23f')}});
  ctx.restore();
  for(let j=0;j<3;j++){const q=seg(u,.15+j*.16,.3+j*.16);if(q>0&&q<1){ctx.save();ctx.globalAlpha=1-q;txtC('TOC',lerp(240,840,j/2),lerp(1250,1150,j/2)-q*40,'900 90px Oswald','#e0463d');ctx.restore()}}
  tzKicker('IMAGINE...',300,seg(u,.05,.35),'#e0463d');
  if(u>M){tzTitle('HOJE VOCÊ VÊ',420,seg(u,M,M+.2),96,'#fff');tzTitle('O ROSTO DELA 😳',1420,seg(u,M+.15,M+.35),104,'#ffd23f')}
  const fl=Math.max(Math.max(0,1-Math.abs(u-.3)/.08),Math.max(0,1-Math.abs(u-M)/.07)*.8);if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}
  if(u>M&&u<M+.25)e1Glitch(5,Math.floor(t*30))}
function EP5(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD5[oi];
  const bl=(sd)=>tzBlink(t,sd);const sala=(day)=>{e1Apto(t,{noSofa:1,noTV:1,day});e1SofaF(250,830,1500,1.3,day)};
  const walkR=(x,chao,s,q,expr)=>{const sd=Math.max(.15,Math.sin(Math.PI*clamp(q*1.05)));const wk=q<1?t*6.5:null;e5GuitarBack(x,chao,s,t,wk);matheusView(x,chao,s,'side',{t,walk:wk,stride:q<1?sd:0,expr})};
  ctx.save();
  switch(oi){
  case 0:{e5Open(t,u,D);break}
  case 1:{e5Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{const q=seg(p,0,1),cx=lerp(1050,1600,eIO(q));e3HallSide(cx,{});walkR(540,1600,1.15,q<.97?.5:1,'feliz');
    tzKicker('SEGUNDA · 19H',330,seg(u,.05,.3),'#ff7a33');tzTitle('VIOLÃO NAS COSTAS 🎸',460,seg(u,.5,.75),80,'#fff');break}
  case 3:{const q=seg(p,0,.6),cx=lerp(1600,1840,eIO(q));e3HallSide(cx,{glow303:.25+.15*Math.sin(t*5)});
    if(q<1)walkR(540,1600,1.15,q,'pensativo');else{e5GuitarBack(540,1600,1.15,t,null);matheusView(540,1600,1.15,'side',{t,expr:'pensativo'})}
    {const k=seg(p,.6,.8);if(k>0){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=10;ctx.beginPath();ctx.arc(540+1900-cx,842,90,0,7*k);ctx.stroke()}}
    tzTitle('A PORTA 303',420,seg(p,.55,.75),110,'#ffd23f');break}
  case 4:{const z=lerp(1,1.06,p);ctx.translate(540,1200);ctx.scale(z,z);ctx.translate(-540,-1200);e5DoorFront(t,{light:.5});
    const kn=u>D*.45;matheusView(540,1900,1.3,'back',Object.assign({t},kn?{armR:[130+Math.sin(t*20)*10,20,'fist']}:{}));e5GuitarOnBack(540,1900,1.3);ctx.setTransform(1,0,0,1,0,0);
    if(!kn){const pul=1+.12*Math.max(0,Math.sin(t*9));ctx.save();ctx.translate(860,560);ctx.scale(pul,pul);txtC('❤',0,0,'900 120px Inter','#e0463d');ctx.restore();tzKicker('RESPIRA FUNDO...',330,seg(u,.05,.3),'#6b4a2e')}
    else for(let j=0;j<3;j++){const q=seg(u,D*.45+j*.2,D*.45+j*.2+.35);if(q>0&&q<1){ctx.save();ctx.globalAlpha=1-q;txtC('TOC',lerp(300,800,j/2),760-q*40,'900 90px Oswald','#e0463d');ctx.restore()}}
    break}
  case 5:{e5Knob(t,seg(p,.25,.9));tzKicker('A MAÇANETA GIRA...',330,seg(u,.05,.3),'#ffd23f');break}
  case 6:{const op=seg(p,0,.4);const z=lerp(1,1.25,eIO(seg(p,.35,1)));ctx.translate(540,1150);ctx.scale(z,z);ctx.translate(-540,-1150);
    e5DoorFront(t,{open:op,inside:()=>{tzRays(540,900,t,'rgba(255,220,120,1)',.08*op);e5Julia(540,1610,1.12,{t,expr:p>.45?'feliz':'surpreso',blink:bl(3)})}});ctx.setTransform(1,0,0,1,0,0);
    {const fl=Math.max(0,1-Math.abs(p-.38)/.06)*.7;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
    tzTitle('É ELA!',360,seg(p,.4,.55),140,'#ffd23f');tzKicker('A VIZINHA DA MANGA AMARELA',520,seg(p,.6,.75),'#16161c');break}
  case 7:{fRect(0,0,W,H,'#f2c230');tzRays(540,900,t,'rgba(255,255,255,1)',.1);const k=easeBack(seg(u,0,.35));
    e5Julia(540,lerp(2300,2050,k),2.3,{t,expr:'rindo',armR:[128,42+Math.sin(t*10)*14,'open']});
    e5Tag(540,560,seg(u,.35,.6),'24 ANOS','JÚLIA','#fff');tzKicker('A VIZINHA DA 303',330,seg(u,.1,.35),'#6a3fb5');break}
  case 8:{e5DoorFront(t,{open:1,inside:()=>e5Julia(540,1610,1.12,{t,expr:'rindo',armR:[80,-5,'point']})});
    e5GuitarBack(250,1900,1.15,t,null);matheusView(250,1900,1.15,'side',{t,expr:'envergonhado'});
    for(let j=0;j<5;j++){const q=(t*.7+j/5)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*seg(u,.2,.5);txtC('HA',700+q*240,760+j*70-q*60,`900 ${50+q*30}px Oswald`,'#6a3fb5');ctx.restore()}
    tzTitle('CAIU NA RISADA 😂',400,seg(u,.3,.55),90,'#16161c');break}
  case 9:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);e5Julia(700,2000,1.9,{t,expr:'feliz',blink:bl(2),talk:1,armR:[70,10,'open']});
    e1Bubble(420,600,1.5,['Eu ouvi pela parede!','Entra, eu te ensino!'],0,seg(u,.05,.35));break}
  case 10:{e5Room(t,{});const q=seg(p,0,.7);if(q<1)walkR(lerp(-100,420,eIO(q)),1700,1.2,q,'surpreso');else{e5GuitarBack(420,1700,1.2,t,null);matheusView(420,1700,1.2,'side',{t,expr:'feliz'})}
    for(let j=0;j<4;j++){const qq=(t*.4+j/4)%1;ctx.save();ctx.globalAlpha=Math.sin(qq*Math.PI)*.8;txtC(j%2?'♪':'♫',300+j*150,1000-qq*200,'900 70px Inter','#6a3fb5');ctx.restore()}
    tzKicker('A CASA DA 303',330,seg(u,.05,.3),'#6a3fb5');tzTitle('TUDO É MÚSICA 🎹',800,seg(u,.4,.65),90,'#e0463d');break}
  case 11:{const z=lerp(1,2.3,eIO(seg(p,0,.6)));ctx.translate(960,1000);ctx.scale(z,z);ctx.translate(-960,-1000);e5Room(t,{});ctx.setTransform(1,0,0,1,0,0);
    if(p>.6){fRect(0,0,W,H,`rgba(233,216,240,${(seg(p,.6,.75)).toFixed(2)})`);const k=easeBack(seg(p,.6,.85));ctx.save();ctx.translate(540,1350);ctx.scale(k*1.6,k*1.6);e5Jar(0,0,1,t);ctx.restore();tzTitle('PALHETAS!',420,seg(p,.7,.85),130,'#e0463d')}
    break}
  case 12:{e5Give(t,lerp(0,1.5,seg(p,.05,.8)));if(p>.55){glow(470,1040,200,'rgba(255,220,80,A)',.5*seg(p,.55,.7))}tzTitle('⭐ PRA VOCÊ',400,seg(p,.4,.6),110,'#6a3fb5');break}
  case 13:{fRect(0,0,540,H,'#3b4048');fRect(540,0,540,H,'#e9d8f0');fRect(530,0,20,H,'#16161c');
    ctx.save();ctx.translate(270,1150);fCirc(0,0,170,'#5a6068');fRect(-130,-20,260,180,'#7d848f',24);e3Pick(0,-30,1,.4);ctx.strokeStyle='#e0463d';ctx.lineWidth=16;ctx.beginPath();ctx.moveTo(-150,-160);ctx.lineTo(150,140);ctx.moveTo(150,-160);ctx.lineTo(-150,140);ctx.stroke();ctx.restore();
    txtC('NO LIXO (EP. 4)',270,1420,'900 38px Inter','#fff');
    {const k=easeBack(seg(u,.4,.8));ctx.save();ctx.translate(810,1150);ctx.scale(k,k);glow(0,0,260,'rgba(255,220,80,A)',.5);e3Pick(0,0,1.8,Math.sin(t*2)*.15);ctx.restore();txtC('NOVA!',810,1420,'900 50px Inter','#2bb673')}
    tzKicker('POR CAUSA DE VOCÊS',330,seg(u,.05,.3),'#e0463d');tzTitle('GANHOU OUTRA!',470,seg(p,.6,.75),100,'#ffd23f');break}
  case 14:{e5Room(t,{noJar:0});e4Play(380,1720,1.2,{t,expr:'pensativo',blink:bl(3),strum:0});e5Julia(820,1720,1.1,{t,expr:'feliz',blink:bl(5),armL:[80,-5,'point']});
    const NT=['RÉ','FÁ','LÁ'];for(let j=0;j<3;j++){const k=easeBack(seg(p,.12+j*.27,.3+j*.27));if(k>0){ctx.save();ctx.translate(250+j*290,620);ctx.scale(k,k);fCirc(0,0,105,['#e0463d','#2f6fd6','#2bb673'][j]);txtC(NT[j],0,6,'900 76px Oswald','#fff');ctx.restore()}}
    tzKicker('A AULA',330,seg(u,.05,.3),'#6a3fb5');break}
  case 15:{e5Room(t,{});const h1=seg(p,.15,.4),h2=seg(p,.55,.8);const err=(h1>0&&h1<1)||(h2>0&&h2<1);
    e4Play(380,1720,1.2,{t,expr:err?'assustado':'envergonhado',blink:0,strum:err?1:0,vib:err?1:0});e5Julia(820,1720,1.1,{t,expr:'rindo'});
    for(const [h,x] of [[h1,320],[h2,700]])if(h>0){ctx.save();ctx.globalAlpha=h<1?1:.5;ctx.translate(x,700);ctx.rotate(Math.sin(t*40)*.05);txtC('✗',0,0,'900 170px Inter','#e0463d');ctx.restore()}
    tzTitle('BLÉÉÉNG!',450,seg(p,.15,.3),110,'#e0463d');break}
  case 16:{e5Room(t,{});e4Play(380,1720,1.2,{t,expr:'rindo',blink:0,strum:1});e5Julia(820,1720,1.1,{t,expr:'rindo',armL:[150,20,'fist'],armR:[150,20,'fist']});
    if(p>.45){glow(540,1100,700,'rgba(255,220,120,A)',.3);tzConfetti(u-D*.45,9,70);tzTitle('CERTINHO! ✔',420,seg(p,.45,.6),120,'#2bb673');
      for(let j=0;j<5;j++){const q=(t*.6+j/5)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC('♪',300+j*120,1000-q*240,'900 80px Inter','#6a3fb5');ctx.restore()}}
    else tzKicker('QUARTA TENTATIVA...',330,seg(u,.05,.3),'#6a3fb5');break}
  case 17:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);e4Play(540,2050,2.1,{t,expr:'desconfiado',blink:bl(2),strum:1});
    tzTitle('E VOCÊ?',380,seg(u,.05,.3),150,'#fff');tzKicker('JÁ TENTOU TOCAR ALGUMA COISA?',560,seg(u,.35,.6),'#16161c');break}
  case 18:{e5Room(t,{});e4Play(330,1720,1.2,{t,expr:'desconfiado',blink:bl(3)});e5Julia(800,1720,1.1,{t,expr:p>.5?'surpreso':'feliz',blink:bl(6)});
    e1Bubble(420,600,1.5,['Como você sabe','a MINHA música?'],0,seg(u,.05,.35));break}
  case 19:{e5Room(t,{noPaper:p>.65});const q=seg(p,0,.6);const jx=lerp(500,760,eIO(q));
    if(q<1)e3Julia(jx,1720,1.1,{t,walk:t*6,stride:.8});else e3Julia(760,1720,1.1,{t});
    e4Play(240,1720,1.1,{t,expr:'pensativo',blink:bl(4)});
    if(p>.6){const k=easeBack(seg(p,.6,.85));ctx.save();ctx.translate(760,980);ctx.rotate(-.1);ctx.scale(k,k);fRect(-90,-60,180,120,'#fbf6e6',6);ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-90,0);ctx.lineTo(90,0);ctx.stroke();ctx.restore()}
    tzKicker('UM PAPEL DOBRADO',330,seg(p,.6,.8),'#6b4a2e');break}
  case 20:{fRect(0,0,W,H,'#2e2440');glow(540,1000,620,'rgba(255,220,150,A)',.25);const k=easeBack(seg(u,0,.4));e5Score(540,1050,1.05*k,seg(p,.2,.95),t,{});
    tzTitle('A MELODIA DELE!',300,seg(p,.5,.65),96,'#ffd23f');break}
  case 21:{fRect(0,0,W,H,'#e9d8f0');e5Julia(760,2000,1.7,{t,expr:'desconfiado',blink:bl(3),talk:1});
    {ctx.save();ctx.translate(250,1150);ctx.scale(.42,.42);fRect(-280,-560,560,1120,'#7a5a3a');fRect(-260,-540,520,1080,'#8a6a48');txtC('303',0,-430,'900 70px Inter','#f2c230');
      const q=easeOut(seg(p,.25,.7));ctx.translate(0,lerp(560,620,q));ctx.transform(1,0,-.3,.35,0,0);fRect(-160,-110,320,220,'#fbf6e6',6);ctx.restore()}
    e1Bubble(540,560,1.5,['Alguém deixou isso','na minha porta...'],0,seg(u,.05,.35));tzKicker('SEMANA PASSADA',800,seg(p,.6,.75),'#e0463d');break}
  case 22:{fRect(0,0,W,H,'#bfe3ff');const z=lerp(1,1.25,eIO(p));ctx.translate(540,1900);ctx.scale(z,z);ctx.translate(-540,-1900);
    matheus5(540,2400,2.4,{t,expr:p>.35?'assustado':'pensativo',blink:0});ctx.setTransform(1,0,0,1,0,0);
    if(p>.35){fRect(0,0,W,H,`rgba(120,180,255,${(.25*seg(p,.35,.5)).toFixed(2)})`);for(let j=0;j<8;j++){const r=rng(j+40);ctx.save();ctx.globalAlpha=.8*seg(p,.35,.6);txtC('❄',r()*W,300+r()*1200,'900 60px Inter','#fff');ctx.restore()}
      tzTitle('ELE GELA 🥶',430,seg(p,.35,.5),110,'#1f4fa8')}
    else tzKicker('A LETRA...',330,seg(u,.05,.3),'#1f4fa8');break}
  case 23:{fRect(0,0,W,H,'#2e2440');
    {const k=easeBack(seg(u,0,.3));ctx.save();ctx.translate(290,1000);ctx.scale(k,k);fRect(-230,-300,460,600,'#fff',14);fRect(-230,-300,460,70,'#e0463d',14);txtC('ETIQUETA',0,-264,'900 34px Inter','#fff');
      ctx.font='800 28px Inter';ctx.fillStyle='#555';ctx.textAlign='left';ctx.fillText('AP',-190,-90);ctx.textAlign='center';ctx.strokeStyle='#1f2f6b';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-140,-100);ctx.lineTo(-60,-96);ctx.stroke();
      e5Tremble('303',20,40,130,t,'#1f2f6b');ctx.restore()}
    {const k=easeBack(seg(u,.25,.55));ctx.save();ctx.translate(790,1000);ctx.scale(k,k);fRect(-230,-300,460,600,'#fbf6e6',14);fRect(-230,-300,460,70,'#6a3fb5',14);txtC('PARTITURA',0,-264,'900 34px Inter','#fff');
      e5Tremble('A nossa',0,-40,92,t,'#1f2f6b');e5Tremble('música',0,70,92,t,'#1f2f6b');ctx.restore()}
    {const k=easeBack(seg(p,.45,.6));if(k>0){ctx.save();ctx.translate(540,1000);ctx.scale(k,k);fCirc(0,0,70,'#ffd23f');txtC('=',0,6,'900 100px Inter','#16161c');ctx.restore()}}
    tzTitle('A MESMA LETRA!',400,seg(p,.5,.65),110,'#ffd23f');tzKicker('TREMIDA',1400,seg(p,.65,.8),'#7fd3ff');break}
  case 24:{fRect(0,0,W,H,'#0f1230');tzStars(t,13,60);glow(540,1000,600,'rgba(120,140,255,A)',.25);
    ctx.fillStyle='#000';ctx.beginPath();ctx.arc(540,820,140,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(540,1320,240,360,0,Math.PI,0);ctx.fill();fRect(300,1320,480,300,'#000');txtC('?',540,840,'900 160px Oswald','#ffd23f');
    {const q=(t*.25)%1;e5Score(220,700+Math.sin(t)*20,.3,1,t,{rot:-.2});ctx.save();ctx.translate(860,720+Math.cos(t)*20);ctx.rotate(.15);fRect(-110,-80,220,160,'#fff',10);fRect(-110,-80,220,34,'#e0463d',10);e5Tremble('303',0,40,70,t);ctx.restore()}
    tzTitle('QUEM SABIA?',420,seg(u,.1,.35),110,'#fff');tzKicker('SÓ ELE CONHECIA ESSA MÚSICA',1420,seg(p,.4,.6),'#ff7a33');break}
  case 25: case 26:{const two=oi===26;e5DoorFront(t,{open:1,inside:()=>e5Julia(540,1610,1.12,Object.assign({t,expr:two?'rindo':'feliz',blink:bl(4)},two?{armR:[128,42+Math.sin(t*10)*14,'open']}:{}))});
    e5GuitarBack(230,1900,1.15,t,null);matheusView(230,1900,1.15,'side',{t,expr:two?'surpreso':'feliz'});
    if(!two){e1Bubble(640,600,1.5,['Vamos montar','uma BANDA?'],0,seg(u,.2,.5));tzKicker('NA SAÍDA...',330,seg(u,.05,.3),'#6b4a2e')}
    else{e1Bubble(640,600,1.5,['Primeiro ensaio','AMANHÃ!'],0,seg(u,.05,.3));tzTitle('UMA BANDA?!',1420,seg(u,.3,.5),110,'#ffd23f')}
    break}
  case 27:{const q=seg(p,0,.65),cx=lerp(1900,1240,eIO(q));e3HallSide(cx,{});const catX=540+(1100-cx)-250;
    e1Cat(catX,1590,1.35,1,{t});if(p>.6){const k=easeBack(seg(p,.6,.75));ctx.save();ctx.translate(catX+60,1290);ctx.scale(k,k);fCirc(0,0,60,'#fff');txtC('?',0,10,'900 70px Inter','#16161c');ctx.restore()}
    ctx.save();ctx.translate(540,0);ctx.scale(-1,1);ctx.translate(-540,0);
    if(q<1)walkR(540,1600,1.15,q,'rindo');else{e5GuitarBack(540,1600,1.15,t,null);matheusView(540,1600,1.15,'side',{t,expr:'rindo'})}ctx.restore();
    tzKicker('VOLTA SORRINDO',330,seg(u,.05,.3),'#2bb673');tzTitle('O GATO ESTRANHA 🐱',460,seg(p,.6,.75),84,'#16161c');break}
  case 28:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 29:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},R1)],{typing:u<.15}));tzKicker('PROIBIU A BANDA',220,seg(p,.6,.75),'#e0463d');break}
  case 30:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R1),Object.assign({k:seg(u,.05,.2),type:seg(u,.05,D*.75)},ME5)],{kb:u<D*.75}));break}
  case 31:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R1),Object.assign({k:1},ME5),Object.assign({k:seg(u,.1,.4)},R2)]));tzKicker('EM BRIGA?!',220,seg(p,.55,.7),'#5a6178');break}
  case 32:{sala(0);const J=D*.3;e4Play(540,1560,1.3,{t,expr:u>J?'assustado':'pensativo',blink:u>J?0:bl(2)});e1TableFront(t,{phone:1,cup:1,lit:u>J-.2,buzz:u>J-.2});e2Dark(.5);
    if(u>J-.2)glow(530,1460,420,'rgba(255,80,110,A)',.45+.15*Math.sin(t*20));if(u>J)tzTitle('00:01',360,seg(u,J,J+.25),130,'#ff4d6d');break}
  case 33:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R2),Object.assign({k:seg(u,.1,.4)},G5)]),{glitch:1,red:1});tzKicker('QUE MELHOR PARTE?!',220,seg(p,.55,.7),'#e0463d');break}
  case 34:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);
    e4Play(540,1700,1.2,{t,expr:'pensativo',look:Math.sin(u*3)>0?-1:1,blink:bl(6)});
    e1Bubble(290,460,1.4,['PARA'],0,seg(u,.05,.3),'23:59');e1Bubble(790,460,1.4,['CONTINUA'],1,seg(u,.3,.55),'00:01');tzTitle('QUEM TÁ CERTO?',720,seg(p,.5,.7),100,'#ffd23f');break}
  case 35: case 36: case 37: case 38:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['DIZER NÃO pra banda','(obedecer 23:59)'],CB=['IR NO 1º ENSAIO','com a Júlia'];
    if(oi===35){e4Play(320,1640,.95,{t,expr:'desconfiado',blink:bl(7)});e5Julia(780,1640,.95,{t,expr:'feliz',blink:bl(3)});tzTitle('E AGORA?',420,seg(u,.05,.3),120,'#ffd23f');tzKicker('VOCÊ DECIDE',560,seg(u,.3,.55),'#ff7a33')}
    else if(oi<38){e1Choice(oi===36?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===37?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      e4Play(540,1560,.75,{expr:'desconfiado',t,look:oi===36?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,.9,'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      ctx.fillStyle=`rgba(8,10,25,${(ec*.92).toFixed(2)})`;ctx.fillRect(0,0,W,H);
      if(ec>0){e5Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('A BANDA',420,ec,110,'#fff');tzTitle('VAI EXISTIR?',540,ec,110,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 6',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
