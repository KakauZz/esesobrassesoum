// ===== S4 EP1 — helpers (chefe seu Otávio, balão de pensamento, padaria) =====
const OTA={hood:'#2f3f6e',hoodS:'#27355e',hoodD:'#1f2a4c',hoodL:'#3d5089',hair:'#9a9a9a',hairD:'#7d7d7d',hairM:'#8c8c8c',hairL:'#bdbdbd',
  jean:'#4a4a52',jeanS:'#3e3e46',jeanD:'#33333a',shoe:'#3a2a20',shoeS:'#2e2119',shoeD:'#22180f',skin:'#f0bb92',skinS:'#e0a37a'};
function s4Boss(x,chao,s,o){o=o||{};matheus5(x,chao,s,Object.assign({pal:OTA,top:'sweater',hair:'short',glasses:'#2a2a30',beard:.35},o));
  // gola branca + gravata vermelha por cima do suéter
  ctx.save();ctx.translate(x,chao);ctx.scale(s,s);const by=o.lean?0:0;
  const D=o.tieY||395;fPoly([[-36,-D-8],[0,-D+24],[36,-D-8],[24,-D-20],[0,-D+2],[-24,-D-20]],'#f4f4f4');
  fPoly([[-11,-D+14],[11,-D+14],[15,-D+110],[0,-D+128],[-15,-D+110]],'#c8323c');fPoly([[-11,-D+2],[11,-D+2],[8,-D+16],[-8,-D+16]],'#a8262f');ctx.restore()}
// balão de pensamento (nuvem branca + bolinhas apontando pra cabeça em hx,hy)
function s4Think(x,y,s,lines,k,hx,hy,o){if(k<=0)return;o=o||{};ctx.save();
  const q=easeBack(Math.min(1,k));ctx.globalAlpha=Math.min(1,k*2.5);
  if(hx!=null){for(let i=0;i<3;i++){const f=(i+1)/4;const bx=lerp(hx,x,f),by=lerp(hy,y,f)+20;const r=(10+i*9)*s*q;fCirc(bx,by,r,'#fff')}}
  ctx.translate(x,y+Math.sin((o.t||0)*2)*6);ctx.scale(s*q,s*q);
  ctx.font='800 40px Inter';const w=Math.max(...lines.map(l=>ctx.measureText(l).width))+90,h=lines.length*50+70;
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.beginPath();ctx.ellipse(8,14,w/2+20,h/2+20,0,0,7);ctx.fill();
  const bumps=Math.max(6,Math.round(w/70));ctx.fillStyle='#fff';
  for(let i=0;i<bumps;i++){const a=i/bumps*Math.PI*2;fCirc(Math.cos(a)*w/2*.92,Math.sin(a)*h/2*.92,Math.min(w,h)*.28,'#fff')}
  ctx.beginPath();ctx.ellipse(0,0,w/2,h/2,0,0,7);ctx.fill();
  ctx.fillStyle=o.col||'#2b2140';ctx.textAlign='center';ctx.textBaseline='middle';lines.forEach((l,i)=>ctx.fillText(l,0,-h/2+60+i*50));
  if(o.tag){ctx.font='900 24px Inter';ctx.fillStyle=o.tagCol||'#6a3fb5';ctx.fillText(o.tag,0,-h/2-58)}
  ctx.restore()}
// ondas de som / zumbido saindo da orelha
function s4Buzz(x,y,t,k,col){if(k<=0)return;ctx.save();ctx.strokeStyle=col||'#7fd3ff';ctx.lineWidth=7;ctx.lineCap='round';
  for(let i=0;i<3;i++){const q=(t*1.6+i/3)%1;ctx.globalAlpha=k*(1-q);ctx.beginPath();ctx.arc(x,y,40+q*120,-.7,.7);ctx.stroke();ctx.beginPath();ctx.arc(x,y,40+q*120,Math.PI-.7,Math.PI+.7);ctx.stroke()}ctx.restore()}
