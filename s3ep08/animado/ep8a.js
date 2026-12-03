// ===== S3 EP8 — "A pergunta" (venceu B no EP7: dizer SIM sem saber a pergunta) — helpers =====
// placar do EP7 (venceu B: dizer sim)
eval(e7Placar.toString().replace('function e7Placar','function e8Placar').replace('RESULTADO DO EP. 6','RESULTADO DO EP. 7')
  .replace("'sobe no palco! B'","'diz sim! B'").replace("'SUBIR NO PALCO',0,60,'900 60px Inter'","'DIZER SIM',0,60,'900 64px Inter'"));
// tela de bloqueio: quinta 3/12 (23:59) e sexta 4/12 (00:01)
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'sexta, 4 de dezembro':'quinta, 3 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// gravador de fita antigo (do avô da Júlia). x,y = centro. o:{rec, spin, counter, tape, open}
function e8Recorder(x,y,s,o){o=o||{};const t=o.t||0;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  // alça
  ctx.strokeStyle='#2a2a30';ctx.lineWidth=16;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-180,-120);ctx.quadraticCurveTo(0,-230,180,-120);ctx.stroke();
  fRect(-300,-130,600,290,'#4a4038',28);fRect(-290,-120,580,270,'#b9ad98',22);fRect(-290,90,580,60,'#9c907b',0);
  // teclas em cima
  const K=[['#e0463d','●'],['#3a3a40','▶'],['#3a3a40','⏪'],['#3a3a40','■']];
  for(let j=0;j<4;j++){const dn=(j===0&&o.rec)||(j===1&&o.rec)||(j===2&&o.rew);fRect(-250+j*90,-158+(dn?10:0),74,40,K[j][0],8);txtC(K[j][1],-213+j*90,-137+(dn?10:0),'900 24px Inter','#fff')}
  // alto-falante
  fCirc(-150,15,105,'#3a332c');ctx.fillStyle='#5a5046';for(let a=-90;a<=90;a+=18)for(let b=-90;b<=90;b+=18)if(a*a+b*b<88*88){ctx.beginPath();ctx.arc(-150+a,15+b,5,0,7);ctx.fill()}
  // janela da fita
  fRect(10,-80,250,150,'#2a2620',14);fRect(22,-68,226,126,o.tape===false?'#3a352e':'#f2c230',8);
  if(o.tape!==false){fRect(45,-35,180,56,'#16161c',26);for(const sd of[-1,1]){ctx.save();ctx.translate(135+sd*52,-7);ctx.rotate((o.spin?t*(o.rew?-12:4):0)*sd);fCirc(0,0,22,'#f4f4f4');for(let j=0;j<6;j++){ctx.save();ctx.rotate(j*Math.PI/3);fRect(-3,-22,6,9,'#2a2d36');ctx.restore()}fCirc(0,0,7,'#2a2d36');ctx.restore()}
    txtC(o.label||'',135,-52,'700 24px Caveat','#1f2f6b')}
  // contador (pista escondida: 070)
  fRect(20,88,130,44,'#16161c',6);txtC(o.counter||'070',85,111,'700 30px Oswald','#ffd23f');
  // luz REC
  const on=o.rec&&(Math.floor(t*2.5)%2===0);fCirc(220,110,18,on?'#ff3b3b':'#5a2020');if(on)glow(220,110,90,'rgba(255,50,50,A)',.6);
  ctx.restore()}
// fita cassete com etiqueta escrita (k = quanto já foi escrito)
function e8Cassette(x,y,s,rot,t,txt,k){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);
  fRect(-220,-140,440,280,'#2a2d36',22);fRect(-190,-115,380,120,'#fffbe8',10);ctx.strokeStyle='rgba(31,47,107,.25)';ctx.lineWidth=2;for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(-170,-75+j*28);ctx.lineTo(170,-75+j*28);ctx.stroke()}
  const n=Math.floor(clamp(k==null?1:k)*txt.length);txtC(txt.slice(0,n),0,-62,'700 46px Caveat','#6a3fb5');
  fRect(-150,-10,300,60,'#16161c',28);for(const sd of[-1,1]){ctx.save();ctx.translate(sd*85,20);ctx.rotate((t||0)*sd);fCirc(0,0,26,'#f4f4f4');for(let j=0;j<6;j++){ctx.save();ctx.rotate(j*Math.PI/3);fRect(-4,-26,8,10,'#2a2d36');ctx.restore()}fCirc(0,0,9,'#2a2d36');ctx.restore()}
  ctx.fillStyle='#3a3d46';ctx.beginPath();ctx.moveTo(-140,140);ctx.lineTo(-110,80);ctx.lineTo(110,80);ctx.lineTo(140,140);ctx.fill();for(const sd of[-1,1])fCirc(sd*60,110,10,'#16161c');ctx.restore()}
// porta do 302 aberta por dentro (Matheus de costas na frente, corredor e a Júlia lá fora). op = abertura 0..1
function e8DoorIn(t,op,inside){fRect(0,0,W,H,'#f3d9b9');fRect(0,1500,W,H-1500,'#c99566');fRect(0,1490,W,14,'#a87a4d');
  fRect(240,250,600,1260,'#7a4a2c',14);
  ctx.save();ctx.beginPath();ctx.rect(276,286,528,1220);ctx.clip();
  fRect(276,286,528,1220,'#d9c9a0');fRect(276,1380,528,130,'#8c7553');glow(540,300,420,'rgba(255,240,200,A)',.35);
  if(inside)inside();
  const dw=528*(1-clamp(op)*.88);fRect(276,286,dw,1220,'#a5683f');if(dw>200){fRect(276+dw*.1,350,dw*.8,450,'#955c36',12);fRect(276+dw*.1,860,dw*.8,560,'#955c36',12);fCirc(276+dw-60,880,24,'#e0b85a')}
  ctx.restore();fRect(870,1300,140,200,'#e9caa5',10);fRect(880,1300,120,20,'#f8e6cf',8)}
// gaveta entreaberta com a fita brilhando (teaser do EP9)
function e8Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0b0b1e');tzRays(540,1050,t,'rgba(255,210,63,1)',.06);
  fRect(170,880,740,520,'#5a3a20',20);fRect(200,910,680,180,'#6e4828',12);fRect(200,1120,680,250,'#6e4828',12);fRect(470,1200,140,26,'#d8b35a',13);
  const op=.5+.5*Math.sin(t*1.5)*.2;ctx.save();ctx.beginPath();ctx.rect(170,700,740,400);ctx.clip();fRect(190,1030-op*260,700,260,'#7a5230',10);ctx.restore();
  glow(540,900,420,'rgba(255,220,120,A)',.55);e8Cassette(540,860,.62,-.08,t,'a nossa música',1);
  const pul=1+.06*Math.sin(t*6);ctx.save();ctx.translate(860,700);ctx.scale(pul,pul);fCirc(0,0,95,'#ffd23f');txtC('?',0,12,'900 130px Oswald','#16161c');ctx.restore();ctx.restore()}
