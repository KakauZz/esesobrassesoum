// ===== S3 EP10 — "Quem é ele?" (FINAL da T3; venceu A no EP9: esperar a Júlia esfriar) — helpers =====
// placar do EP9 (venceu A: esperou a Júlia esfriar)
eval(e2Placar.toString().replace('function e2Placar','function e10Placar').replace('RESULTADO DO EP. 1','RESULTADO DO EP. 9')
  .replace("['A','AAAA','A!!','vai na A','B','A','A 👀','AAA','A A A','b','não abre! A','A']","['A','AAAA','A!!','espera ela! A','B','A','A 👀','AAA','A A A','b','deixa esfriar A','A']")
  .replace("'NÃO ABRIU A PORTA',0,60,'900 64px Inter'","'ESPEROU A JÚLIA',0,60,'900 64px Inter'"));
// tela de bloqueio: sábado 5/12 e domingo 6/12 (00:0x)
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);
  txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC(hh.startsWith('00:')?'domingo, 6 de dezembro':'sábado, 5 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// Matheus de 70 anos: mesmo modelo, cabelo branco, óculos, barba branca, moletom laranja
const OLD70={hair:'#dcdcdc',hairD:'#b9b9b9',hairM:'#cacaca',hairL:'#f2f2f2'};
function e10Old(x,chao,s,o){o=o||{};matheus5(x,chao,s,Object.assign({pal:OLD70,glasses:'#3a2a20',beard:.75},o))}
// foto antiga (polaroid). o:{back:k (verso com a letra tremida), sil:1 (silhueta escura, sem rosto)}
function e10Photo(x,y,s,rot,t,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);ctx.scale(s*(o.sx==null?1:o.sx),s);
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-300,-360,620,760,10);ctx.fill();fRect(-310,-380,620,760,'#fbf6e6',10);
  if(!o.backSide){ctx.save();ctx.beginPath();ctx.rect(-270,-340,540,560);ctx.clip();
    ctx.fillStyle=lg(-340,220,['#f1c27d','#e59a5b']);ctx.fillRect(-270,-340,540,560);fCirc(150,-220,70,'rgba(255,245,210,.7)');
    if(o.sil){ctx.save();ctx.filter='brightness(0)';e10Old(0,420,.95,{t,expr:'feliz',still:1});ctx.restore();txtC('?',0,-60,'900 200px Oswald','#ffd23f')}
    else{e10Old(-20,430,.95,{t,expr:'feliz',blink:tzBlink(t,5),still:1});ctx.save();ctx.translate(170,60);ctx.rotate(-.5);e4Guitar(0,0,.3,0);ctx.restore()}
    ctx.fillStyle='rgba(120,70,20,.12)';ctx.fillRect(-270,-340,540,560);ctx.restore();
    if(!o.sil)e5Tremble('eu e o violão :)',0,320,58,t,'#1f2f6b')}
  else{ctx.fillStyle='rgba(80,110,170,.18)';for(let yy=-260;yy<330;yy+=90)ctx.fillRect(-260,yy,520,3);
    const L=o.lines||['Sou eu.','Você, com','70 anos.'],tot=L.join('').length;let n=Math.floor(clamp(o.back==null?1:o.back)*tot*1.1);
    L.forEach((l,i)=>{if(n>0)e5Tremble(l.slice(0,n),0,-170+i*130,96,t,'#1f2f6b');n-=l.length});
    fCirc(200,300,46,'#b8322b');fCirc(200,300,36,'#d0453b');txtC('70',200,305,'800 26px Inter','#7a1a15')}
  ctx.restore()}
// foto virando (frente -> verso)
function e10Flip(x,y,s,t,k,o){const a=clamp(k);const sx=Math.abs(Math.cos(a*Math.PI));e10Photo(x,y,s,-.04,t,Object.assign({sx:Math.max(.02,sx),backSide:a>.5},o||{}))}
// carta/bilhete com letra tremida (k = quanto já foi escrito)
function e10Letter(cx,cy,s,t,k,L,o){o=o||{};ctx.save();ctx.translate(cx,cy);ctx.rotate(o.rot==null?-.03:o.rot);ctx.scale(s,s);const h=120*L.length+160;
  ctx.fillStyle='rgba(0,0,0,.35)';rr(-390,-h/2+10,800,h,12);ctx.fill();fRect(-400,-h/2,800,h,'#fbf6e6',10);
  ctx.fillStyle='rgba(80,110,170,.2)';for(let y=-h/2+130;y<h/2-30;y+=120)ctx.fillRect(-350,y,700,3);
  const tot=L.join('').length;let n=Math.floor(clamp(k)*tot*1.1);
  L.forEach((l,i)=>{if(n>0)e5Tremble(l.slice(0,n),0,-h/2+120+i*120,82,t,'#1f2f6b');n-=l.length});
  if(o.sign)e5Tremble('— M., 70',220,h/2-30,56,t,'#b8322b');ctx.restore()}
// cartão de pista (ícone + legenda)
function e10Clue(x,y,s,k,lab,draw,col){if(k<=0)return;ctx.save();ctx.translate(x,y);const z=s*easeBack(Math.min(1,k));ctx.scale(z,z);ctx.rotate(Math.sin(x)*.05);
  ctx.fillStyle='rgba(0,0,0,.3)';rr(-190,-170,390,350,26);ctx.fill();fRect(-200,-180,400,360,'#fff8e6',26);ctx.save();ctx.translate(0,-30);draw();ctx.restore();
  fRect(-170,100,340,60,col||'#e0463d',18);txtC(lab,0,131,'900 34px Inter','#fff');ctx.restore()}
