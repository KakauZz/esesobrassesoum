// ===== S3 EP5 — "O rosto da 303" (venceu B no EP4: levar o violão e tocar com a vizinha) — personagens e cenários =====
// Júlia DE FRENTE (rosto revelado no EP5): mesmo modelo do Matheus (matheus5) com paleta JPAL, cabelo comprido e fone no pescoço
function e5HairBack(s,t,o){const sw=o.still?0:Math.sin(t*1.35)*4;ctx.fillStyle=JPAL.hairD;ctx.beginPath();
  ctx.moveTo(-104,-560);ctx.quadraticCurveTo(-118,-630,0,-628);ctx.quadraticCurveTo(118,-630,104,-560);
  ctx.quadraticCurveTo(128,-420,118+sw,-318);ctx.quadraticCurveTo(60,-300,0,-306);ctx.quadraticCurveTo(-60,-300,-118+sw,-318);ctx.quadraticCurveTo(-128,-420,-104,-560);ctx.fill()}
function e5HairFront(t,o){const C=JPAL,sw=o.still?0:Math.sin(t*1.35-.6)*3,hd=(o.head||0)*Math.PI/180;
  ctx.save();ctx.translate(0,-402);ctx.rotate(hd+(o.still?0:Math.sin(t*1.35)*1.8)*Math.PI/180);ctx.translate(0,-78);
  // franja lateral + topo liso
  m7blob([[-90,-20,'s'],[-100,-70],[-80,-112],[-36,-134],[20,-136],[70,-118],[98,-80],[96,-30,'s'],[78,-56],[50,-76],[10,-84],[-20,-74],[-46,-50],[-70,-24]],C.hair);
  ctx.strokeStyle=C.hairL;ctx.globalAlpha=.7;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-50,-112);ctx.quadraticCurveTo(-10,-126,30,-120);ctx.stroke();ctx.globalAlpha=1;
  // mechas que caem dos lados do rosto até o ombro
  m7leaf(-86,-50,-104+sw,92,-14,40,C.hair);m7leaf(86,-50,104+sw,92,14,40,C.hair);
  m7leaf(-80,-30,-92+sw,70,-8,16,C.hairM);m7leaf(80,-30,92+sw,70,8,16,C.hairM);
  ctx.restore();
  // fone de ouvido no pescoço (amarelo/preto, igual ao das costas)
  ctx.strokeStyle='#1b1d26';ctx.lineWidth=14;ctx.beginPath();ctx.arc(0,-392,70,.15*Math.PI,.85*Math.PI);ctx.stroke();
  for(const sd of[-1,1]){fRect(sd*70-20,-412,40,56,'#1b1d26',16);fRect(sd*70-13,-405,26,42,'#f2c230',10)}}
function e5Julia(x,y,s,o){o=Object.assign({},o||{});const t=o.t||0;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);e5HairBack(s,t,o);ctx.restore();
  matheus5(x,y,s,Object.assign({pal:Object.assign({},JPAL,{mouth:'#b2475a'}),hair:'short',lashes:1,earrings:1},o));
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);e5HairFront(t,o);ctx.restore()}
// tela de bloqueio com a data do EP5 (segunda 30/11; 00:01 = terça 1/12)
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'terça, 1 de dezembro':'segunda, 30 de novembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
eval(e2Placar.toString().replace('function e2Placar','function e5Placar_').replace('RESULTADO DO EP. 1','RESULTADO DO EP. 4')
  .replace("['A','AAAA','A!!','vai na A','B','A','A 👀','AAA','A A A','b','não abre! A','A']","['B','BBBB','B!!','vai na B','A','B','B 👀','BBB','B B B','b','toca com ela! B','B']")
  .replace('rgba(30,150,80,.97)','rgba(214,60,70,.97)').replace("'VENCEU A'","'VENCEU B'").replace("'NÃO ABRIU A PORTA',0,60,'900 64px Inter'","'TOCAR COM A VIZINHA',0,60,'900 58px Inter'"));
function e5Placar(u,w){e5Placar_(u,w)}
// violão nas costas (Matheus de lado, olhando pra direita): desenhar ANTES do corpo
function e5GuitarBack(x,chao,s,t,walk){ctx.save();ctx.translate(x-34*s,chao-420*s+(walk==null?0:Math.abs(Math.cos(walk))*-8*s));ctx.rotate(-.35);e4Guitar(0,0,.36*s,0);ctx.restore()}
// violão nas costas visto de trás (Matheus de costas): desenhar DEPOIS do corpo
function e5GuitarOnBack(x,chao,s){ctx.save();ctx.translate(x,chao-330*s);ctx.rotate(.38);e4Guitar(0,0,.34*s,0);
  ctx.restore();ctx.strokeStyle='#3a2418';ctx.lineWidth=12*s;ctx.beginPath();ctx.moveTo(x-60*s,chao-560*s);ctx.lineTo(x+70*s,chao-300*s);ctx.stroke()}
