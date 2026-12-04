// ===== S3 EP9 — "A rádio" (venceu B no EP8: mandar a fita pra rádio do bairro) — helpers =====
eval(e8Placar.toString().replace('function e8Placar','function e9Placar').replace('RESULTADO DO EP. 7','RESULTADO DO EP. 8')
  .replace("'diz sim! B'","'pra rádio! B'").replace("'DIZER SIM',0,60,'900 64px Inter'","'PRA RÁDIO',0,60,'900 64px Inter'"));
// tela de bloqueio: sexta 4/12 e sábado 5/12 (00:0x)
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'sábado, 5 de dezembro':'sexta, 4 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// chat com cabeçalho trocável (Júlia)
eval(e2Chat.toString().replace('function e2Chat','function e9Chat').replace("'Você (do futuro)'","(o.who||'Você (do futuro)')")
  .replace("ctx.fillStyle='#ff7a33';ctx.beginPath();ctx.arc(-150,-360","ctx.fillStyle=(o.avc||'#ff7a33');ctx.beginPath();ctx.arc(-150,-360")
  .replace("txtC('?',-150","txtC(o.av||'?',-150").replace("o.online?'online':'mesmo número'","o.sub||(o.online?'online':'mesmo número')"));
// rua de dia (vista de lado) com a Rádio Vila. o:{leaves}
function e9Station(t,o){o=o||{};ctx.fillStyle=lg(0,1560,['#8fd0ff','#d8f1ff']);ctx.fillRect(0,0,W,1560);
  fCirc(170,260,70,'#fff3b0');
  // prédios ao fundo
  const B=[[0,900,200,'#c9d6ea'],[190,980,180,'#b8c8e2'],[360,860,170,'#d3dcef']];for(const[x,y,w,c]of B){fRect(x,y,w,1560-y,c);for(let r=0;r<6;r++)for(let q=0;q<2;q++)fRect(x+30+q*80,y+40+r*100,46,56,'rgba(255,255,255,.55)',4)}
  // a rádio
  fRect(520,760,560,800,'#f2e6d0');fRect(520,760,560,26,'#d9c6a6');
  // antena
  ctx.strokeStyle='#5a5f6e';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(920,760);ctx.lineTo(920,470);ctx.stroke();ctx.lineWidth=6;for(let j=0;j<4;j++){const y=520+j*60,w=22+j*12;ctx.beginPath();ctx.moveTo(920-w,y);ctx.lineTo(920+w,y);ctx.stroke()}
  const bl=Math.floor(t*2)%2===0;fCirc(920,462,13,bl?'#ff3b3b':'#7a2020');if(bl)glow(920,462,60,'rgba(255,60,60,A)',.5);
  ctx.strokeStyle='rgba(224,70,61,.7)';ctx.lineWidth=6;for(let j=0;j<3;j++){const r=40+((t*60+j*40)%120);ctx.globalAlpha=1-r/160;ctx.beginPath();ctx.arc(920,462,r,-.9,.9);ctx.stroke();ctx.beginPath();ctx.arc(920,462,r,Math.PI-.9,Math.PI+.9);ctx.stroke()}ctx.globalAlpha=1;
  // letreiro
  fRect(560,810,480,140,'#e0463d',16);txtC('RÁDIO VILA',800,862,'900 62px Oswald','#fff');txtC('98,7 FM',800,920,'800 36px Inter','#ffd23f');
  // vitrine "NO AR"
  fRect(580,1010,200,170,'#5a5f6e',8);fRect(592,1022,176,146,'#bfe6ff',4);fRect(612,1050,136,46,'#e0463d',23);txtC('NO AR',680,1074,'900 28px Inter','#fff');fRect(640,1110,80,40,'#3a3f52',6);
  // porta
  fRect(830,1150,200,410,'#6a3fb5',10);fRect(850,1175,160,170,'#bfe6ff',6);fCirc(995,1380,12,'#ffd23f');
  // caixa de correio "mande sua música"
  fRect(672,1400,22,160,'#5a5f6e');fRect(600,1240,170,170,'#e0463d',16);fRect(630,1272,110,16,'#3a1010',7);
  txtC('MANDE SUA',685,1330,'900 24px Inter','#fff');txtC('MÚSICA ♪',685,1364,'900 26px Inter','#ffd23f');
  // calçada e rua
  fRect(0,1560,W,90,'#cfc4b0');fRect(0,1560,W,10,'#b3a68e');fRect(0,1650,W,H-1650,'#5a5f6e');for(let x=20;x<W;x+=220)fRect(x,1770,120,14,'#e8e8e8',7);
  // folhas voando com o vento (ambiente)
  if(o.leaves)for(let j=0;j<5;j++){const q=(t*.22+j*.21)%1;const x=-80+q*1300,y=1100+j*70+Math.sin(q*12+j)*60;ctx.save();ctx.translate(x,y);ctx.rotate(q*9+j);ctx.fillStyle=j%2?'#e8a33d':'#d9772b';ctx.beginPath();ctx.ellipse(0,0,18,9,0,0,7);ctx.fill();ctx.restore()}}
