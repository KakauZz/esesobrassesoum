// ===== S3 EP6 — "O primeiro ensaio" (venceu B no EP5: desafiar e ir no 1º ensaio com a Júlia) — helpers =====
// gato andando (mesmo gato do Matheus, e1Cat, com as patas mexendo)
eval(e1Cat.toString().replace('function e1Cat','function e6Cat')
  .replace('else{st(-40,-40,-42,0);st(-24,-40,-22,0);st(30,-40,30,0);st(46,-40,48,0)}',
   'else{const w=o.walk;const sw=j=>w==null?0:Math.sin(w+j*Math.PI)*14;st(-40,-40,-42+sw(0),0);st(-24,-40,-22+sw(1),0);st(30,-40,30+sw(1),0);st(46,-40,48+sw(0),0)}'));
// placar do EP5 (venceu B: ir no ensaio)
eval(e5Placar_.toString().replace('function e5Placar_','function e6Placar').replace('RESULTADO DO EP. 4','RESULTADO DO EP. 5')
  .replace("'toca com ela! B'","'vai no ensaio! B'").replace("'TOCAR COM A VIZINHA',0,60,'900 58px Inter'","'IR NO ENSAIO',0,60,'900 64px Inter'"));
// tela de bloqueio: terça 1/12 (23:59) e quarta 2/12 (00:01)
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'quarta, 2 de dezembro':'terça, 1 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// cartaz do sarau (colado na parede do corredor). x,y = centro
function e6Poster(x,y,s,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.rotate(-.03);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.18)';rr(-146,-196,300,400,8);ctx.fill();fRect(-150,-200,300,400,'#fff7df',6);fRect(-150,-200,300,86,'#6a3fb5',6);
  txtC('SARAU',0,-170,'900 54px Oswald','#ffd23f');txtC('DO PRÉDIO',0,-128,'800 26px Inter','#fff');
  for(let j=0;j<3;j++){const q=(j*.33+(t||0)*.15)%1;txtC(j%2?'♪':'♫',-90+j*90,-70+Math.sin(j*2+(t||0)*2)*6,'900 34px Inter',['#e0463d','#2f6fd6','#2bb673'][j])}
  txtC('QUARTA · 20H',0,-14,'900 36px Inter','#16161c');txtC('salão de festas',0,24,'600 22px Inter','#555');
  fRect(-130,56,260,74,'#e0463d',10);txtC('FALTA UMA',0,80,'900 26px Inter','#fff');txtC('ATRAÇÃO!',0,110,'900 26px Inter','#fff');
  txtC('— a síndica',60,168,'600 20px Inter','#777');
  // fita adesiva
  ctx.fillStyle='rgba(240,230,190,.85)';ctx.save();ctx.translate(-120,-200);ctx.rotate(-.5);ctx.fillRect(-36,-12,72,24);ctx.restore();ctx.save();ctx.translate(120,-200);ctx.rotate(.5);ctx.fillRect(-36,-12,72,24);ctx.restore();
  ctx.restore()}
// teclado em pé (pra desenhar NA FRENTE da Júlia). x = centro, y = topo do teclado
function e6Keys(x,y,s,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  fRect(-210,60,420,26,'#2a2d36',6);const lg_=o.leg||290;fRect(-180,86,14,lg_,'#2a2d36');fRect(166,86,14,lg_,'#2a2d36');fRect(-210,0,420,70,'#16161c',8);
  for(let j=0;j<14;j++){const pr=o.press&&o.press.includes(j);fRect(-198+j*29,14+(pr?4:0),26,48,pr?'#ffd23f':'#f4f4f4',3)}
  for(const j of[0,1,3,4,5,7,8,10,11,12])fRect(-180+j*29,14,16,28,'#16161c',2);
  if(o.score){ctx.save();ctx.translate(60,-60);ctx.rotate(-.05);fRect(-70,-56,140,100,'#fbf6e6',4);ctx.strokeStyle='#666';ctx.lineWidth=2;for(let r=0;r<2;r++)for(let l=0;l<5;l++){ctx.beginPath();ctx.moveTo(-60,-36+r*44+l*6);ctx.lineTo(60,-36+r*44+l*6);ctx.stroke()}fRect(-70,40,140,10,'#2a2d36',3);ctx.restore()}
  ctx.restore()}
