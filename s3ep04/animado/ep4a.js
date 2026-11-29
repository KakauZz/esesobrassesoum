// ===== S3 EP4 — "O que tem na caixa?" (venceu A no EP3: jogou a palheta fora) — cenários e objetos =====
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'segunda, 30 de novembro':'domingo, 29 de novembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
eval(e2Placar.toString().replace('function e2Placar','function e4Placar_').replace('RESULTADO DO EP. 1','RESULTADO DO EP. 3').replace("'NÃO ABRIU A PORTA',0,60,'900 64px Inter'","'JOGAR A PALHETA FORA',0,60,'900 54px Inter'"));
function e4Placar(u,w){e4Placar_(u,w)}
// bilhete genérico (mesmo papel do e2Note)
function e4Note(cx,cy,s,k,rot,L,sig){ctx.save();ctx.translate(cx,cy);ctx.rotate(rot||0);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-330,-230,680,480,10);ctx.fill();fRect(-340,-240,680,480,'#fbf6e6',6);
  ctx.fillStyle='rgba(80,110,170,.22)';for(let y=-150;y<230;y+=70)ctx.fillRect(-300,y,600,3);
  const tot=L.join('').length;let n=Math.floor((k??1)*tot*1.25);ctx.textAlign='left';ctx.textBaseline='alphabetic';
  L.forEach((l,i)=>{ctx.font='700 68px Caveat';ctx.fillStyle='#1f2f6b';ctx.fillText(l.slice(0,Math.max(0,n)),-290,-100+i*86);n-=l.length});
  if(n>0&&sig!==0){ctx.font='700 80px Caveat';ctx.fillStyle='#c0392b';ctx.fillText('— 303',60,185);e3Star(250,158,28,'#f2c230')}
  ctx.restore()}
// violão azul com estrelinha amarela (em pé: braço pra cima). origem = centro do corpo
function e4Guitar(x,y,s,rot,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);
  // braço
  fRect(-22,-560,44,420,'#8a5a32',6);fRect(-22,-560,44,420,'rgba(0,0,0,.0)');for(let k=0;k<9;k++)fRect(-22,-540+k*44,44,4,'#d8c7a2');
  // cabeça
  ctx.fillStyle='#5b3a1e';ctx.beginPath();ctx.moveTo(-34,-560);ctx.lineTo(-40,-680);ctx.quadraticCurveTo(0,-700,40,-680);ctx.lineTo(34,-560);ctx.closePath();ctx.fill();
  for(const sd of[-1,1])for(let k=0;k<3;k++)fCirc(sd*50,-600-k*28,10,'#d8dce2');
  // corpo (oito)
  ctx.fillStyle='#1f4fa8';ctx.beginPath();ctx.ellipse(0,-40,150,130,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,150,200,170,0,0,7);ctx.fill();
  ctx.fillStyle='#2f6fd6';ctx.beginPath();ctx.ellipse(-12,-46,128,110,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(-14,140,178,150,0,0,7);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.ellipse(-90,90,40,90,.3,0,7);ctx.fill();
  fCirc(0,20,56,'#3a2418');fCirc(0,20,46,'#120b08');ctx.strokeStyle='#f2c230';ctx.lineWidth=6;ctx.beginPath();ctx.arc(0,20,62,0,7);ctx.stroke();
  fRect(-70,200,140,26,'#5b3a1e',8);
  // cordas
  ctx.strokeStyle='rgba(240,240,240,.9)';ctx.lineWidth=2.5;const vib=o.vib||0;
  for(let k=0;k<6;k++){const sx=-15+k*6;ctx.beginPath();ctx.moveTo(sx,-660);ctx.quadraticCurveTo(sx+Math.sin(k+vib*60)*vib*8,-200,sx,212);ctx.stroke()}
  e3Star(110,170,30,'#f2c230');
  ctx.restore()}
