// ===== S3 EP4 — "O que tem na caixa?" — cenas =====
const H1b={l:['Joga essa palheta','fora. Hoje.']},
  Q1={l:['Devolve esse violão.','Amanhã cedo.']},ME4={l:['É meu! Eu juntei','dinheiro pra ele!'],me:1},Q2={l:['Eu sei. Fui eu','que comprei.']},
  G4={l:['Fui eu que mudei','o endereço.'],red:1,time:'00:01'};
const HUD4=['','','DIA 4 · 09:00','DIA 4 · 09:01','DIA 4 · 09:01','DIA 4 · 09:03','DIA 4 · 09:03','DIA 4 · 09:04','DIA 4 · 09:04','DIA 4 · 09:04','DIA 4 · 09:06','',
  'DIA 4 · 09:08','DIA 4 · 09:08','DIA 4 · 09:09','2016','2016','DIA 4 · 09:12','DIA 4 · 09:12','DIA 4 · 09:12',
  'DIA 4 · 15:00','DIA 4 · 15:00','DIA 4 · 15:01','DIA 4 · 15:01','DIA 4 · 15:02','DIA 4 · 15:05','DIA 4 · 15:20','DIA 4 · 15:22','DIA 4 · 15:22',
  'DIA 4 · 23:59','DIA 4 · 23:59','DIA 4 · 23:59','DIA 4 · 23:59','DIA 5 · 00:01','DIA 5 · 00:01','DIA 5 · 00:02','DIA 5 · 00:02','','','',''];