// texto de letra tremida (a mesma da etiqueta)
function e5Tremble(str,x,y,size,t,col){ctx.save();ctx.font=`700 ${size}px Caveat`;ctx.fillStyle=col||'#1f2f6b';ctx.textBaseline='alphabetic';ctx.textAlign='left';
  let w=0;const ws=[...str].map(c=>ctx.measureText(c).width);const tot=ws.reduce((a,b)=>a+b,0);let xx=x-tot/2;
  [...str].forEach((c,j)=>{ctx.save();ctx.translate(xx+Math.sin(j*5+t*40)*size*.03,y+Math.cos(j*3+t*33)*size*.045);ctx.rotate(Math.sin(j*2.3)*.12);ctx.fillText(c,0,0);ctx.restore();xx+=ws[j]});ctx.restore()}
// porta 303 de frente, vista do corredor. o:{open 0..1, inside(), light}
function e5DoorFront(t,o){o=o||{};fRect(0,0,W,H,'#d9c9a0');fRect(0,1180,W,22,'#b7a679');fRect(0,1600,W,H-1600,'#8c7553');fRect(0,1592,W,16,'#6b5a3c');
  ctx.fillStyle='#7e6849';for(let k=-3;k<4;k++){ctx.beginPath();ctx.moveTo(540+k*90,1608);ctx.lineTo(540+k*420,H);ctx.lineTo(540+k*420+8,H);ctx.lineTo(540+k*90+3,1608);ctx.fill()}
  fRect(480,120,120,30,'#efe6cf',8);glow(540,150,380,'rgba(255,240,200,A)',.35);
  fRect(270,500,540,1100,'#6b5a3c');
  ctx.save();ctx.beginPath();ctx.rect(290,520,500,1080);ctx.clip();
  // dentro da 303 (aparece quando a porta abre)
  fRect(290,520,500,1080,'#e9d8f0');fRect(290,1480,500,120,'#9a7fb0');glow(540,800,520,'rgba(255,220,140,A)',.55);
  for(let j=0;j<7;j++){const lx=310+j*75,ly=600+Math.sin(j*.9)*26;fCirc(lx,ly,9,['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);glow(lx,ly,40,'rgba(255,230,150,A)',.4)}
  fRect(640,700,120,160,'#f2c230',8);txtC('♫',700,790,'900 64px Inter','#6a3fb5');
  if(o.inside)o.inside();
  const op=clamp(o.open||0),dw=500*(1-op*.86);
  if(op<1||true){ctx.fillStyle=op>0?'#5e4430':'#7a5a3a';fRect(290,520,dw,1080,op>0?'#6e5034':'#7a5a3a');
    if(dw>200){fRect(290+dw*.12,600,dw*.76,420,'rgba(0,0,0,.07)',8);fRect(290+dw*.12,1080,dw*.76,440,'rgba(0,0,0,.07)',8);fCirc(290+dw-46,1080,16,'#d8b35a')}}
  ctx.restore();
  // luz por baixo da porta
  if(o.light&&op===0)glow(540,1600,320,'rgba(255,220,130,A)',o.light);
  fRect(480,400,120,56,'#d8b35a',8);txtC('303',540,430,'900 40px Inter','#3a2418');
  fRect(400,1604,280,30,'#5e4a30',8);e3Star(540,1619,13,'#f2c230')}
// maçaneta em close girando + luz por baixo
function e5Knob(t,k){fRect(0,0,W,H,'#7a5a3a');fRect(0,0,W,H,'rgba(0,0,0,.08)');fRect(80,200,920,560,'rgba(0,0,0,.07)',20);fRect(80,880,920,700,'rgba(0,0,0,.07)',20);
  fRect(0,1540,W,30,'#3a2418');glow(540,1560,600,'rgba(255,220,130,A)',.5+.2*Math.sin(t*6));
  ctx.save();ctx.translate(540,1050);fCirc(0,0,150,'#b8902f');fCirc(0,0,128,'#d8b35a');ctx.rotate(-easeOut(clamp(k))*.9);fRect(-30,-30,330,60,'#c9a040',30);fRect(-30,-30,330,22,'#e8c860',16);fCirc(0,0,60,'#e8c860');ctx.restore()}
// casa da Júlia (303): parede lilás, teclado, discos, varal de luzinhas, estante, janela
function e5Room(t,o){o=o||{};fRect(0,0,W,H,'#e9d8f0');fRect(0,1500,W,H-1500,'#9a7fb0');fRect(0,1492,W,14,'#7d639a');ctx.fillStyle='rgba(0,0,0,.05)';for(let x=0;x<W;x+=150)ctx.fillRect(x,1506,5,H-1506);
  // janela (noite caindo, chuva fina = detalhe de ambiente)
  fRect(70,330,300,380,'#6b4a8a',10);ctx.save();rr(90,350,260,340,6);ctx.clip();ctx.fillStyle=lg(350,690,['#1b2160','#3c3a8a']);ctx.fillRect(90,350,260,340);tzStars(t,11,14);
  ctx.strokeStyle='rgba(200,220,255,.45)';ctx.lineWidth=2;for(let j=0;j<16;j++){const x=90+((j*53+t*60)%300),y=350+((j*97+t*700)%360);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-5,y+22);ctx.stroke()}ctx.restore();fRect(217,350,6,340,'#6b4a8a');
  // varal de luzinhas
  ctx.strokeStyle='#5a4a6a';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,250);ctx.quadraticCurveTo(540,350,1080,250);ctx.stroke();
  for(let j=0;j<12;j++){const x=40+j*92,y=250+Math.sin(Math.PI*x/1080)*100*.95;const on=.6+.4*Math.sin(t*3+j);fCirc(x,y+10,10,['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);glow(x,y+10,46,'rgba(255,230,150,A)',.35*on)}
  // discos na parede
  for(const [x,y,c] of [[470,520,'#e0463d'],[600,470,'#2f6fd6'],[560,640,'#2bb673']]){fCirc(x,y,62,'#16161c');fCirc(x,y,22,c);fCirc(x,y,5,'#eee')}
  // estante (direita)
  fRect(760,620,280,880,'#8a6a48',6);for(const y of[820,1020,1240])fRect(760,y,280,16,'#6b4a2e');
  const bk=['#e0463d','#2f6fd6','#f2c230','#2bb673','#6a3fb5','#ff7a33'];for(let j=0;j<7;j++)fRect(778+j*36,700+(j%2)*10,28,120-(j%2)*10,bk[j%6],3);
  for(let j=0;j<5;j++)fRect(780+j*40,1110,32,130,bk[(j+2)%6],3);fRect(800,1340,200,150,'#f2c230',6);txtC('♫',900,1430,'900 60px Inter','#6a3fb5');
  if(!o.noJar)e5Jar(960,1018,.45,t);
  if(!o.noPaper){ctx.save();ctx.translate(840,985);ctx.rotate(-.05);fRect(-40,-34,90,34,'#fbf6e6',3);fRect(-40,-34,90,4,'#d8d0b8');ctx.restore()}
  // teclado (esquerda)
  if(!o.noKeys){fRect(120,1180,420,26,'#2a2d36',6);fRect(150,1206,14,290,'#2a2d36');fRect(496,1206,14,290,'#2a2d36');fRect(120,1120,420,70,'#16161c',8);
    for(let j=0;j<14;j++)fRect(132+j*29,1134,26,48,'#f4f4f4',3);for(const j of[0,1,3,4,5,7,8,10,11,12])fRect(150+j*29,1134,16,28,'#16161c',2)}}
// pote de palhetas
function e5Jar(x,y,s,t){ctx.save();ctx.translate(x,y);ctx.scale(s,s);
  ctx.fillStyle='rgba(200,230,255,.35)';rr(-150,-260,300,260,30);ctx.fill();fRect(-120,-290,240,40,'#c9a040',10);
  const r=rng(77),cols=['#6a3fb5','#e0463d','#2f6fd6','#2bb673','#ff7a33','#ff7fb0','#16161c'];
  for(let j=0;j<26;j++){const px=-110+r()*220,py=-30-r()*200;ctx.save();ctx.translate(px,py);ctx.rotate(r()*6.28);ctx.fillStyle=cols[j%7];ctx.beginPath();ctx.moveTo(-26,-20);ctx.quadraticCurveTo(0,-34,26,-20);ctx.quadraticCurveTo(24,10,0,32);ctx.quadraticCurveTo(-24,10,-26,-20);ctx.fill();
    if(j%5===0)e3Star(0,-4,10,'#f2c230');ctx.restore()}
  ctx.fillStyle='rgba(255,255,255,.35)';rr(-130,-240,26,200,13);ctx.fill();ctx.strokeStyle='rgba(120,160,200,.7)';ctx.lineWidth=5;rr(-150,-260,300,260,30);ctx.stroke();ctx.restore()}
// mão dela (manga amarela) entregando a palheta pra mão dele (manga laranja)
function e5Give(t,k){fRect(0,0,W,H,'#e9d8f0');glow(540,960,600,'rgba(255,220,140,A)',.35);const q=easeOut(clamp(k));
  // mão dele (esquerda, palma pra cima)
  ctx.strokeStyle='#e8661f';ctx.lineWidth=150;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-200,1260);ctx.lineTo(300,1120);ctx.stroke();ctx.strokeStyle='#ff7a33';ctx.lineWidth=130;ctx.stroke();
  ctx.fillStyle='#f7c49d';ctx.beginPath();ctx.ellipse(420,1100,120,70,-.15,0,7);ctx.fill();for(let j=0;j<4;j++)fRect(470,1030+j*34,110,30,'#f7c49d',15);fRect(380,1010,90,34,'#f0b589',17);
  // mão dela (direita) descendo
  const hx=lerp(1200,640,q),hy=lerp(700,950,q);ctx.strokeStyle='#e0ae1c';ctx.lineWidth=140;ctx.beginPath();ctx.moveTo(1400,hy-260);ctx.lineTo(hx+160,hy-60);ctx.stroke();ctx.strokeStyle='#f2c230';ctx.lineWidth=120;ctx.stroke();
  ctx.fillStyle='#e8b48c';ctx.beginPath();ctx.ellipse(hx+40,hy,90,62,.4,0,7);ctx.fill();fRect(hx-60,hy-18,90,30,'#e8b48c',15);fRect(hx-40,hy+16,80,28,'#d99d76',14);
  e3Pick(k>=1?lerp(hx-70,470,easeOut(clamp((k-1)*2))):hx-70,k>=1?lerp(hy,1040,easeOut(clamp((k-1)*2))):hy,.9,.3)}
// partitura com a melodia (letra tremida no título). k = notas aparecendo
function e5Score(cx,cy,s,k,t,o){o=o||{};ctx.save();ctx.translate(cx,cy);ctx.rotate(o.rot||-.02);ctx.scale(s,s);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-330,-430,680,880,12);ctx.fill();fRect(-340,-440,680,880,'#fbf6e6',8);
  ctx.strokeStyle='rgba(0,0,0,.08)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(-340,0);ctx.lineTo(340,0);ctx.stroke();
  e5Tremble('A nossa música',0,-340,70,t||0,'#1f2f6b');
  const MEL=[2,4,6,5,4,3,2,-1,2,4,6,7,6,4,3,2];let n=Math.floor(clamp(k)*MEL.length*1.05);
  for(let r=0;r<3;r++){const y0=-230+r*200;ctx.strokeStyle='#333';ctx.lineWidth=2.5;for(let l=0;l<5;l++){ctx.beginPath();ctx.moveTo(-290,y0+l*22);ctx.lineTo(290,y0+l*22);ctx.stroke()}
    txtC('𝄞',-262,y0+50,'400 110px serif','#333')}
  for(let j=0;j<MEL.length&&j<n;j++){const r=Math.floor(j/6),i=j%6;if(r>2)break;const y0=-230+r*200,x=-190+i*85,y=y0+88-MEL[j]*11;
    ctx.fillStyle='#16161c';ctx.save();ctx.translate(x,y);ctx.rotate(-.35);ctx.beginPath();ctx.ellipse(0,0,15,11,0,0,7);ctx.fill();ctx.restore();ctx.fillRect(x+12,y-70,4,70)}
  if(o.hi){ctx.strokeStyle='#ff4d6d';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(0,-358,270,70,0,0,7*clamp(o.hi));ctx.stroke()}
  ctx.restore()}
// "plaquinha" de apresentação (igual à do Matheus no EP1)
function e5Tag(x,y,k,a,b,col){if(k<=0)return;ctx.save();ctx.translate(x,y);const z=easeBack(Math.min(1,k));ctx.scale(z,z);fRect(-190,-80,380,160,col||'#f2c230',26);
  txtC(a,0,-26,'900 36px Inter','#16161c');txtC(b,0,30,'900 64px Oswald','#16161c');ctx.restore()}
// teaser do EP6
function e5Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#090b1c');glow(540,1000,560,'rgba(255,200,80,A)',.22+.08*Math.sin(t*3));
  for(const [x,s] of [[360,1],[720,1]]){ctx.fillStyle='#000';ctx.beginPath();ctx.arc(x,830,120,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(x,1300,200,330,0,Math.PI,0);ctx.fill();fRect(x-200,1300,400,360,'#000')}
  ctx.save();ctx.translate(360,1180);ctx.rotate(.5);e4Guitar(0,0,.42,0);ctx.restore();for(let j=0;j<5;j++){const q=(t*.5+j/5)%1;ctx.save();ctx.globalAlpha=k*Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',lerp(400,700,q),980-q*200+Math.sin(q*7)*40,'900 70px Inter','#f2c230');ctx.restore()}
  txtC('?',720,850,'900 150px Oswald','#ffd23f');ctx.restore()}