// lixeira do prédio (sala de lixo, de frente)
function e4TrashRoom(t,o){o=o||{};fRect(0,0,W,H,'#c9d2cf');fRect(0,1560,W,H-1560,'#8f9a96');ctx.fillStyle='rgba(0,0,0,.06)';for(let x=0;x<W;x+=140)ctx.fillRect(x,1560,5,H-1560);
  fRect(0,1552,W,14,'#6f7a76');for(let y=300;y<1550;y+=120)fRect(0,y,W,3,'rgba(255,255,255,.35)');
  fRect(380,140,320,40,'#eef2ef',10);glow(540,170,420,'rgba(255,255,230,A)',.45);
  txtC('LIXEIRA · SUBSOLO',540,330,'900 40px Inter','#56625e');
  // janelinha alta com sol de domingo
  fRect(810,420,200,150,'#9fd3f0',8);fRect(905,420,10,150,'#c9d2cf');glow(910,490,240,'rgba(255,240,170,A)',.4);
  const B=[[200,'#2bb673','ORGÂNICO'],[540,'#3a7bd5','RECICLÁVEL'],[880,'#9aa1ad','COMUM']];
  for(const [x,c,n] of B){fRect(x-140,1150,280,410,c,18);fRect(x-150,1110,300,60,c,14);fRect(x-150,1160,300,14,'rgba(0,0,0,.15)');txtC(n,x,1300,'900 30px Inter','#fff');
    fCirc(x-100,1560,20,'#333');fCirc(x+100,1560,20,'#333')}
  if(o.lidOpen){const x=880;ctx.save();ctx.translate(x-150,1110);ctx.rotate(-.9*o.lidOpen);fRect(0,-10,300,60,'#7d848f',14);ctx.restore();fRect(x-140,1110,280,40,'#2a2d33',8)}}
// mão segurando a palheta sobre a lixeira aberta (close)
function e4HandPick(t,u,drop){fRect(0,0,W,H,'#3b4048');glow(540,600,700,'rgba(255,240,200,A)',.2);
  // boca da lixeira
  fRect(140,1250,800,700,'#7d848f',30);fRect(190,1290,700,300,'#16181d',30);ctx.fillStyle='rgba(255,255,255,.05)';for(let k=0;k<5;k++){fRect(230+k*130,1380+(k%2)*60,90,60,'#22252b',20)}
  const d=clamp(drop||0),py=lerp(700,1430,d*d),rot=d*4;
  // mão (abre quando solta)
  ctx.save();ctx.translate(540,560);const op=d>0?1:0;ctx.fillStyle='#ff7a33';ctx.fillRect(-400,-90,300,200);ctx.fillStyle='#f7c49d';ctx.beginPath();ctx.ellipse(-60,20,170,120,-.15,0,7);ctx.fill();
  for(let k=0;k<4;k++){ctx.save();ctx.translate(60,-60+k*44);ctx.rotate(op*(.5+k*.12));fRect(0,-18,120,38,'#f7c49d',18);ctx.restore()}
  ctx.save();ctx.translate(40,80);ctx.rotate(op*.6);fRect(0,-20,110,40,'#f0b589',18);ctx.restore();ctx.restore();
  if(d<1||py<1420){ctx.save();ctx.globalAlpha=d>.98?0:1;e3Pick(d>0?600:610,d>0?py:690,1.3*(1-.5*d),rot);ctx.restore()}}
// porta 302 vista de dentro (por baixo) com papel deslizando
function e4DoorIn(t,k){fRect(0,0,W,H,'#e8dcc0');fRect(0,1500,W,H-1500,'#b98a5a');ctx.fillStyle='rgba(0,0,0,.08)';for(let x=-200;x<W;x+=150)ctx.fillRect(x,1500,6,H-1500);
  fRect(250,160,580,1350,'#6b4a2e',10);fRect(280,190,520,1290,'#8a6a48',8);fRect(330,260,420,500,'rgba(0,0,0,.07)',8);fRect(330,840,420,560,'rgba(0,0,0,.07)',8);
  fCirc(740,900,22,'#d8b35a');fRect(510,330,60,60,'#3a2418',30);fCirc(540,360,14,'#9fd3f0');
  fRect(250,1490,580,18,'#2a1d14');glow(540,1500,300,'rgba(255,240,180,A)',.3);
  const q=easeOut(clamp(k));if(q>0){ctx.save();ctx.translate(lerp(540,560,q),lerp(1498,1640,q));ctx.transform(1,0,-.3,.35,0,0);fRect(-170,-120,340,240,'#fbf6e6',6);e3Star(110,70,22,'#f2c230');ctx.restore()}}