// ficha da rádio. o:{name(0..1), circle(0..1), music}
function e9Form(cx,cy,s,t,o){o=o||{};ctx.save();ctx.translate(cx,cy);ctx.rotate(o.rot||-.02);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.3)';rr(-370,-300,760,620,14);ctx.fill();fRect(-380,-310,760,620,'#fffbe8',12);fRect(-380,-310,760,110,'#e0463d',12);fRect(-380,-230,760,30,'#e0463d');
  txtC('RÁDIO VILA 98,7 FM',0,-262,'900 46px Oswald','#fff');txtC('MANDE SUA MÚSICA ♪',0,-150,'900 40px Inter','#16161c');
  ctx.textAlign='left';ctx.textBaseline='alphabetic';ctx.font='800 34px Inter';ctx.fillStyle='#5a5f6e';ctx.fillText('MÚSICA:',-330,-40);ctx.fillText('ARTISTA:',-330,120);
  ctx.fillStyle='rgba(31,47,107,.35)';ctx.fillRect(-160,-36,470,4);ctx.fillRect(-150,124,460,4);
  txtC('a nossa música',75,-52,'700 52px Caveat','#6a3fb5');
  if(o.name>0){const S='Matheus',n=Math.ceil(clamp(o.name)*S.length);ctx.textAlign='left';ctx.font='700 64px Caveat';ctx.fillStyle='#1f2f6b';ctx.fillText(S.slice(0,n),-120,112)}
  ctx.font='600 22px Inter';ctx.fillStyle='rgba(0,0,0,.4)';ctx.textAlign='center';ctx.fillText('(só um nome por ficha)',80,170);
  if(o.circle>0){ctx.strokeStyle='#e0463d';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(70,100,300,72,-.02,0,7*clamp(o.circle));ctx.stroke()}
  ctx.restore()}
// a caixa de perto, com a fita entrando (k)
function e9Box(t,k){fRect(0,0,W,H,'#f2e6d0');glow(540,900,700,'rgba(255,240,200,A)',.4);fRect(260,620,560,620,'#e0463d',40);fRect(300,660,480,540,'#ea5a4f',30);
  const sy=820;fRect(360,sy-18,360,36,'#3a1010',18);
  const y=lerp(sy-380,sy+60,easeIn(clamp(k)));ctx.save();ctx.beginPath();ctx.rect(0,0,W,sy);ctx.clip();e8Cassette(540,y,.7,0,t*2,'a nossa música',1);ctx.restore();
  fRect(360,sy,360,18,'#2a0808',9);txtC('MANDE SUA',540,980,'900 70px Inter','#fff');txtC('MÚSICA ♪',540,1080,'900 74px Inter','#ffd23f');fRect(500,1240,80,400,'#5a5f6e')}
// rádio antigo. o:{on, notes, k(volume)}
function e9Radio(x,y,s,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);const on=o.on?1:0;const pul=on?1+.025*Math.sin(t*22):1;
  ctx.strokeStyle='#3a2418';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-150,-150);ctx.quadraticCurveTo(0,-230,150,-150);ctx.stroke();
  fRect(-260,-160,520,330,'#8a4a24',40);fRect(-245,-145,490,300,'#b5622e',32);
  ctx.save();ctx.translate(-110,10);ctx.scale(pul,pul);fCirc(0,0,105,'#5a3a20');fCirc(0,0,92,'#e9d2a8');ctx.strokeStyle='#b89870';ctx.lineWidth=5;for(let j=-80;j<=80;j+=20){const h=Math.sqrt(92*92-j*j);ctx.beginPath();ctx.moveTo(j,-h);ctx.lineTo(j,h);ctx.stroke()}ctx.restore();
  fRect(30,-110,190,90,'#3a2418',10);fRect(40,-100,170,70,on?'#ffe08a':'#c9b48a',8);if(on)glow(125,-65,140,'rgba(255,220,120,A)',.6);
  ctx.strokeStyle='#5a3a20';ctx.lineWidth=2;for(let j=0;j<9;j++){ctx.beginPath();ctx.moveTo(55+j*19,-92);ctx.lineTo(55+j*19,-82);ctx.stroke()}
  const nx=on?150+Math.sin(t*.7)*4:70;fRect(nx-3,-100,6,70,'#e0463d',3);
  for(const kx of[70,170]){fCirc(kx,60,34,'#3a2418');fCirc(kx,60,26,'#d9b27a');ctx.save();ctx.translate(kx,60);ctx.rotate(kx===70?(on?1.2:0):0.4);fRect(-3,-24,6,16,'#3a2418');ctx.restore()}
  fRect(-200,170,60,20,'#3a2418',6);fRect(140,170,60,20,'#3a2418',6);
  ctx.restore();
  if(o.notes)for(let j=0;j<7;j++){const q=(t*.45+j/7)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',x+(-260+j*85)*s*.9+Math.sin(q*6+j)*30,y-150*s-q*360,'900 '+Math.round(64*Math.max(.7,s*.8))+'px Inter',['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);ctx.restore()}}
