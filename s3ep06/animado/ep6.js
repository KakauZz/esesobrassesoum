// ===== S3 EP6 — "O primeiro ensaio" — cenas =====
const R6a={l:['Você foi no ensaio.','Tudo bem.']},R6b={l:['Mas não sobe','naquele palco.','Foi lá que tudo','deu errado.']},ME6={l:['O que aconteceu lá?'],me:1},
  G6={l:['Ele tem medo do palco.','Eu tenho saudade dele.'],red:1,time:'00:01'};
const h6=s=>'DIA 6 · '+s;
const HUD6=['','',h6('19:00'),h6('19:00'),h6('19:01'),h6('19:01'),h6('19:02'),h6('19:02'),h6('19:03'),h6('19:05'),h6('19:05'),h6('19:06'),h6('19:06'),h6('19:07'),
  h6('19:20'),h6('19:21'),h6('19:23'),'',h6('20:40'),'',h6('20:45'),h6('20:45'),h6('20:45'),h6('20:46'),'',h6('21:10'),
  h6('23:59'),h6('23:59'),h6('23:59'),h6('23:59'),h6('23:59'),'DIA 7 · 00:01','DIA 7 · 00:01','DIA 7 · 00:02','','','',''];
const POSTER_X=700;const KTOP=1720-330*1.1;
function e6Hall(cx,t,o){e3HallSide(cx,o);const x=540-cx+POSTER_X;if(x>-250&&x<1330)e6Poster(x,930,1,t)}
function e6Open(t,u,D){const M=D*.5;
  ctx.save();const imp=u>M?Math.max(0,1-(u-M)*4):0;ctx.translate(Math.sin(t*90)*imp*22,0);
  if(u<M){const z=lerp(1.25,1.05,easeOut(seg(u,0,M)));ctx.translate(540,1300);ctx.scale(z,z);ctx.translate(-540,-1300);
    e5Room(t,{noKeys:1});e6JuliaKeys(330,1720,1.1,t,{play:1,j:{expr:'feliz'}});e4Play(800,1720,1.2,{t,expr:'feliz',strum:1});
    for(let j=0;j<5;j++){const q=(t*.6+j/5)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',300+j*120,1000-q*240,'900 80px Inter','#6a3fb5');ctx.restore()}}
  else{fRect(0,0,W,H,'#2e2440');glow(540,1000,620,'rgba(255,220,150,A)',.3);const f=seg(u,M,M+.35);
    if(f<1)e6Flip(540,1050,1.0,f,t);else e6ScoreBack(540,1050,1.0,seg(u,M+.35,D-.2),t,{})}
  ctx.restore();
  tzKicker('IMAGINE...',300,seg(u,.05,.35),'#e0463d');
  if(u<M)tzTitle('O 1º ENSAIO 🎸',430,seg(u,.25,.5),100,'#fff');
  else{tzTitle('QUEM ESCREVEU',300,seg(u,M+.1,M+.3),92,'#fff');tzTitle('ISSO? 😳',410,seg(u,M+.2,M+.4),110,'#ffd23f')}
  const fl=Math.max(0,1-Math.abs(u-M)/.07)*.85;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}
  if(u>M&&u<M+.25)e1Glitch(5,Math.floor(t*30))}
function EP6(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD6[oi];
  const bl=(sd)=>tzBlink(t,sd);const sala=(day)=>{e1Apto(t,{noSofa:1,noTV:1,day});e1SofaF(250,830,1500,1.3,day)};
  const walkR=(x,chao,s,q,expr)=>{const sd=Math.max(.15,Math.sin(Math.PI*clamp(q*1.05)));const wk=q<1?t*6.5:null;e5GuitarBack(x,chao,s,t,wk);matheusView(x,chao,s,'side',{t,walk:wk,stride:q<1?sd:0,expr})};
  const standR=(x,chao,s,expr)=>{e5GuitarBack(x,chao,s,t,null);matheusView(x,chao,s,'side',{t,expr})};
  const notes=(n,x0,dx,y0,k,col,sp)=>{for(let j=0;j<n;j++){const q=(t*(sp||.6)+j/n)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*k;txtC(j%2?'♪':'♫',x0+j*dx,y0-q*240,'900 80px Inter',col||'#6a3fb5');ctx.restore()}};
  ctx.save();
  switch(oi){
  case 0:{e6Open(t,u,D);break}
  case 1:{e6Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{const q=seg(p,0,1),cx=lerp(-150,420,eIO(q));e6Hall(cx,t,{});walkR(540,1600,1.15,q<.97?.5:1,'feliz');
    tzKicker('TERÇA · 19H',330,seg(u,.05,.3),'#ff7a33');tzTitle('VIOLÃO NAS COSTAS 🎸',460,seg(u,.5,.75),80,'#fff');break}
  case 3:{const q=seg(p,0,.4),cx=lerp(420,500,eIO(q));e6Hall(cx,t,{});
    if(q<1)walkR(540,1600,1.15,q,'pensativo');else standR(540,1600,1.15,'surpreso');
    {const k=seg(p,.4,.65);if(k>0){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(540-cx+POSTER_X,930,200,250,0,0,7*k);ctx.stroke()}}
    tzKicker('UM CARTAZ NOVO',330,seg(p,.35,.55),'#6a3fb5');break}
  case 4:{fRect(0,0,W,H,'#d9c9a0');const z=lerp(2.2,2.5,p);ctx.save();ctx.translate(540,1000);ctx.scale(z,z);e6Poster(0,0,1,t);ctx.restore();
    {const k=seg(p,.55,.75);if(k>0){const pul=1+.05*Math.sin(t*10);ctx.save();ctx.translate(540,1000+93*z);ctx.scale(pul,pul);ctx.strokeStyle='#ffd23f';ctx.lineWidth=12;rr(-150*z/1.0*.95,-46*z,300*z*.95,92*z,20);ctx.globalAlpha=k;ctx.stroke();ctx.restore()}}
    break}
  case 5:{const q=seg(p,0,.92),cx=lerp(500,1840,eIO(q));e6Hall(cx,t,{glow303:.25+.15*Math.sin(t*5)});
    if(q<1)walkR(540,1600,1.15,q,'feliz');else standR(540,1600,1.15,'feliz');
    tzKicker('NEM LIGA...',330,seg(u,.05,.3),'#2bb673');tzTitle('RUMO À 303 🎸',460,seg(p,.4,.6),90,'#fff');break}
  case 6:{e6Hall(1840,t,{glow303:.3});standR(540,1600,1.15,'pensativo');
    const q=seg(p,.1,.85);const cxw=lerp(-160,250,easeOut(q));e6Cat(cxw,1600,1.25,1,{t,walk:q<1?t*9:null});
    tzKicker('MAS ALGUÉM VEIO ATRÁS...',330,seg(u,.05,.3),'#e0463d');
    if(p>.7)tzTitle('👀',470,seg(p,.7,.85),120,'#fff');break}
  case 7:{e5Room(t,{});standR(800,1720,1.2,'surpreso');ctx.save();ctx.translate(800,0);ctx.restore();
    const q=seg(p,0,.6);const x=lerp(-150,480,easeOut(q));e6Cat(x,1610,1.4,1,{t,walk:q<1?t*9:null});
    if(p>.6){const k=easeBack(seg(p,.6,.75));ctx.save();ctx.translate(x+150,1330);ctx.scale(k,k);fCirc(0,0,56,'#fff');txtC('😎',0,8,'900 60px Inter','#16161c');ctx.restore()}
    tzTitle('O GATO! 🐱',420,seg(u,.05,.3),120,'#e0463d');tzKicker('TODO FOLGADO',560,seg(p,.5,.7),'#6a3fb5');break}
  case 8:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);e5Julia(700,2000,1.9,{t,expr:'rindo',blink:bl(2),talk:1,armR:[70,10,'open']});
    e6Cat(170,1900,1.6,1,{t});e1Bubble(420,600,1.5,['Pronto! A banda','já tem PLATEIA!'],0,seg(u,.05,.35));break}
  case 9:{e5Room(t,{noKeys:1});e6JuliaKeys(330,1720,1.1,t,{j:{expr:'feliz',blink:bl(3)}});e4Play(800,1720,1.2,{t,expr:'pensativo',blink:bl(5)});e6Cat(565,1590,.8,-1,{t});
    for(let j=0;j<3;j++){const k=easeBack(seg(p,.35+j*.18,.5+j*.18));if(k>0){ctx.save();ctx.translate(290+j*250,560);ctx.scale(k,k);fCirc(0,0,95,['#e0463d','#2f6fd6','#2bb673'][j]);txtC(String(j+1),0,8,'900 100px Oswald','#fff');ctx.restore()}}
    tzKicker('TECLADO + VIOLÃO',330,seg(u,.05,.3),'#6a3fb5');break}
  case 10:{const sh=Math.sin(t*40)*6;ctx.translate(sh,0);e5Room(t,{noKeys:1});e6JuliaKeys(330,1720,1.1,t,{play:1,press:[(Math.floor(t*7)%14),(Math.floor(t*5+4)%14)],j:{expr:'assustado'}});
    e4Play(800,1720,1.2,{t,expr:'assustado',strum:1,vib:1,blink:0});e6Cat(565,1590,.8,-1,{t});
    for(let j=0;j<7;j++){const r=rng(j*7+1);const q=(t*(.5+r()*.6)+r())%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);ctx.translate(150+r()*780,1100-q*500);ctx.rotate(Math.sin(t*6+j)*.8);txtC(j%2?'♪':'♫',0,0,'900 80px Inter',j%3?'#e0463d':'#16161c');ctx.restore()}
    tzTitle('TUDO ERRADO! 😵',420,seg(u,.15,.4),104,'#e0463d');tzKicker('CADA UM NUM RITMO',560,seg(u,.45,.7),'#16161c');break}
  case 11:{e5Room(t,{noKeys:1});const q=seg(p,.15,.7);e6JuliaKeys(330,1720,1.1,t,{j:{expr:q>0?'surpreso':'envergonhado'}});e4Play(800,1720,1.2,{t,expr:q>0?'surpreso':'envergonhado'});
    const x=lerp(600,440,q),y=lerp(1590,KTOP,q)-Math.sin(Math.PI*q)*160;e6Cat(x,y,.8,-1,{t,leap:q>0&&q<1?1:0});
    tzTitle('O GATO PULA! 🐱',430,seg(p,.2,.45),100,'#e0463d');break}
  case 12:{e5Room(t,{noKeys:1});const cxp=lerp(250,430,seg(p,0,1));const key=Math.round((cxp-330)/(29*1.012)+198/29);
    e6JuliaKeys(330,1720,1.1,t,{noHands:1,press:[key,key+3],j:{expr:'rindo',armL:[150,20,'fist'],armR:[150,20,'fist']}});e6Tears(330,1720,1.1,t);
    e4Play(800,1720,1.2,{t,expr:'rindo'});e6Cat(cxp,KTOP+8,.8,1,{t,walk:t*7});
    const W3=['PLIM!','PLOM!','PLÉM!'];for(let j=0;j<3;j++){const k=easeBack(seg(p,.1+j*.17,.25+j*.17));if(k>0){ctx.save();ctx.translate(230+j*300,620+(j%2)*90);ctx.rotate((j-1)*.12);ctx.scale(k,k);txtC(W3[j],0,0,'900 110px Oswald',['#e0463d','#2f6fd6','#2bb673'][j]);ctx.restore()}}
    tzKicker('ELA CHORA DE RIR 😂',330,seg(p,.6,.8),'#6a3fb5');break}
  case 13:{fRect(0,0,W,H,'#ffb27a');tzRays(540,1100,t,'rgba(255,255,255,1)',.07);const ok=p>.45;const z=lerp(1,1.1,eIO(p));ctx.translate(540,1900);ctx.scale(z,z);ctx.translate(-540,-1900);
    matheus5(540,2400,2.4,{t,expr:ok?'rindo':'envergonhado',blink:bl(3)});ctx.setTransform(1,0,0,1,0,0);
    if(!ok){ctx.save();ctx.globalAlpha=.55*(1-seg(p,.3,.45));for(const sd of[-1,1]){ctx.fillStyle='#ff4d6d';ctx.beginPath();ctx.ellipse(540+sd*150,1180,60,30,0,0,7);ctx.fill()}ctx.restore();tzKicker('A VERGONHA DELE...',330,seg(u,.05,.3),'#e0463d')}
    else tzTitle('...PASSOU 😄',400,seg(p,.45,.6),120,'#fff');break}
  case 14:{e5Room(t,{noKeys:1});e6JuliaKeys(330,1720,1.1,t,{score:1,j:{expr:'feliz',blink:bl(4)}});e4Play(800,1720,1.2,{t,expr:'pensativo',blink:bl(2)});e6Cat(565,1590,.8,-1,{t});
    {const k=seg(p,.2,.45);if(k>0){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(391,KTOP-61,105,80,0,0,7*k);ctx.stroke()}}
    tzKicker('DE NOVO...',330,seg(u,.05,.3),'#6a3fb5');tzTitle('A MÚSICA DELE 🎼',460,seg(p,.4,.6),90,'#fff');break}
  case 15:{e5Room(t,{noKeys:1});const go=p>.25;glow(560,1200,700,'rgba(255,220,120,A)',.3*seg(p,.25,.6));
    e6JuliaKeys(330,1720,1.1,t,{play:go?1:0,score:1,press:go?[(Math.floor(t*4)%7)+3]:[],j:{expr:go?'feliz':'pensativo'}});e4Play(800,1720,1.2,{t,expr:go?'feliz':'pensativo',strum:go?1:0});e6Cat(565,1590,.8,-1,{t});
    if(go){for(let j=0;j<8;j++){const q=((t*.35)+j/8)%1;const x=lerp(380,780,q),y=900-Math.sin(q*Math.PI)*260;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*seg(p,.25,.45);txtC(j%2?'♪':'♫',x,y,'900 76px Inter','#6a3fb5');ctx.restore()}}
    if(p>.5)tzTitle('ENCAIXOU! ✔',420,seg(p,.5,.65),120,'#2bb673');else tzKicker('E DESSA VEZ...',330,seg(u,.05,.3),'#6a3fb5');break}
  case 16:{fRect(0,0,W,H,'#2e2440');glow(540,1150,800,'rgba(255,200,120,A)',.35);tzStars(t,21,30);
    e4Play(330,2000,1.45,{t,expr:'feliz',strum:1,blink:bl(3)});e6JuliaKeys(790,2000,1.45,t,{play:1,press:[(Math.floor(t*4)%7)+3],j:{expr:'feliz',blink:bl(6)}});notes(6,250,120,1050,1,'#ffd23f',.5);
    tzTitle('PELA 1ª VEZ,',330,seg(u,.1,.35),96,'#fff');tzTitle('JUNTOS 🎶',440,seg(u,.3,.55),110,'#ffd23f');break}
  case 17:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);e4Play(540,2050,2.1,{t,expr:'desconfiado',blink:bl(2),strum:1});
    tzTitle('E VOCÊ?',380,seg(u,.05,.3),150,'#fff');tzKicker('JÁ FEZ ALGO QUE DAVA MEDO?',560,seg(u,.35,.6),'#16161c');break}
  case 18:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.06);e5Julia(700,2000,1.9,{t,expr:'pensativo',blink:bl(2),talk:1,armR:[24,-145,'fist']});
    e1Bubble(420,600,1.5,['Falta um NOME','pra banda!'],0,seg(u,.05,.35));break}
  case 19:{fRect(0,0,W,H,'#6a3fb5');tzRays(540,1000,t,'rgba(255,255,255,1)',.07);
    {const k=easeBack(seg(u,0,.35));ctx.save();ctx.translate(540,1020);ctx.scale(k,k);ctx.rotate(-.03);fRect(-400,-260,800,520,'#fff7df',16);fRect(-400,-260,800,110,'#16161c',16);
      txtC('BANDA',0,-200,'900 70px Oswald','#ffd23f');fRect(-300,40,600,8,'#16161c',4);if(Math.floor(t*2.5)%2)fRect(-290,-70,8,100,'#e0463d');
      txtC('?',0,10,'900 120px Oswald','rgba(0,0,0,.12)');e4Guitar(-250,170,.22,.6);e6Cat(260,230,.55,-1,{t});ctx.restore()}
    for(let j=0;j<4;j++){const k=easeBack(seg(p,.35+j*.12,.5+j*.12));if(k>0){ctx.save();ctx.translate(170+j*250,1500+(j%2)*60);ctx.scale(k,k);fRect(-90,-50,180,100,'#fff',30);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-40,46);ctx.lineTo(-60,80);ctx.lineTo(-10,46);ctx.fill();txtC('💬',0,6,'900 50px Inter','#16161c');ctx.restore()}}
    tzTitle('QUAL NOME? 🤔',380,seg(u,.05,.3),110,'#fff');tzKicker('COMENTA AÍ 👇',1340,seg(p,.3,.5),'#ff7a33');break}
  case 20:{e5Room(t,{noKeys:1});fRect(0,0,W,H,'rgba(20,10,40,.55)');const f=seg(p,.15,.6);const c=Math.abs(Math.cos(Math.PI*f));
    const s=.5,z=lerp(1,1.12,eIO(p));ctx.translate(540,1100);ctx.scale(z,z);ctx.translate(-540,-1100);e5Julia(540,1640,1.5,{t,expr:p>.7?'surpreso':'feliz',blink:bl(3),armL:[60,-100,'open'],armR:[60,-100,'open']});e6Flip(540,1180,s,f,t);{const hw=340*s*Math.max(.05,Math.abs(Math.cos(Math.PI*f)));for(const sd of[-1,1]){ctx.fillStyle='#e8b48c';ctx.strokeStyle='#c98f6a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(540+sd*hw,1300,28,38,0,0,7);ctx.fill();ctx.stroke()}}ctx.setTransform(1,0,0,1,0,0);tzKicker('PRA GUARDAR...',330,seg(u,.05,.3),'#6a3fb5');if(p>.7)tzTitle('ELA PARA.',470,seg(p,.7,.85),100,'#ffd23f');break}
  case 21:{fRect(0,0,W,H,'#2e2440');glow(540,1000,620,'rgba(255,220,150,A)',.28);e6ScoreBack(540,1050,1.0,seg(p,.1,.9),t,{});
    tzTitle('UM RECADO! 😳',300,seg(u,.05,.3),100,'#ffd23f');tzKicker('MESMA LETRA TREMIDA',1560,seg(p,.5,.7),'#7fd3ff');break}
  case 22:{fRect(0,0,W,H,'#2e2440');const z=lerp(1,1.12,eIO(p));glow(540,1000,700,'rgba(255,220,150,A)',.35);ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-540,-1050);
    e6ScoreBack(540,1050,1.0,1,t,{});ctx.setTransform(1,0,0,1,0,0);
    {const k=seg(p,.45,.7);if(k>0){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=10;ctx.beginPath();ctx.ellipse(540,1050+150*z-22,330*z,70*z,0,0,7*k);ctx.stroke()}}break}
  case 23:{fRect(0,0,540,H,'#bfe3ff');fRect(540,0,540,H,'#e9d8f0');fRect(530,0,20,H,'#16161c');
    ctx.save();ctx.beginPath();ctx.rect(0,0,530,H);ctx.clip();matheus5(270,2150,1.7,{t,expr:'assustado',blink:0});ctx.restore();
    ctx.save();ctx.beginPath();ctx.rect(550,0,530,H);ctx.clip();e5Julia(810,2150,1.7,{t,expr:'surpreso',blink:0});ctx.restore();
    {const k=easeBack(seg(u,.2,.5));ctx.save();ctx.translate(540,800);ctx.scale(k,k);fCirc(0,0,100,'#ffd23f');txtC('?!',0,10,'900 110px Oswald','#16161c');ctx.restore()}
    tzTitle('O NOME DOS DOIS!',380,seg(p,.4,.6),92,'#fff');break}
  case 24:{fRect(0,0,W,H,'#0f1230');tzStars(t,13,50);
    const card=(x,k,top,a,b,col,ic)=>{if(k<=0)return;ctx.save();ctx.translate(x,1000);ctx.scale(easeBack(k),easeBack(k));fRect(-230,-300,460,600,'#fff',20);fRect(-230,-300,460,90,col,20);txtC(top,0,-255,'900 34px Inter','#fff');ic();txtC(a,0,150,'900 52px Oswald','#16161c');txtC(b,0,215,'800 30px Inter','#666');ctx.restore()};
    card(290,seg(u,.05,.4),'PARTITURA','SEMANA','PASSADA','#6a3fb5',()=>{ctx.save();ctx.scale(.28,.28);e5Score(0,-250,1,1,t,{});ctx.restore()});
    card(790,seg(u,.35,.7),'SE CONHECERAM','ONTEM','(EP. 5)','#e0463d',()=>{ctx.save();ctx.translate(0,-30);fRect(-80,-120,160,220,'#7a5a3a');txtC('303',0,-80,'900 36px Inter','#f2c230');fCirc(50,0,10,'#d8b35a');ctx.restore()});
    {const k=easeBack(seg(p,.55,.7));if(k>0){ctx.save();ctx.translate(540,1000);ctx.scale(k,k);fCirc(0,0,64,'#ffd23f');txtC('<',0,8,'900 90px Oswald','#16161c');ctx.restore()}}
    tzTitle('ANTES DE SE',330,seg(p,.4,.6),96,'#fff');tzTitle('CONHECEREM!',440,seg(p,.5,.7),110,'#ffd23f');break}
  case 25:{e5DoorFront(t,{open:1,inside:()=>e5Julia(540,1610,1.12,{t,expr:'feliz',blink:bl(4),armR:[80,-5,'point']})});
    standR(230,1900,1.15,'surpreso');
    {const k=easeBack(seg(u,.1,.4));if(k>0){ctx.save();ctx.translate(170,560);ctx.scale(k*.6,k*.6);e6Poster(0,0,1,t);ctx.restore()}}
    e1Bubble(700,560,1.4,['Bora tocar','no SARAU?'],0,seg(u,.25,.55));tzKicker('NA SAÍDA...',330,seg(u,.05,.3),'#6b4a2e');break}
  case 26:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 27:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},R6a)],{typing:u<.15}));tzKicker('ELE SABE QUE VOCÊ FOI',220,seg(p,.55,.75),'#ff7a33');break}
  case 28:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R6a),Object.assign({k:seg(u,.1,.4)},R6b)]));tzKicker('O PALCO?!',220,seg(p,.6,.75),'#e0463d');break}
  case 29:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R6a),Object.assign({k:1},R6b),Object.assign({k:seg(u,.05,.2),type:seg(u,.05,D*.75)},ME6)],{kb:u<D*.75}));break}
  case 30:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R6a),Object.assign({k:1},R6b),Object.assign({k:1},ME6)],{typing:p<.4&&Math.floor(t*3)%2===0}));
    tzKicker('SEM RESPOSTA',220,seg(p,.4,.6),'#5a6178');if(p>.55)tzTitle('...',1460,seg(p,.55,.7),140,'#fff');break}
  case 31:{sala(0);const J=D*.3;e4Play(540,1560,1.3,{t,expr:u>J?'assustado':'pensativo',blink:u>J?0:bl(2)});e1TableFront(t,{phone:1,cup:1,lit:u>J-.2,buzz:u>J-.2});e2Dark(.5);
    if(u>J-.2)glow(530,1460,420,'rgba(255,80,110,A)',.45+.15*Math.sin(t*20));if(u>J)tzTitle('00:01',360,seg(u,J,J+.25),130,'#ff4d6d');break}
  case 32:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},ME6),Object.assign({k:seg(u,.1,.4)},G6)]),{glitch:1,red:1});tzKicker('SAUDADE?!',220,seg(p,.6,.75),'#e0463d');break}
  case 33:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);
    e4Play(540,1700,1.2,{t,expr:'pensativo',look:Math.sin(u*3)>0?-1:1,blink:bl(6)});
    e1Bubble(290,460,1.4,['MEDO'],0,seg(u,.05,.3),'23:59');e1Bubble(790,460,1.4,['SAUDADE'],1,seg(u,.35,.6),'00:01');tzTitle('MEDO × SAUDADE',740,seg(p,.55,.75),96,'#ffd23f');break}
  case 34: case 35: case 36: case 37:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['NÃO TOCAR no sarau','(obedecer 23:59)'],CB=['SUBIR NO PALCO','com a Júlia'];
    if(oi===34){e4Play(320,1640,.95,{t,expr:'desconfiado',blink:bl(7)});e5Julia(780,1640,.95,{t,expr:'feliz',blink:bl(3)});{ctx.save();ctx.translate(540,1150);ctx.scale(.55,.55);e6Poster(0,0,1,t);ctx.restore()}
      tzTitle('O SARAU É',360,seg(u,.05,.3),110,'#fff');tzTitle('AMANHÃ!',480,seg(u,.2,.45),120,'#ffd23f');tzKicker('VOCÊ DECIDE',620,seg(u,.4,.6),'#ff7a33')}
    else if(oi<37){e1Choice(oi===35?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===36?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      e4Play(540,1560,.75,{expr:'desconfiado',t,look:oi===35?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,.9,'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      if(ec>0){e6Stage(t,ec);ctx.save();ctx.globalAlpha=ec;
        for(const [x,g] of [[330,1],[750,0]]){ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,1060,90,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x,1420,150,250,0,Math.PI,0);ctx.fill();if(g){ctx.save();ctx.translate(x+40,1300);ctx.rotate(.5);e4Guitar(0,0,.3,0);ctx.restore()}}
        tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('O SARAU',420,ec,110,'#fff');tzTitle('VAI TER SHOW?',540,ec,104,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 7',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