// etiqueta de envio. scr = risco 0..1, hw = escrita tremida 0..1
function e4Label(cx,cy,s,o){o=o||{};ctx.save();ctx.translate(cx,cy);ctx.rotate(o.rot||-.03);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-330,-250,680,520,14);ctx.fill();fRect(-340,-260,680,520,'#ffffff',12);fRect(-340,-260,680,90,'#e0463d',12);fRect(-340,-190,680,20,'#e0463d');
  txtC('ENTREGA · PEDIDO Nº 0314',0,-214,'900 34px Inter','#fff');
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font='800 30px Inter';ctx.fillStyle='#555';ctx.fillText('DATA DO PEDIDO:',-300,-110);ctx.fillText('PARA:',-300,-10);ctx.fillText('ENDEREÇO:',-300,80);
  ctx.font='900 44px Inter';ctx.fillStyle='#16161c';ctx.fillText('14/03/2016',20,-108);ctx.fillText('MATHEUS',-150,-6);ctx.font='900 40px Inter';ctx.fillText('R. das Flores, 88',-300,140);
  ctx.fillText('AP',-300,200);ctx.fillText('302',-220,200);
  for(let k=0;k<22;k++)fRect(140+k*8,170,k%3?4:7,60,'#16161c');
  if(o.hiDate){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(140,-122,150,48,0,0,7*clamp(o.hiDate));ctx.stroke()}
  if(o.scr){const q=clamp(o.scr);ctx.strokeStyle='#1f2f6b';ctx.lineWidth=9;ctx.lineCap='round';ctx.beginPath();for(let j=0;j<=20*q;j++){const xx=-230+j*5.5,yy=186+Math.sin(j*1.7)*6;j?ctx.lineTo(xx,yy):ctx.moveTo(xx,yy)}ctx.stroke()}
  if(o.hw){const q=clamp(o.hw),tr=o.tremble||0;ctx.save();ctx.beginPath();ctx.rect(-130,100,260*q,140);ctx.clip();ctx.font='700 92px Caveat';ctx.fillStyle='#1f2f6b';
    const ch=['3','0','3'];ch.forEach((c,j)=>{ctx.save();ctx.translate(-110+j*50+Math.sin(j*5+tr*40)*3,212+Math.cos(j*3+tr*33)*4);ctx.rotate(Math.sin(j*2.3)*.12);ctx.fillText(c,0,0);ctx.restore()});ctx.restore();
    if(o.hiHw){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=8;ctx.beginPath();ctx.ellipse(-35,190,110,60,0,0,7*clamp(o.hiHw));ctx.stroke()}}
  ctx.restore()}
// cofrinho de porquinho
function e4Piggy(x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#ff9fb2';ctx.beginPath();ctx.ellipse(0,0,130,100,0,0,7);ctx.fill();
  fCirc(120,-10,46,'#ff9fb2');fCirc(150,-10,24,'#ff8099');fCirc(144,-16,5,'#a3445a');fCirc(158,-16,5,'#a3445a');fCirc(80,-40,10,'#16161c');
  fPoly([[40,-80],[70,-130],[90,-80]],'#ff8099');for(const k of[-70,-20,30,70])fRect(k-14,70,28,60,'#ff8099',10);fRect(-40,-102,80,14,'#a3445a',6);ctx.restore()}
// parede dividida: esquerda = sala do Matheus (302), direita = 303 (Júlia de costas)
function e4Split(t,o){o=o||{};fRect(0,0,520,H,'#d9c9a0');fRect(560,0,520,H,'#e9d8f0');fRect(0,1500,520,H-1500,'#b98a5a');fRect(560,1500,520,H-1500,'#9a7fb0');
  fRect(520,0,40,H,'#7d6a4c');txtC('302',260,300,'900 60px Oswald','rgba(0,0,0,.25)');txtC('303',820,300,'900 60px Oswald','rgba(0,0,0,.25)');
  fRect(620,520,180,130,'#f2c230',10);txtC('♫',710,590,'900 70px Inter','#6a3fb5');
  for(let j=0;j<5;j++)fCirc(140+j*70,480,12,'#ff7a33');}
// Matheus tocando violão (em pé). strum 0..1 = mão de cima mexendo
function e4Play(X,Y,S,o){o=o||{};const t=o.t||0;matheus5(X,Y,S,Object.assign({armL:[10,-110,'fist'],armR:[100,-70,'fist']},o));
  ctx.save();ctx.translate(X,Y);ctx.scale(S,S);
  const th=Math.atan2(175,-(-323+300))*0+1.44;e4Guitar(0,-300,.385,th,{vib:o.vib||0});
  const sy=(o.strum||0)*Math.sin(t*30)*10;
  ctx.fillStyle='#f7c49d';ctx.strokeStyle='#d99d76';ctx.lineWidth=3;
  ctx.beginPath();ctx.ellipse(4,-312+sy,20,16,.3,0,7);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(176,-326,17,20,0,0,7);ctx.fill();ctx.stroke();for(let k=0;k<3;k++){ctx.beginPath();ctx.ellipse(170+k*7,-342,6,8,0,0,7);ctx.fill()}
  ctx.restore()}