// padaria (vista de frente, por dentro): parede, cardápio, vitrine com pães, balcão
function s4Bakery(t,o){o=o||{};fRect(0,0,W,H,'#f6e2bf');
  for(let y=0;y<1180;y+=90)fRect(0,y,W,4,'rgba(200,150,90,.18)');
  // janela com rua (folhas passando)
  fRect(70,260,330,420,'#c98a4b',18);fRect(90,280,290,380,'#bfe6ff',10);fRect(90,520,290,140,'#d9d2c4');fRect(232,280,6,380,'#c98a4b');
  for(let i=0;i<4;i++){const q=(t*.25+i*.27)%1;const lx=90+q*290,ly=300+((i*97+t*60)%330);if(lx<370){ctx.save();ctx.translate(lx,ly);ctx.rotate(t*3+i);m5ell(0,0,10,5,i%2?'#e08a2e':'#c9a227');ctx.restore()}}
  // quadro de cardápio
  fRect(500,250,460,330,'#2e3b33',14);fRect(512,262,436,306,'#3d4d43',10);
  txtC('PADARIA DO BAIRRO',730,310,'900 34px Inter','#ffd23f');[['PÃO NA CHAPA','4,50'],['PINGADO','5,00'],['PÃO DE QUEIJO','3,00'],['SONHO','6,00']].forEach(([a,b],i)=>{ctx.font='700 28px Inter';ctx.fillStyle='#fff';ctx.textAlign='left';ctx.fillText(a,540,375+i*48);ctx.textAlign='right';ctx.fillText(b,920,375+i*48)});ctx.textAlign='center';
  // prateleira de pães
  fRect(0,700,W,24,'#a8693a');for(let i=0;i<7;i++){const x=80+i*150;m5ell(x,682,58,24,'#d99a4e');m5ell(x-10,674,30,8,'#efc07a')}
  fRect(0,1180,W,H-1180,'#c9a57a');for(let x=0;x<W;x+=120)fRect(x,1180,4,H-1180,'rgba(120,80,40,.25)');
  if(o.counter!==false){fRect(0,o.cy||1350,W,40,'#8a5530');fRect(0,(o.cy||1350)+40,W,H,'#a8693a');fRect(0,(o.cy||1350)+40,W,10,'#7a4826');
    // vitrine
    if(!o.noCase){const cy=o.cy||1350;fRect(560,cy-230,440,230,'rgba(200,235,255,.55)',10);fRect(560,cy-120,440,8,'#e8e8e8');
      for(let i=0;i<4;i++){m5ell(620+i*100,cy-140,34,16,'#e9b864');fCirc(620+i*100,cy-20,22,'#f2d48a')}}}}
// a fila na padaria (vista de lado): chão rolando suave
function s4Queue(t,o){o=o||{};fRect(0,0,W,H,'#f6e2bf');fRect(0,1560,W,H-1560,'#c9a57a');for(let x=-((t*0)%120);x<W;x+=120)fRect(x,1560,4,H-1560,'rgba(120,80,40,.25)');
  fRect(0,1540,W,22,'#a8693a');fRect(0,560,W,24,'#a8693a');for(let i=0;i<7;i++){const x=80+i*150;m5ell(x,542,58,24,'#d99a4e')}
  fRect(640,1100,440,460,'#8a5530');fRect(640,1060,440,44,'#6d4024');fRect(660,900,400,160,'rgba(200,235,255,.6)',8);for(let i=0;i<3;i++)m5ell(730+i*120,1010,34,16,'#e9b864');
  txtC('CAIXA',860,860,'900 40px Inter','#8a5530')}
// celular com a data (tela de bloqueio) — domingo 6/12
function tzLock(u,hh){ctx.fillStyle=lg(-440,440,['#1b2a6b','#3a1f6e','#0e1433']);ctx.fillRect(-210,-440,420,880);
  glow(80,-200,380,'rgba(120,140,255,A)',.35);txtC(hh,0,-250,'700 120px Oswald','#ffffff');txtC('domingo, 6 de dezembro',0,-165,'600 24px Inter','rgba(255,255,255,.8)')}
// abertura: rosto do chefe + balão "VOU DEMITIR ALGUÉM"
function s4Open(t,u,D){ctx.save();const z=lerp(1.0,1.12,easeOut(Math.min(1,u/D)));const sh=Math.max(0,1-u*2.5);ctx.translate(Math.sin(t*80)*sh*18,0);
  fRect(0,0,W,H,'#6a3fb5');tzRays(540,1300,t,'rgba(255,255,255,1)',.08);
  ctx.translate(540,1500);ctx.scale(z,z);ctx.translate(-540,-1500);s4Boss(540,2450,2.2,{t,expr:'desconfiado',blink:tzBlink(t,3)});ctx.restore();
  s4Think(560,760,1.25,['SEGUNDA EU VOU','DEMITIR ALGUÉM...'],seg(u,.15,.45),640,1150,{t});
  tzKicker('IMAGINE...',300,seg(u,.02,.25),'#e0463d');tzTitle('OUVIR O QUE ELE PENSA 😳',430,seg(u,.5,.75),70,'#fff');
  const fl=Math.max(0,1-Math.abs(u-.12)/.07)*.8;if(fl>0){ctx.fillStyle=`rgba(255,255,255,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}}
// teaser do EP2: silhueta + balão
function s4Teaser(t,k){ctx.save();ctx.globalAlpha=k;fRect(0,0,W,H,'#0f1230');tzRays(540,1100,t,'rgba(127,211,255,1)',.06);tzStars(t,11,40);
  ctx.save();ctx.filter='brightness(0)';matheus5(540,1900,1.25,{t,expr:'pensativo',still:1,hair:'bun',top:'sweater'});ctx.restore();
  const q=easeBack(seg(t%4,.2,.6));if(q>0){ctx.save();ctx.translate(780,900+Math.sin(t*2)*10);ctx.scale(q,q);fCirc(0,0,110,'#fff');fCirc(-80,120,26,'#fff');fCirc(-110,170,14,'#fff');txtC('???',0,14,'900 80px Oswald','#6a3fb5');ctx.restore()}
  ctx.restore()}
