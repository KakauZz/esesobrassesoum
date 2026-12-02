// ===== S3 EP7 — "O sarau" (venceu B no EP6: subir no palco com a Júlia) — helpers =====
// placar do EP6 (venceu B: subir no palco)
eval(e6Placar.toString().replace('function e6Placar','function e7Placar').replace('RESULTADO DO EP. 5','RESULTADO DO EP. 6')
  .replace("'vai no ensaio! B'","'sobe no palco! B'").replace("'IR NO ENSAIO',0,60,'900 64px Inter'","'SUBIR NO PALCO',0,60,'900 60px Inter'"));
// tela de bloqueio: quarta 2/12
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC('quarta, 2 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// faixa da banda (nome dado pelo público). x,y = centro
function e7Banner(x,y,s,k,t){if(k<=0)return;ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.strokeStyle='#2a1a10';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-330,-70);ctx.lineTo(-380,-260);ctx.moveTo(330,-70);ctx.lineTo(380,-260);ctx.stroke();
  const w=660*clamp(k);ctx.save();ctx.beginPath();ctx.rect(-330,-90,w,190);ctx.clip();
  fRect(-340,-80,680,170,'#6a3fb5',14);fRect(-330,-70,660,150,'#7d4fd0',10);
  txtC('ACORDES',0,-22,'900 64px Oswald','#ffd23f');txtC('E TECLAS',0,46,'900 54px Oswald','#fff');
  txtC('♪',-270,10,'900 60px Inter','#ffd23f');txtC('♫',270,10,'900 60px Inter','#ffd23f');ctx.restore();
  for(let j=0;j<9;j++){const lx=-320+j*80,ly=92+Math.sin(j*1.3)*8;const on=.6+.4*Math.sin((t||0)*4+j);fCirc(lx,ly,8,['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);glow(lx,ly,34,'rgba(255,230,150,A)',.35*on)}
  ctx.restore()}
// pedestal de microfone. x = base, chao = piso, h = altura do microfone
function e7Mic(x,chao,s,h,o){o=o||{};ctx.save();ctx.translate(x,chao);ctx.scale(s,s);ctx.strokeStyle='#1a1a1e';ctx.lineWidth=9;
  ctx.beginPath();ctx.moveTo(-60,0);ctx.lineTo(60,0);ctx.moveTo(0,0);ctx.lineTo(0,-h);ctx.stroke();
  ctx.save();ctx.translate(0,-h);ctx.rotate(o.rot==null?-.35:o.rot);fRect(-18,-60,36,70,'#2a2a30',18);fRect(-20,-66,40,40,'#8a8a94',20);
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=2;for(let j=0;j<3;j++){ctx.beginPath();ctx.moveTo(-18,-58+j*10);ctx.lineTo(18,-58+j*10);ctx.stroke()}ctx.restore();ctx.restore()}
// palco do sarau (vista da plateia). o:{mic:x, dim, banner}
function e7Stage(t,o){o=o||{};fRect(0,0,W,H,'#120d1c');
  fRect(0,1420,W,500,'#3a2418');fRect(0,1420,W,24,'#5e3a22');for(let j=0;j<8;j++)fRect(j*140,1444,4,476,'#2a180e');
  for(const sd of[-1,1]){ctx.fillStyle='#8a1b2c';ctx.beginPath();const x0=sd<0?0:W;ctx.moveTo(x0,0);ctx.lineTo(x0+sd*-230,0);ctx.quadraticCurveTo(x0+sd*-170,800,x0+sd*-100,1420);ctx.lineTo(x0,1420);ctx.fill();
    ctx.strokeStyle='rgba(0,0,0,.25)';ctx.lineWidth=6;for(let j=1;j<4;j++){ctx.beginPath();ctx.moveTo(x0+sd*-j*55,0);ctx.quadraticCurveTo(x0+sd*-j*42,800,x0+sd*-j*25,1420);ctx.stroke()}}
  fRect(0,0,W,110,'#6e1422');
  if(o.banner!==0)e7Banner(540,700,1,1,t);
  const sp=o.spot==null?1:o.spot;if(sp>0){ctx.save();ctx.globalAlpha=sp;const g=ctx.createLinearGradient(0,0,0,1460);g.addColorStop(0,'rgba(255,240,190,.45)');g.addColorStop(1,'rgba(255,240,190,.06)');ctx.fillStyle=g;
    const sx=o.spotX||540;ctx.beginPath();ctx.moveTo(sx-60,0);ctx.lineTo(sx+60,0);ctx.lineTo(sx+330,1470);ctx.lineTo(sx-330,1470);ctx.fill();
    ctx.fillStyle='rgba(255,240,190,.22)';ctx.beginPath();ctx.ellipse(sx,1470,330,50,0,0,7);ctx.fill();ctx.restore()}
  if(o.dim)fRect(0,0,W,H,`rgba(5,3,15,${o.dim})`)}
// plateia: escuro na frente + lanternas de celular (k = quantas acesas 0..1)
function e7Crowd(t,k,o){o=o||{};const g=ctx.createLinearGradient(0,1480,0,H);g.addColorStop(0,'rgba(8,6,16,0)');g.addColorStop(.35,'rgba(8,6,16,.85)');g.addColorStop(1,'rgba(8,6,16,1)');ctx.fillStyle=g;ctx.fillRect(0,1480,W,H-1480);
  const n=o.n||26;for(let j=0;j<n;j++){const r=rng(j*13+5);const q=r();if(q>k)continue;const bx=40+r()*1000,by=1500+r()*120;const sw=Math.sin(t*1.6+j)*18*(o.sway||1);
    ctx.save();ctx.translate(bx+sw,by);ctx.rotate(sw*.01);fRect(-12,-20,24,40,'#22232c',5);glow(0,-14,70+r()*30,'rgba(255,250,220,A)',.45);fCirc(0,-14,7,'#fffbe8');ctx.restore()}}
// fita cassete
function e7Cassette(x,y,s,rot,t){ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s,s);
  fRect(-220,-140,440,280,'#2a2d36',22);fRect(-190,-115,380,120,'#f2c230',10);txtC('O SHOW',0,-82,'700 40px Caveat','#1f2f6b');
  fRect(-150,-40,300,70,'#16161c',30);for(const sd of[-1,1]){ctx.save();ctx.translate(sd*85,-5);ctx.rotate((t||0)*3*sd);fCirc(0,0,30,'#f4f4f4');for(let j=0;j<6;j++){ctx.save();ctx.rotate(j*Math.PI/3);fRect(-4,-30,8,12,'#2a2d36');ctx.restore()}fCirc(0,0,10,'#2a2d36');ctx.restore()}
  fRect(-50,-22,100,34,'#5a3a20',4);ctx.fillStyle='#3a3d46';ctx.beginPath();ctx.moveTo(-140,140);ctx.lineTo(-110,80);ctx.lineTo(110,80);ctx.lineTo(140,140);ctx.fill();
  for(const sd of[-1,1])fCirc(sd*60,110,10,'#16161c');ctx.restore()}
// gotas de suor (nervoso)
function e7Sweat(x,y,s,t){for(let j=0;j<3;j++){const q=(t*1.1+j/3)%1;ctx.save();ctx.globalAlpha=1-q;ctx.fillStyle='#9ad9ff';const px=x+(j-1)*70*s,py=y+q*80*s;
  ctx.beginPath();ctx.moveTo(px,py-16*s);ctx.quadraticCurveTo(px+11*s,py+4*s,px,py+10*s);ctx.quadraticCurveTo(px-11*s,py+4*s,px,py-16*s);ctx.fill();ctx.restore()}}
// ondas de microfonia
function e7Feedback(x,y,t,k){for(let j=0;j<5;j++){const q=(t*1.8+j/5)%1;ctx.save();ctx.globalAlpha=(1-q)*k;ctx.strokeStyle=j%2?'#ff4d6d':'#ffd23f';ctx.lineWidth=12;
  ctx.beginPath();ctx.arc(x,y,60+q*520,0,7);ctx.stroke();ctx.restore()}}
// teaser do EP8: Júlia em silhueta + "?"
function e7Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0b0b1e');tzRays(540,1000,t,'rgba(255,210,63,1)',.06);glow(540,1000,700,'rgba(255,210,63,A)',.22);
  ctx.save();ctx.translate(0,0);ctx.filter='brightness(0)';e5Julia(540,1560,1.35,{t,expr:'feliz'});ctx.restore();ctx.filter='none';
  const pul=1+.06*Math.sin(t*6);ctx.save();ctx.translate(800,820);ctx.scale(pul,pul);fCirc(0,0,110,'#ffd23f');txtC('?',0,14,'900 150px Oswald','#16161c');ctx.restore();ctx.restore()}