function e4Open(t,u,D){const M=D*.5;
  if(u<M){ctx.fillStyle='#03040a';ctx.fillRect(0,0,W,H);const slam=seg(u,.05,.3),imp=u>.3?Math.max(0,1-(u-.3)*4):0;ctx.save();ctx.translate(Math.sin(t*90)*imp*24,0);
    tzRays(540,900,t*1.4,'rgba(255,80,80,1)',.07);glow(540,900,700,'rgba(255,70,90,A)',.25+.3*imp);
    if(slam>0){const s=lerp(2.2,1.12,easeOut(slam)),y=lerp(-500,880,easeOut(slam));ctx.save();ctx.translate(540,y);ctx.rotate(lerp(-.4,-.04,easeOut(slam)));
      tzPhone(0,0,s,0,()=>e2Chat(u,[Object.assign({k:seg(u,.3,.5),time:'23:59'},H1b)]));ctx.restore()}
    ctx.restore();tzKicker('IMAGINE...',230,seg(u,.1,.4),'#e0463d');
    {const k=seg(u,M*.55,M*.95);if(k>0){ctx.save();ctx.globalAlpha=k;e3Pick(540,1480,1.4,t*3);ctx.restore();txtC('🗑️',540,1640,'900 110px Inter','#fff')}}
    const fl=Math.max(0,1-Math.abs(u-.31)/.08);if(fl>0){ctx.fillStyle=`rgba(255,255,255,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
  else{const v=u-M,hk=seg(v,.0,.3),imp=v>.3?Math.max(0,1-(v-.3)*3.5):0;ctx.save();ctx.translate(Math.sin(t*90)*imp*30,Math.cos(t*77)*imp*30);
    const z=lerp(1.25,1.05,easeOut(hk));ctx.translate(540,1400);ctx.scale(z,z);ctx.translate(-540,-1400);
    e3HallSide(1100,{});e2Box(540,1600,2.1,1);{const k=seg(v,.25,.45);if(k>0){ctx.save();ctx.translate(560,1240);ctx.rotate(-.08);ctx.scale(k,k);fRect(-90,-60,180,120,'#fbf6e6',6);e3Star(50,30,18,'#f2c230');ctx.restore()}}
    ctx.restore();
    // batidas na porta
    for(let j=0;j<3;j++){const q=seg(v,.35+j*.18,.5+j*.18);if(q>0&&q<1){ctx.save();ctx.globalAlpha=1-q;txtC('TOC',lerp(700,780,j/2),lerp(900,760,j/2)-q*40,'900 80px Oswald','#e0463d');ctx.restore()}}
    tzTitle('E ELA VOLTOU',230,seg(v,.05,.25),110,'#fff');tzTitle('PRA PORTA DELE 😳',370,seg(v,.3,.5),92,'#f2c230');
    const fl=Math.max(0,1-Math.abs(v-.3)/.07)*.8;if(fl>0){ctx.fillStyle=`rgba(255,240,180,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}if(v>.3&&v<.5)e1Glitch(5,Math.floor(t*30))}}
// sala de dia/noite reaproveitada
function e4Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#090b1c');glow(540,1000,520,'rgba(255,70,100,A)',.22+.08*Math.sin(t*3));
  ctx.fillStyle='#000';ctx.beginPath();ctx.arc(540,820,150,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(540,1340,250,380,0,Math.PI,0);ctx.fill();fRect(290,1340,500,400,'#000');
  txtC('?',540,840,'900 170px Oswald','#ff4d6d');tzPhone(820,1180,.42,.15,()=>e2Chat(9,[Object.assign({k:1},G4)]));ctx.restore()}
function EP4(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD4[oi];
  const bl=(sd)=>tzBlink(t,sd);const sala=(day)=>{e1Apto(t,{noSofa:1,noTV:1,day});e1SofaF(250,830,1500,1.3,day)};
  ctx.save();
  switch(oi){
  case 0:{e4Open(t,u,D);break}
  case 1:{e4Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{e4TrashRoom(t,{});const q=seg(p,0,.8),e=eIO(q),sd=Math.sin(Math.PI*clamp(q*1.05));
    if(q<1)matheusView(lerp(-150,700,e),1700,1.25,'side',{t,walk:t*6.5,stride:Math.max(.15,sd),expr:'pensativo'});else e1Turn(seg(p,.8,1),()=>matheusView(700,1700,1.25,'side',{t,expr:'pensativo'}),()=>matheus5(700,1700,1.25,{t,expr:'pensativo',blink:bl(3)}),700,1700);
    tzKicker('DOMINGO DE MANHÃ ☀️',300,seg(u,.1,.4),'#ff7a33');tzKicker('LIXEIRA DO PRÉDIO',400,seg(u,.6,.9),'#56625e');break}
  case 3:{const z=1+.08*p;ctx.translate(540,800);ctx.scale(z,z);ctx.translate(-540,-800);e4HandPick(t,u,0);ctx.setTransform(1,0,0,1,0,0);
    tzTitle('UM SEGUNDO...',300,seg(u,.1,.35),110,'#ffd23f');break}
  case 4:{e4HandPick(t,u,seg(u,.05,.85));if(u>.85){const q=seg(u,.85,1.1);ctx.save();ctx.globalAlpha=1-q;fCirc(540,1440,60+q*80,'rgba(255,255,255,.35)');ctx.restore()}
    tzTitle('SOLTOU.',300,seg(u,.2,.45),120,'#fff');tzKicker('PROMESSA CUMPRIDA ✔',450,seg(p,.5,.7),'#2bb673');break}
  case 5:{const cx=lerp(2650,1950,eIO(p));e3HallSide(cx,{});ctx.save();ctx.translate(540,0);ctx.scale(-1,1);ctx.translate(-540,0);
    matheusView(540,1600,1.15,'side',{t,walk:t*6.5,stride:1,expr:'feliz'});ctx.restore();
    {const k=easeBack(seg(u,.3,.6));if(k>0){ctx.save();ctx.translate(770,780);ctx.scale(k,k);fCirc(0,0,110,'#fff');fCirc(-90,120,20,'#fff');fCirc(-120,160,11,'#fff');txtC('Ufa!',0,10,'900 64px Inter','#16161c');ctx.restore()}}
    tzKicker('ALIVIADO',300,seg(u,.05,.3),'#2bb673');break}
  case 6:{const w=seg(p,0,.55),cx=lerp(1950,1300,eIO(w));e3HallSide(cx,{});const bx=540+(1100-cx);e2Box(bx,1610,1.3,0);
    ctx.save();ctx.translate(540,0);ctx.scale(-1,1);ctx.translate(-540,0);
    if(w<1)matheusView(540,1600,1.15,'side',{t,walk:t*6.5,stride:Math.max(.15,Math.sin(Math.PI*clamp(w*1.05))),expr:'feliz'});else matheusView(540,1600,1.15,'side',{t,expr:'assustado'});ctx.restore();
    if(p>.55){const k=seg(p,.55,.7);ctx.strokeStyle='#ff4d6d';ctx.lineWidth=10;ctx.beginPath();ctx.arc(bx,1520,150,0,7*k);ctx.stroke()}
    tzTitle('UMA CAIXA?!',330,seg(p,.6,.75),120,'#ffd23f');break}
  case 7:{fRect(0,0,W,H,'#1d2350');tzRays(540,1000,t,'rgba(255,200,120,1)',.07);glow(540,1000,600,'rgba(255,190,90,A)',.3);
    const k=easeBack(seg(u,.05,.4));ctx.save();ctx.translate(540,1350);ctx.scale(k,k);e2Box(0,0,3.6,1);ctx.restore();
    {const q=seg(u,.6,.9);if(q>0){ctx.save();ctx.translate(800,780);ctx.rotate(.18);ctx.globalAlpha=q;rr(-150,-60,300,120,20);ctx.strokeStyle='#e0463d';ctx.lineWidth=10;ctx.stroke();txtC('VOLTOU DA 303',0,4,'900 34px Inter','#e0463d');ctx.restore()}}
    tzTitle('A MESMA CAIXA!',330,seg(u,.1,.35),110,'#f2c230');break}
  case 8:{fRect(0,0,W,H,'#8c7553');const z=lerp(1,1.15,p);ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-1000);
    fPoly([[140,700],[940,700],[1040,1300],[40,1300]],'#d8ac70');fRect(510,700,60,600,'#e6c68f');
    const k=seg(u,.1,.5);ctx.save();ctx.translate(540,1000);ctx.rotate(-.06);ctx.scale(lerp(.3,.75,easeOut(k)),lerp(.3,.75,easeOut(k)));ctx.globalAlpha=k;e4Note(0,0,1,0,0,['',''],0);e3Star(250,158,28,'#f2c230');ctx.restore();
    ctx.setTransform(1,0,0,1,0,0);{const q=seg(u,.5,.8);if(q>0){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=10;ctx.beginPath();ctx.arc(540+250*.75*1.15,1000+158*.75*1.15,70,0,7*q);ctx.stroke()}}
    tzKicker('UM BILHETE',300,seg(u,.05,.3),'#f2c230');break}
  case 9:{fRect(0,0,W,H,'#2e2440');glow(540,950,600,'rgba(255,220,150,A)',.2);e4Note(540,950,1.3,seg(u,.1,D*.8),-.04,['Você não veio buscar.','Então eu trouxe :)'],1);break}
  case 10:{sala(1);e1TableFront(t,{cup:1});const q=seg(p,0,.45);
    matheusView(lerp(120,330,eIO(q)),1500,1.3,'side',{t,walk:q<1?t*6:null,stride:q<1?.8:0,expr:'pensativo'});
    {const dx=lerp(120,330,eIO(q));e2Box(q<1?dx+110:620,q<1?1300:1560,1.25,1)}
    const cq=seg(p,.4,.9);e1Cat(lerp(1150,800,eIO(cq)),1570,1.1,-1,{t});
    if(p>.85){const k=easeBack(seg(p,.85,.95));ctx.save();ctx.translate(880,1300);ctx.scale(k,k);fCirc(0,0,80,'#fff');txtC('📦?',0,8,'900 60px Inter','#16161c');ctx.restore()}
    tzKicker('O GATO JÁ QUER ENTRAR',330,seg(p,.45,.6),'#ff7a33');break}
  case 11:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2050,2.3,{expr:'desconfiado',t,blink:bl(2),armL:[60,10,'open'],armR:[60,10,'open']});
    e2Box(540,1880,1.6,1);tzTitle('E VOCÊ?',380,seg(u,.05,.3),150,'#fff');tzKicker('ABRIRIA ESSA CAIXA?',560,seg(u,.35,.6),'#16161c');break}
  case 12:{fRect(0,0,W,H,'#6b4a2e');const op=seg(p,.5,.9),cut=seg(p,.05,.5);
    fRect(160,560,760,760,'#c79a5e',10);glow(540,940,420*op,'rgba(255,230,150,A)',.8*op);if(op>0)fRect(200,600,680,680,`rgba(255,235,170,${(.8*op).toFixed(2)})`);
    // abas abrindo (perspectiva simples)
    const fl=1-op;fRect(160,560,380*fl+2,760,'#d8ac70');fRect(920-380*fl-2,560,380*fl+2,760,'#d8ac70');
    if(fl>.05){fRect(520,560,40,760*(1-cut),'#e6c68f');fRect(520,560+760*(1-cut),40,760*cut,'rgba(0,0,0,.0)')}
    if(cut>0&&cut<1){ctx.save();ctx.translate(540,560+760*cut);ctx.rotate(-.6);fRect(-10,-90,20,120,'#9aa1ad',4);fRect(-14,20,28,90,'#e0463d',8);ctx.restore()}
    tzKicker('CORTANDO A FITA...',300,seg(u,.05,.3),'#16161c');if(op>0)tzTitle('ABRIU!',420,seg(p,.6,.75),120,'#fff');break}
  case 13:{fRect(0,0,W,H,'#1d2350');tzRays(540,1000,t,'rgba(255,220,100,1)',.09);glow(540,1000,700,'rgba(255,210,80,A)',.35);
    const k=easeBack(seg(u,.05,.5));ctx.save();ctx.translate(540,lerp(1600,1150,k));e4Guitar(0,0,1.05*k,Math.sin(t*1.5)*.05);ctx.restore();
    tzTitle('UM VIOLÃO!',300,seg(u,.1,.35),130,'#ffd23f');if(p>.55)tzKicker('⭐ ESTRELA AMARELA',440,seg(p,.55,.7),'#1f4fa8');break}
  case 14:{fRect(0,0,W,H,'#2e2440');const z=lerp(1.15,1.3,p);ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);e4Label(540,900,1,{hiDate:seg(p,.4,.7)});ctx.setTransform(1,0,0,1,0,0);
    tzTitle('HÁ DEZ ANOS',300,seg(p,.5,.65),110,'#ffd23f');break}
  case 15:{ctx.fillStyle='#e9d6a8';ctx.fillRect(0,0,W,H);fRect(0,1500,W,H-1500,'#c8a46a');
    fRect(640,360,300,400,'#fff',6);e4Guitar(790,580,.42,0);txtC('MEU SONHO',790,730,'700 34px Caveat','#c0392b');
    matheus5(360,1600,1.0,{expr:'feliz',t,blink:bl(4),armL:[22,-128,'fist'],armR:[22,-128,'fist']});
    e4Piggy(720,1440,1.1);for(let j=0;j<4;j++){const q=(u*1.3+j*.25)%1;if(u>.3){ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);fCirc(720,lerp(1150,1330,q),26,'#f2c230');ctx.restore()}}
    ctx.fillStyle='rgba(160,110,40,.18)';ctx.fillRect(0,0,W,H);tzKicker('LEMBRANÇA · 14 ANOS',300,seg(u,.05,.3),'#8a5a32');break}
  case 16:{ctx.fillStyle='#e9d6a8';ctx.fillRect(0,0,W,H);fRect(0,1500,W,H-1500,'#c8a46a');
    const yr=Math.floor(lerp(2016,2026.99,eIO(seg(p,.1,.8))));txtC(String(yr),540,900,'900 260px Oswald',yr===2026?'#e0463d':'#8a5a32');
    for(let j=0;j<5;j++){fRect(150+j*160,1150,120,120,'#fff',10);txtC(j<4?'✗':'✓',210+j*160,1215,'900 70px Inter',j<4?'#c0392b':'#2bb673')}
    ctx.fillStyle='rgba(160,110,40,.12)';ctx.fillRect(0,0,W,H);tzTitle('NUNCA CHEGOU...',330,seg(u,.05,.3),100,'#16161c');if(p>.8)tzKicker('ATÉ HOJE',1420,seg(p,.8,.9),'#e0463d');break}
  case 17:{fRect(0,0,W,H,'#2e2440');const z=lerp(1.3,1.6,eIO(p));ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-470,-1050);e4Label(540,900,1,{});ctx.setTransform(1,0,0,1,0,0);
    tzKicker('🔍 UM DETALHE ESTRANHO',300,seg(u,.05,.3),'#ff7a33');break}
  case 18:{fRect(0,0,W,H,'#2e2440');const z=1.6;ctx.translate(540,1050);ctx.scale(z,z);ctx.translate(-470,-1050);e4Label(540,900,1,{scr:seg(p,.05,.4),hw:seg(p,.45,.85)});ctx.setTransform(1,0,0,1,0,0);
    tzTitle('302 → 303',330,seg(p,.5,.7),120,'#ffd23f');break}
  case 19:{fRect(0,0,W,H,'#2e2440');const z=lerp(1.5,1.75,eIO(p));ctx.translate(540,1350);ctx.scale(z,z);ctx.translate(-500,-1090);e4Label(540,900,1,{scr:1,hw:1,tremble:t,hiHw:seg(p,.15,.45)});ctx.setTransform(1,0,0,1,0,0);
    tzKicker('LETRA TREMIDA',300,seg(u,.05,.3),'#7fd3ff');tzTitle('QUEM?',430,seg(p,.55,.7),140,'#ff4d6d');break}
  case 20:{sala(1);e1TableFront(t,{cup:1});const tw=u>D*.4;e4Play(540,1560,1.3,{t,expr:tw?'assustado':'feliz',blink:tw?0:bl(3),strum:tw?0:1,vib:tw?Math.max(0,1-(u-D*.4)):0});
    if(tw){const q=seg(u,D*.4,D*.4+.3);ctx.save();ctx.translate(540,640);ctx.rotate(Math.sin(t*40)*.04);ctx.scale(easeBack(q),easeBack(q));txtC('BLÉÉÉNG!',0,0,'900 130px Oswald','#e0463d');ctx.restore();
      for(let j=0;j<6;j++){ctx.strokeStyle='#e0463d';ctx.lineWidth=8;ctx.beginPath();const ang=j*1.05;for(let r=0;r<5;r++){const rr_=180+r*30;ctx.lineTo(540+Math.cos(ang)*rr_+(r%2?14:-14),1180+Math.sin(ang)*rr_)}ctx.stroke()}}
    tzKicker('PRIMEIRA NOTA...',300,seg(u,.05,.3),'#2f6fd6');break}
  case 21:{sala(1);e1TableFront(t,{cup:1});e4Play(330,1560,1.3,{t,expr:'envergonhado',blink:bl(2)});const cx=lerp(620,1300,eIO(p));
    e1Cat(cx,1640,1.2,1,{t,leap:Math.sin(t*14)>0?1:0});for(let j=0;j<3;j++)fRect(cx-200-j*60,1560+j*30,90,10,'rgba(255,255,255,.8)',5);
    tzTitle('FUGIU! 🙀',330,seg(u,.05,.3),120,'#fff');break}
  case 22:{sala(1);fRect(0,0,70,1300,'#c9b98f');glow(40,900,500,'rgba(255,210,120,A)',.3);
    ctx.save();ctx.translate(540,0);ctx.scale(-1,1);ctx.translate(-540,0);matheusView(lerp(560,680,eIO(seg(p,0,.4))),1560,1.3,'side',{t,expr:'surpreso'});ctx.restore();
    for(let j=0;j<5;j++){const q=(t*.6+j/5)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*seg(u,.2,.5);txtC('HA',100+q*260,700+j*90-q*60,`900 ${50+q*30}px Oswald`,'#6a3fb5');ctx.restore()}
    tzTitle('ALGUÉM RI?!',330,seg(u,.3,.55),120,'#ffd23f');break}
  case 23:{sala(1);fRect(0,0,70,1300,'#c9b98f');glow(40,900,560,'rgba(255,220,100,A)',.45);
    e4Play(620,1560,1.3,{t,expr:'surpreso',blink:0});
    {const q=seg(u,.2,D*.8);for(let j=0;j<5;j++){const qq=clamp(q*1.6-j*.15);if(qq<=0)continue;ctx.save();ctx.globalAlpha=Math.sin(qq*Math.PI);txtC('♪',lerp(60,420,qq),800-j*40+Math.sin(qq*6)*40,'900 90px Inter','#f2c230');ctx.restore()}}
    tzKicker('AFINADA ✨',300,seg(u,.3,.6),'#f2c230');break}
  case 24: case 25:{e4Split(t);const two=oi===25;
    e4Play(260,1640,1.0,{t,expr:two?'rindo':'feliz',blink:bl(4),strum:two||Math.sin(t*2)>0?1:0});
    {ctx.save();ctx.translate(830,1640);e4Guitar(-10,-300,.3,-1.44);ctx.restore()}e3Julia(830,1640,1.0,{t,notes:1});
    for(let j=0;j<6;j++){const q=(t*.5+j/6)%1;const fromL=two?(j%2===0):(Math.sin(t*2)>0);ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);
      txtC(j%2?'♪':'♫',fromL?lerp(360,720,q):lerp(720,360,q),980-j*40+Math.sin(q*7)*50,'900 80px Inter',fromL?'#2f6fd6':'#f2c230');ctx.restore()}
    if(two){glow(540,1000,700,'rgba(255,220,120,A)',.25);tzTitle('UM DUETO!',330,seg(u,.1,.35),130,'#ffd23f');tzKicker('ATRAVÉS DA PAREDE',470,seg(u,.4,.65),'#6a3fb5')}
    else tzKicker('ELA RESPONDE',300,seg(u,.2,.5),'#f2c230');break}
  case 26:{fRect(0,0,W,H,'#f3e3c3');const pul=1+.06*Math.sin(t*12);ctx.save();ctx.translate(540,1050);ctx.scale(pul,pul);
    ctx.fillStyle='#f7c49d';ctx.beginPath();ctx.ellipse(-60,140,230,170,-.2,0,7);ctx.fill();fRect(-40,-260,110,420,'#f7c49d',50);fCirc(15,-250,60,'#ff6b6b');ctx.restore();
    for(let j=0;j<6;j++){const ang=j*1.05+t;ctx.strokeStyle='#e0463d';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(555+Math.cos(ang)*110,800+Math.sin(ang)*110);ctx.lineTo(555+Math.cos(ang)*170,800+Math.sin(ang)*170);ctx.stroke()}
    {const k=easeBack(seg(u,.4,.7));if(k>0){ctx.save();ctx.translate(860,1450);ctx.scale(k,k);fCirc(0,0,140,'#3b4048');fRect(-100,-10,200,140,'#7d848f',20);e3Pick(0,-20,.8,.4);txtC('NO LIXO',0,175,'900 34px Inter','#16161c');ctx.restore()}}
    tzKicker('POR CAUSA DE VOCÊS',300,seg(u,.05,.3),'#e0463d');tzTitle('SEM PALHETA 😖',440,seg(u,.3,.55),100,'#16161c');break}
  case 27:{e4DoorIn(t,seg(p,.25,.75));ctx.save();ctx.translate(540,0);ctx.scale(-1,1);ctx.translate(-540,0);matheusView(230,1860,1.2,'side',{t,expr:p>.5?'surpreso':'pensativo'});ctx.restore();
    tzKicker('POR BAIXO DA PORTA',300,seg(u,.05,.3),'#6b4a2e');break}
  case 28:{fRect(0,0,W,H,'#2e2440');glow(540,950,600,'rgba(255,220,150,A)',.2);e4Note(540,950,1.3,seg(u,.1,D*.75),.03,['Tá sem palheta, né?','Hahaha'],1);
    {const k=easeBack(seg(u,D*.75,D*.85));if(k>0){ctx.save();ctx.translate(820,560);ctx.rotate(.2);ctx.scale(k,k);txtC('😂',0,0,'900 120px Inter','#fff');ctx.restore()}}break}
  case 29:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 30:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},Q1)],{typing:u<.15}));tzKicker('DEVOLVER?!',220,seg(p,.55,.7),'#e0463d');break}
  case 31:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},Q1),Object.assign({k:seg(u,.05,.2),type:seg(u,.05,D*.75)},ME4)],{kb:u<D*.75}));break}
  case 32:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},Q1),Object.assign({k:1},ME4),Object.assign({k:seg(u,.1,.4)},Q2)]));tzKicker('FOI ELE QUE COMPROU',220,seg(p,.5,.65),'#5a6178');break}
  case 33:{sala(0);const J=D*.3;e4Play(540,1560,1.3,{t,expr:u>J?'assustado':'pensativo',blink:u>J?0:bl(2)});e1TableFront(t,{phone:1,cup:1,lit:u>J-.2,buzz:u>J-.2});e2Dark(.5);
    if(u>J-.2)glow(530,1460,420,'rgba(255,80,110,A)',.45+.15*Math.sin(t*20));if(u>J)tzTitle('00:01',360,seg(u,J,J+.25),130,'#ff4d6d');break}
  case 34:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},Q2),Object.assign({k:seg(u,.1,.4)},G4)]),{glitch:1,red:1});tzKicker('FOI ELE?!',220,seg(p,.5,.65),'#e0463d');break}
  case 35:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);
    matheus5(300,1640,1.0,{t,expr:'pensativo',blink:bl(5),look:1});e3Julia(800,1640,1.0,{t});
    {const k=seg(u,.2,.7);ctx.strokeStyle='#ff4d6d';ctx.lineWidth=8;ctx.setLineDash([24,18]);ctx.beginPath();ctx.moveTo(400,1250);ctx.quadraticCurveTo(550,1080,700,1250*1+0);ctx.stroke();ctx.setLineDash([]);
      ctx.save();ctx.globalAlpha=k;e4Label(550,800,.55,{scr:1,hw:1});ctx.restore()}
    tzTitle('MAS POR QUÊ?',330,seg(u,D*.45,D*.45+.25),110,'#ffd23f');break}
  case 36:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);
    e4Play(540,1700,1.2,{t,expr:'pensativo',look:Math.sin(u*3)>0?-1:1,blink:bl(6)});
    e1Bubble(290,430,.9,['DEVOLVE'],0,1,'23:59');e1Bubble(790,430,.9,['MUDEI O','ENDEREÇO'],1,1,'00:01');tzTitle('E AGORA?',720,seg(u,.2,.5),110,'#ffd23f');break}
  case 37: case 38: case 39:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['DEVOLVER o violão','(obedecer 23:59)'],CB=['TOCAR com a vizinha','da porta 303'];
    if(oi<39){e1Choice(oi===37?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===38?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      e4Play(540,1560,.75,{expr:'desconfiado',t,look:oi===37?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,seg(oi===37?u:9,.05,.35),'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      ctx.fillStyle=`rgba(8,10,25,${(ec*.92).toFixed(2)})`;ctx.fillRect(0,0,W,H);
      if(ec>0){e4Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;tzKicker('AMANHÃ • 18H',250,ec,'#e0463d');tzTitle('QUEM É',380,ec,110,'#fff');tzTitle('O DAS 00:01?',500,ec,110,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 5',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