// prédio de noite, janelas acendendo (k 0..1) + notas saindo
function e9Facade(t,k,o){o=o||{};ctx.fillStyle=lg(0,1620,['#0b1033','#1d2563']);ctx.fillRect(0,0,W,1620);tzStars(t,5,40);fCirc(880,260,62,'#fff3c4');fCirc(905,245,58,'#141a45');
  fRect(200,460,680,1180,'#3e4482');fRect(180,440,720,40,'#2e3368');
  const R=6,C=4;let idx=0;const ord=[13,2,21,8,17,5,0,11,22,15,3,19,9,6,23,1,14,20,7,12,4,18,10,16];
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const i=r*C+c;const x=250+c*150,y=520+r*175;const on=ord.indexOf(i)<k*24;
    fRect(x,y,110,125,'#2a2e5c',6);if(on){fRect(x+6,y+6,98,113,'#ffd27a',4);glow(x+55,y+60,110,'rgba(255,210,120,A)',.35);fRect(x+6,y+6,30,113,'#f2a65a',3)}}
  fRect(470,1500,140,140,'#2a2e5c',8);fRect(480,1510,120,130,'#ffd27a',4);
  fRect(0,1620,W,H-1620,'#2a2d4a');fRect(0,1620,W,12,'#3a3e66');fRect(80,1180,14,440,'#5a5f6e');fCirc(87,1170,26,'#ffe9a8');glow(87,1170,160,'rgba(255,230,150,A)',.4);
  if(k>.2)for(let j=0;j<10;j++){const q=(t*.35+j/10)%1;const c=j%4,r=(j*7)%6;const x=305+c*150+Math.sin(q*7+j)*40,y=560+r*175-q*420;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*Math.min(1,(k-.2)*3);txtC(j%2?'♪':'♫',x,y,'900 58px Inter',['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);ctx.restore()}}
// envelope (fechado). selo com "70" (pista escondida)
function e9Envelope(x,y,s,rot,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s*(o.flat||1));
  ctx.fillStyle='rgba(0,0,0,.3)';rr(-250,-150,510,320,10);ctx.fill();fRect(-260,-160,520,320,'#f6ecd2',10);
  ctx.strokeStyle='#d9c9a0';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-260,-160);ctx.lineTo(0,20);ctx.lineTo(260,-160);ctx.stroke();
  fCirc(0,20,40,'#b8322b');fCirc(0,20,30,'#d0453b');txtC('70',0,24,'800 22px Inter','#7a1a15');
  if(o.name)e5Tremble('Matheus',0,120,64,t,'#1f2f6b');
  fRect(150,-130,80,90,'#7fd3ff',4);ctx.restore()}
// bilhete com letra tremida
function e9Card(cx,cy,s,t,k){ctx.save();ctx.translate(cx,cy);ctx.rotate(-.03);ctx.scale(s,s);ctx.fillStyle='rgba(0,0,0,.35)';rr(-370,-250,760,520,12);ctx.fill();fRect(-380,-260,760,520,'#fbf6e6',10);
  ctx.fillStyle='rgba(80,110,170,.2)';for(let y=-150;y<230;y+=80)ctx.fillRect(-330,y,660,3);
  const L=['Amanhã, você vai','saber quem eu sou.'],tot=L.join('').length;let n=Math.floor(clamp(k)*tot*1.1);
  L.forEach((l,i)=>{if(n>0)e5Tremble(l.slice(0,n),0,-60+i*120,84,t,'#1f2f6b');n-=l.length});ctx.restore()}
// teaser do EP10
function e9Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0b0b1e');tzRays(540,1050,t,'rgba(255,210,63,1)',.06);tzStars(t,4,40);
  glow(540,1000,460,'rgba(255,220,120,A)',.5);e9Envelope(540,1020,1.05,-.05,t,{name:1});
  const pul=1+.06*Math.sin(t*6);ctx.save();ctx.translate(840,800);ctx.scale(pul,pul);fCirc(0,0,95,'#ffd23f');txtC('?',0,12,'900 130px Oswald','#16161c');ctx.restore();ctx.restore()}
function easeIn(x){return x*x}