function e10Glasses(s){ctx.save();ctx.scale(s,s);ctx.strokeStyle='#16161c';ctx.lineWidth=14;for(const sx of[-1,1]){ctx.fillStyle='rgba(160,210,255,.45)';ctx.beginPath();ctx.arc(sx*85,0,70,0,7);ctx.fill();ctx.stroke()}
  ctx.beginPath();ctx.moveTo(-15,-8);ctx.quadraticCurveTo(0,-26,15,-8);ctx.stroke();ctx.restore()}
function e10Seal(s){ctx.save();ctx.scale(s,s);fCirc(0,0,90,'#b8322b');fCirc(0,0,72,'#d0453b');txtC('70',0,8,'800 64px Inter','#7a1a15');ctx.restore()}
function e10Counter(s){ctx.save();ctx.scale(s,s);fRect(-150,-60,300,120,'#3a3a46',14);fRect(-120,-42,240,84,'#16161c',8);txtC('070',0,4,'700 70px Oswald','#ffd23f');ctx.restore()}
// estúdio da Rádio Vila (por dentro): vidro do estúdio com o locutor, placa NO AR
function e10Studio(t,o){o=o||{};fRect(0,0,W,H,'#3b2f5e');fRect(0,1500,W,H-1500,'#2a2242');fRect(0,1492,W,14,'#1f1833');
  ctx.fillStyle='rgba(255,255,255,.05)';for(let x=40;x<W;x+=120)for(let y=120;y<1460;y+=120)ctx.fillRect(x,y,70,70);
  // placa NO AR
  const on=Math.sin(t*6)>-.3;fRect(380,210,320,100,'#16161c',18);fRect(392,222,296,76,on?'#e0463d':'#6b1f1b',12);txtC('NO AR',540,262,'900 52px Inter',on?'#fff':'#c98');if(on)glow(540,260,260,'rgba(255,70,60,A)',.35);
  // vidro do estúdio
  fRect(150,380,780,560,'#1a1530',20);ctx.save();ctx.beginPath();ctx.rect(175,405,730,510);ctx.clip();ctx.fillStyle=lg(405,915,['#5b8fd6','#3a5fa8']);ctx.fillRect(175,405,730,510);
  matheus5(560,1010,.85,{t,expr:o.lexpr||'feliz',blink:tzBlink(t,6),talk:o.talk?1:0,pal:{hood:'#2f6fd6',hoodS:'#285fb9',hoodD:'#1f4c97',hoodL:'#4f8cff',hair:'#3a2418',hairD:'#2a1a12',hairM:'#4a3020',hairL:'#5a3a26'}});
  // microfone do locutor
  ctx.strokeStyle='#222';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(380,915);ctx.lineTo(440,800);ctx.lineTo(500,840);ctx.stroke();fRect(488,815,44,70,'#333',16);
  fRect(175,880,730,40,'#2b2b38');ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.moveTo(220,405);ctx.lineTo(330,405);ctx.lineTo(200,915);ctx.lineTo(175,915);ctx.fill();ctx.restore();
  // mesa de som na frente
  fRect(120,1380,840,120,'#4a4a5a',14);for(let j=0;j<10;j++){fRect(170+j*76,1405,40,60,'#2b2b38',8);fRect(180+j*76,1415+((j*37+Math.floor(t*3))%30),20,14,['#ffd23f','#3ddc97','#e0463d'][j%3],4)}}
// celular desligando
function e10PowerOff(u,k){ctx.fillStyle='#070914';ctx.fillRect(0,0,W,H);glow(540,900,700,'rgba(90,110,255,A)',.25*(1-k));
  tzPhone(540,1000,1.25,0,()=>{tzLock(u,'23:59');tzNotif(-30,1,'Você (do futuro)','1 mensagem');
    if(k>0){ctx.fillStyle=`rgba(0,0,0,${clamp(k*1.6).toFixed(2)})`;ctx.fillRect(-210,-440,420,880);
      const q=seg(k,.3,.6);if(q>0){ctx.save();ctx.globalAlpha=q*(1-seg(k,.85,1));ctx.strokeStyle='#fff';ctx.lineWidth=14;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,0,70,-Math.PI/2+.6,-Math.PI/2-.6+Math.PI*2);ctx.stroke();ctx.beginPath();ctx.moveTo(0,-90);ctx.lineTo(0,-20);ctx.stroke();ctx.restore()}}})}
// prédio à noite com UMA janela tocando (303) + notas saindo
function e10Window(t,k){e9Facade(t,0);const wx=640,wy=760;glow(wx+60,wy+70,320,'rgba(255,210,120,A)',.6*k);
  for(let j=0;j<7;j++){const q=(t*.4+j/7)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI)*k;txtC(j%2?'♪':'♫',wx+60+Math.sin(q*6+j)*120,wy-q*520,'900 70px Inter',['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);ctx.restore()}}
// teaser da TEMPORADA 4: pensamentos aparecendo em cima das pessoas
function e10Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0f1230');tzRays(540,1100,t,'rgba(127,211,255,1)',.06);tzStars(t,11,40);
  matheus5(540,1700,.95,{t,expr:'surpreso',blink:tzBlink(t,3)});
  const B=[[230,980,'💭 ...'],[850,940,'💭 !!!'],[540,760,'💭 ???']];
  B.forEach(([x,y,s],i)=>{const q=easeBack(seg(t%4,i*.4,i*.4+.4));if(q<=0)return;ctx.save();ctx.translate(x,y+Math.sin(t*2+i)*10);ctx.scale(q,q);
    fCirc(0,0,110,'#fff');fCirc(-70,120,24,'#fff');fCirc(-100,165,13,'#fff');txtC(s.slice(3),0,14,'900 80px Oswald','#6a3fb5');ctx.restore()});
  ctx.restore()}