var AK=[60,-100];
// Júlia tocando teclado (atrás do teclado): s ~1.1
function e6JuliaKeys(x,chao,s,t,o){o=o||{};const pl=o.play||0;const a=Math.sin(t*18)*pl*8,b=Math.sin(t*18+2)*pl*8;
  e5Julia(x,chao,s,Object.assign({t,armL:[AK[0]+a,AK[1],'open'],armR:[AK[0]+b,AK[1],'open']},o.j||{}));
  const ky=chao-330*s;e6Keys(x,ky,s*.92,{press:o.press,score:o.score,leg:330/.92-86});
  if(!o.noHands)for(const [sd,ph] of [[-1,0],[1,2]]){const by=pl?Math.max(0,Math.sin(t*18+ph))*8*s:0;ctx.fillStyle='#e8b48c';ctx.strokeStyle='#c98f6a';ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x+sd*62*s,ky+24*s-by,26*s,17*s,0,0,7);ctx.fill();ctx.stroke()}}
// lágrimas de rir (pros dois lados do rosto)
function e6Tears(x,chao,s,t){for(const sd of[-1,1]){const q=(t*1.6+(sd>0?.5:0))%1;ctx.save();ctx.globalAlpha=1-q;ctx.fillStyle='#7fd3ff';ctx.beginPath();
  const px=x+sd*(70+q*40)*s,py=chao-(500-q*90)*s;ctx.ellipse(px,py,9*s,14*s,0,0,7);ctx.fill();ctx.restore()}}
// verso da partitura com o recado (letra tremida). k = quanto do texto já apareceu
function e6ScoreBack(cx,cy,s,k,t,o){o=o||{};ctx.save();ctx.translate(cx,cy);ctx.rotate(o.rot||.02);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-330,-430,680,880,12);ctx.fill();fRect(-340,-440,680,880,'#fbf6e6',8);
  ctx.strokeStyle='rgba(0,0,0,.08)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-340,0);ctx.lineTo(340,0);ctx.stroke();
  // notas da frente vazando de leve pelo papel
  ctx.globalAlpha=.07;ctx.strokeStyle='#333';for(let r=0;r<3;r++)for(let l=0;l<5;l++){ctx.beginPath();ctx.moveTo(-290,-230+r*200+l*22);ctx.lineTo(290,-230+r*200+l*22);ctx.stroke()}ctx.globalAlpha=1;
  const LN=[['Pro Matheus',-150],['e pra Júlia.',-20],['Toquem juntos.',150]];
  LN.forEach(([s_,y],j)=>{const q=clamp(k*3-j);if(q<=0)return;ctx.save();ctx.beginPath();ctx.rect(-320,y-90,640*q,130);ctx.clip();e5Tremble(s_,0,y,86,t,'#1f2f6b');ctx.restore()});
  if(k>=1&&o.star)e3Star(220,300,26,'#f2c230');
  ctx.restore()}
// partitura virando (frente -> verso). f = 0..1
function e6Flip(cx,cy,s,f,t){const c=Math.cos(Math.PI*clamp(f));ctx.save();ctx.translate(cx,cy);ctx.scale(Math.max(.02,Math.abs(c)),1);ctx.translate(-cx,-cy);
  if(c>0)e5Score(cx,cy,s,1,t,{});else e6ScoreBack(cx,cy,s,0,t,{});ctx.restore()}
// palco do sarau (teaser do EP7)
function e6Stage(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0a0a18');
  fRect(0,1400,W,500,'#3a2418');fRect(0,1400,W,24,'#5e3a22');for(let j=0;j<8;j++)fRect(j*140,1424,4,476,'#2a180e');
  // cortina
  for(const sd of[-1,1]){ctx.fillStyle='#8a1b2c';ctx.beginPath();const x0=sd<0?0:W;ctx.moveTo(x0,0);ctx.lineTo(x0+sd*-260,0);ctx.quadraticCurveTo(x0+sd*-200,800,x0+sd*-120,1400);ctx.lineTo(x0,1400);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=6;for(let j=1;j<4;j++){ctx.beginPath();ctx.moveTo(x0+sd*-j*60,0);ctx.quadraticCurveTo(x0+sd*-j*48,800,x0+sd*-j*28,1400);ctx.stroke()}}
  fRect(0,0,W,120,'#6e1422');
  // canhão de luz
  const g=ctx.createLinearGradient(0,0,0,1450);g.addColorStop(0,'rgba(255,240,190,.55)');g.addColorStop(1,'rgba(255,240,190,.08)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(480,0);ctx.lineTo(600,0);ctx.lineTo(820,1450);ctx.lineTo(260,1450);ctx.fill();
  ctx.fillStyle='rgba(255,240,190,.25)';ctx.beginPath();ctx.ellipse(540,1450,300,50,0,0,7);ctx.fill();
  // microfone
  ctx.strokeStyle='#222';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(540,1440);ctx.lineTo(540,1050);ctx.stroke();ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(470,1440);ctx.lineTo(610,1440);ctx.stroke();
  ctx.save();ctx.translate(540,1030);ctx.rotate(-.3);fRect(-22,-50,44,80,'#333',22);fRect(-22,-50,44,40,'#777',22);ctx.restore();
  ctx.restore()}
