// ===== S3 EP7 — "O sarau" — cenas =====
const R7f={l:['Sobe sim. E grava o show','numa FITA, pra ouvir','quando ficar velho.'],time:'19:31'},
  R7a={l:['Você subiu.','Deu certo... por enquanto.']},R7b={l:['Amanhã ela vai te fazer','uma pergunta.','Diz NÃO.']},ME7={l:['Que pergunta?'],me:1};
const h7=s=>'DIA 7 · '+s;
const HUD7=['','','',h7('19:30'),h7('19:30'),h7('19:31'),h7('19:31'),h7('19:31'),h7('19:32'),h7('19:32'),h7('20:00'),h7('20:00'),h7('20:02'),h7('20:02'),h7('20:02'),h7('20:03'),
  '',h7('20:03'),h7('20:03'),h7('20:04'),h7('20:04'),h7('20:06'),h7('20:07'),'',h7('20:09'),h7('20:30'),h7('20:31'),
  h7('23:59'),h7('23:59'),h7('23:59'),h7('23:59'),h7('23:59'),'','','','',''];
const MX=760,JX=310,SF7=1465,SM=.98;   // posições no palco
function e7Band(t,o){o=o||{};e6JuliaKeys(JX,SF7,.95,t,{play:o.jplay||0,press:o.press,j:Object.assign({expr:o.jexpr||'feliz',blink:tzBlink(t,4)},o.j||{})});
  e4Play(MX,SF7,SM,Object.assign({t,expr:o.mexpr||'feliz',strum:o.strum||0,blink:o.mblink==null?tzBlink(t,2):o.mblink},o.m||{}));
  if(o.mic!==0)e7Mic(MX-150,SF7,SM,430,{rot:.75})}
function e7Open(t,u,D){const M=D*.5;
  ctx.save();const imp=u>M?Math.max(0,1-(u-M)*4):0;ctx.translate(Math.sin(t*90)*imp*22,0);
  if(u<M){const z=lerp(1.0,1.35,easeOut(seg(u,0,M)));ctx.translate(MX,1100);ctx.scale(z,z);ctx.translate(-MX,-1100);
    e7Stage(t,{spotX:MX});e7Band(t,{mexpr:'assustado',jexpr:'feliz'});e7Sweat(MX,SF7-640,1,t);ctx.setTransform(1,0,0,1,0,0);e7Crowd(t,.8)}
  else{fRect(0,0,W,H,'#2a0610');tzRays(540,900,t*1.4,'rgba(255,70,90,1)',.12);glow(540,900,700,'rgba(255,60,80,A)',.4);
    const sl=seg(u,M,M+.3),s=lerp(2.2,1.15,easeOut(sl)),y=lerp(-500,900,easeOut(sl));ctx.save();ctx.translate(540,y);ctx.rotate(lerp(-.4,-.04,easeOut(sl)));
    tzPhone(0,0,s,0,()=>{e2Chat(u,[{l:['Não sobe naquele','palco.'],red:1,k:seg(u,M+.25,M+.5)}]);ctx.fillStyle=`rgba(255,60,90,${(.18*Math.max(0,Math.sin(t*20))).toFixed(2)})`;ctx.fillRect(-210,-440,420,880)});ctx.restore()}
  ctx.restore();
  tzKicker('IMAGINE...',300,seg(u,.05,.35),'#e0463d');
  if(u<M)tzTitle('O PRIMEIRO SHOW 🎤',430,seg(u,.25,.5),92,'#fff');
  else{tzTitle('E O FUTURO',300,seg(u,M+.1,M+.3),96,'#fff');tzTitle('DIZ NÃO! 😳',410,seg(u,M+.2,M+.4),110,'#ffd23f')}
  const fl=Math.max(0,1-Math.abs(u-M)/.07)*.85;if(fl>0){ctx.fillStyle=`rgba(255,240,200,${fl.toFixed(2)})`;ctx.fillRect(0,0,W,H)}
  if(u>M&&u<M+.25)e1Glitch(5,Math.floor(t*30))}
function EP7(t){const L=window.LINES;const st=i=>i===0?0:L[i].a-.12;const en=i=>i<L.length-1?L[i+1].a-.12:L[i].b+3.4;
  let i=0;for(let k=0;k<L.length;k++)if(t>=st(k))i=k;const a=st(i),b=en(i),u=t-a,D=b-a,p=clamp(u/D);const oi=(window.MAPI||[...Array(L.length).keys()])[i];let hud=HUD7[oi];
  const bl=(sd)=>tzBlink(t,sd);const sala=(day)=>{e1Apto(t,{noSofa:1,noTV:1,day});e1SofaF(250,830,1500,1.3,day)};
  ctx.save();
  switch(oi){
  case 0:{e7Open(t,u,D);break}
  case 1:{e7Placar(u,seg(u,D*.48,D*.48+.35));break}
  case 2:{fRect(0,0,W,H,'#2a1846');tzRays(540,1000,t,'rgba(255,210,63,1)',.07);
    const C=['acordes e teclas','"Acordes e Teclas"','acordes e teclas 🎹','"acorde e tecla"'];
    for(let j=0;j<4;j++){const q=seg(p,j*.1,j*.1+.45);if(q<=0||q>=1)continue;const sx=j%2?820:260,sy=1500-j*40;const x=lerp(sx,540,easeOut(q)),y=lerp(sy,1000,easeOut(q));
      ctx.save();ctx.globalAlpha=1-seg(q,.75,1);ctx.translate(x,y);ctx.scale(1-.6*q,1-.6*q);fRect(-230,-50,460,100,'#fff',30);fCirc(-180,0,30,['#111','#c13584'][j%2]);txtC(j%2?'I':'T',-180,2,'900 28px Inter','#fff');
      ctx.font='900 34px Inter';ctx.fillStyle='#6a3fb5';ctx.textAlign='left';ctx.textBaseline='middle';ctx.fillText(C[j],-135,2);ctx.restore()}
    e7Banner(540,1000,1.35,seg(p,.45,.75),t);if(p>.75)tzConfetti(u-D*.75,9,50);
    tzKicker('O NOME VEIO DE VOCÊS',330,seg(u,.05,.3),'#ff7a33');tzTitle('A BANDA TEM NOME!',460,seg(p,.5,.7),88,'#ffd23f');break}
  case 3:{sala(0);const z=lerp(1,1.08,eIO(p));ctx.translate(540,1400);ctx.scale(z,z);ctx.translate(-540,-1400);e4Play(540,1560,1.3,{t,expr:'desconfiado',blink:bl(2)});e1TableFront(t,{phone:1,cup:1});
    ctx.setTransform(1,0,0,1,0,0);{const k=easeBack(seg(u,.1,.4));if(k>0){ctx.save();ctx.translate(880,560);ctx.scale(k,k);fCirc(0,0,105,'#fff');ctx.strokeStyle='#16161c';ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,92,0,7);ctx.stroke();
      ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(0,-70);ctx.moveTo(0,0);ctx.lineTo(Math.cos(t*2)*50,Math.sin(t*2)*50);ctx.stroke();ctx.restore()}}
    tzKicker('QUARTA · 19H30',330,seg(u,.05,.3),'#ff7a33');tzTitle('FALTA MEIA HORA',460,seg(p,.4,.6),92,'#fff');break}
  case 4:{fRect(0,0,W,H,'#ffb27a');tzRays(540,1100,t,'rgba(255,255,255,1)',.06);const sh=Math.sin(t*55)*7;ctx.translate(sh,0);
    const z=lerp(1.05,1.18,eIO(p));ctx.translate(540,1500);ctx.scale(z,z);ctx.translate(-540,-1500);e4Play(540,2250,2.0,{t,expr:'assustado',blink:bl(3),vib:1});ctx.setTransform(1,0,0,1,0,0);
    e7Sweat(540,700,1.6,t);for(const sd of[-1,1]){ctx.save();ctx.strokeStyle='#16161c';ctx.lineWidth=7;for(let j=0;j<3;j++){ctx.beginPath();const x=540+sd*(300+j*22),y=1250+j*30;ctx.moveTo(x,y);ctx.lineTo(x+sd*30,y+Math.sin(t*40+j)*10);ctx.stroke()}ctx.restore()}
    tzTitle('AS MÃOS TREMEM',400,seg(u,.05,.3),96,'#e0463d');break}
  case 5:{sala(0);const J=D*.25;e4Play(540,1560,1.3,{t,expr:u>J?'surpreso':'desconfiado',blink:u>J?0:bl(2)});e1TableFront(t,{phone:1,cup:1,lit:u>J-.2,buzz:u>J-.2});
    if(u>J-.2)glow(530,1460,420,'rgba(120,160,255,A)',.4+.15*Math.sin(t*20));
    if(u>J){tzTitle('19:31',360,seg(u,J,J+.25),130,'#7fd3ff');tzKicker('NÃO É MEIA-NOITE!',500,seg(u,J+.3,J+.6),'#e0463d')}break}
  case 6:{e1PhoneScene(u,()=>{tzLock(u,'19:31');tzNotif(-30,seg(u,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:u<1.2,s:1.25});tzKicker('O MESMO NÚMERO',220,seg(p,.45,.65),'#ff7a33');break}
  case 7:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},R7f)],{typing:u<.15}));
    {const k=seg(p,.55,.75);if(k>0){ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(445,890,120,52,0,0,7*k);ctx.stroke()}}tzKicker('FORA DO HORÁRIO',220,seg(p,.1,.3),'#ff7a33');break}
  case 8:{fRect(0,0,W,H,'#7fd3ff');tzRays(540,900,t,'rgba(255,255,255,1)',.08);matheus5(540,2250,2.0,{t,expr:'desconfiado',blink:bl(5),armR:[24,-145,'fist'],head:6});
    {const k=easeBack(seg(u,.05,.35));if(k>0){ctx.save();ctx.translate(800,620);ctx.scale(k,k);e7Cassette(0,0,.75,.15,t);ctx.restore()}}
    tzTitle('FITA?! 📼',380,seg(u,.05,.3),130,'#16161c');tzKicker('NINGUÉM MAIS USA!',540,seg(p,.4,.6),'#e0463d');break}
  case 9:{fRect(0,0,W,H,'#2b2140');glow(540,1000,620,'rgba(255,220,150,A)',.28);const z=lerp(1,1.1,eIO(p));ctx.save();ctx.translate(540,1000);ctx.scale(z,z);e7Cassette(0,0,1.5,-.05,t);ctx.restore();
    {const k=seg(p,.3,.6);if(k>0){const mx=lerp(900,640,easeOut(k)),my=lerp(1400,1050,easeOut(k));ctx.save();ctx.translate(mx,my);ctx.strokeStyle='#d8b35a';ctx.lineWidth=22;ctx.beginPath();ctx.arc(0,0,120,0,7);ctx.stroke();
      ctx.fillStyle='rgba(200,230,255,.18)';ctx.beginPath();ctx.arc(0,0,110,0,7);ctx.fill();ctx.lineWidth=30;ctx.strokeStyle='#5a3a20';ctx.beginPath();ctx.moveTo(85,85);ctx.lineTo(200,200);ctx.stroke();ctx.restore()}}
    tzTitle('ALGUÉM',300,seg(u,.05,.3),100,'#fff');tzTitle('BEM MAIS VELHO? 👴',410,seg(u,.2,.45),88,'#ffd23f');{const k=easeBack(seg(p,.65,.8));if(k>0){ctx.save();ctx.translate(540,1450);ctx.scale(k,k);fRect(-260,-55,520,110,'#e0463d',30);txtC('GUARDA ESSA PISTA 🔍',0,2,'900 44px Inter','#fff');ctx.restore()}}break}
  case 10:{const z=lerp(1.12,1,eIO(p));ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-1000);e7Stage(t,{spot:.5});e7Mic(MX-150,SF7,SM,430,{rot:.75});ctx.setTransform(1,0,0,1,0,0);e7Crowd(t,1,{n:34});
    tzKicker('QUARTA · 20H',330,seg(u,.05,.3),'#ff7a33');tzTitle('SALÃO LOTADO!',460,seg(p,.3,.55),104,'#fff');break}
  case 11:{fRect(0,0,W,H,'#120d1c');const z=lerp(1.5,1.7,eIO(p));ctx.save();ctx.translate(540,1000);ctx.scale(z,z);ctx.translate(-540,-700);e7Stage(t,{spot:.5});ctx.restore();
    if(p>.3)tzConfetti(u-D*.3,4,40);tzKicker('NO PALCO...',330,seg(u,.05,.3),'#ffd23f');break}
  case 12:{e7Stage(t,{spotX:MX});const q=seg(p,0,.45);
    if(q<1){const x=lerp(1180,MX,eIO(q));const sd=Math.max(.15,Math.sin(Math.PI*clamp(q*1.05)));e6JuliaKeys(JX,SF7,.95,t,{j:{expr:'feliz',blink:bl(4)}});e7Mic(MX-150,SF7,SM,430,{rot:.75});
      ctx.save();ctx.translate(x,0);ctx.scale(-1,1);ctx.translate(-x,0);e5GuitarBack(x,SF7,SM,t,t*6.5);matheusView(x,SF7,SM,'side',{t,walk:t*6.5,stride:sd,expr:'feliz'});ctx.restore()}
    else{const fr=p>.6;e7Band(t,{mexpr:fr?'assustado':'feliz',mblink:fr?0:null})}
    e7Crowd(t,.6);if(p>.6){tzTitle('...E TRAVA. 😳',430,seg(p,.6,.75),110,'#e0463d')}else tzKicker('ELE SOBE NO PALCO',330,seg(u,.05,.3),'#ffd23f');break}
  case 13:{fRect(0,0,W,H,'#3a0a18');const beat=Math.pow(Math.max(0,Math.sin(t*8)),8);glow(540,1100,800,'rgba(255,40,80,A)',.35+.3*beat);
    const z=1+.04*beat;ctx.translate(540,1300);ctx.scale(z,z);ctx.translate(-540,-1300);matheus5(540,2350,2.2,{t,expr:'assustado',blink:0});ctx.setTransform(1,0,0,1,0,0);e7Sweat(540,600,1.6,t);
    {const k=beat;ctx.save();ctx.globalAlpha=.4+.6*k;txtC('TUM',220,1250,'900 110px Oswald','#ff4d6d');txtC('TUM',860,1250,'900 110px Oswald','#ff4d6d');ctx.restore()}
    tzTitle('TODO MUNDO OLHANDO',360,seg(u,.05,.3),84,'#fff');break}
  case 14:{const z=lerp(1,1.55,p*p);ctx.translate(MX,880);ctx.scale(z,z);ctx.translate(-MX,-880);
    e7Stage(t,{spotX:MX});e7Band(t,{mexpr:'assustado',mblink:0});ctx.setTransform(1,0,0,1,0,0);e7Crowd(t,.6);tzKicker('PERTO DO MICROFONE...',330,seg(u,.05,.3),'#ffd23f');break}
  case 15:{const sh=Math.sin(t*90)*18*(1-seg(p,.7,1));ctx.translate(sh,Math.cos(t*70)*sh*.5);e7Stage(t,{spotX:MX});
    e6JuliaKeys(JX,SF7,.95,t,{noHands:1,j:{expr:'assustado',armL:[40,-150,'open'],armR:[40,-150,'open'],blink:0}});e7Mic(MX-150,SF7,SM,430,{rot:.75});e4Play(MX,SF7,SM,{t,expr:'assustado',blink:0,vib:1});
    e7Feedback(MX-40,SF7-500,t,1);ctx.setTransform(1,0,0,1,0,0);e7Crowd(t,.6);
    {const k=easeBack(seg(u,.02,.25));ctx.save();ctx.translate(540,480);ctx.rotate(-.05+Math.sin(t*30)*.03);ctx.scale(k,k);txtC('IIIIIIIII!',0,0,'900 150px Oswald','#ffd23f');ctx.restore()}
    tzKicker('MICROFONIA!',320,seg(u,.2,.45),'#e0463d');break}
  case 16:{e7Stage(t,{spotX:MX,dim:.55});e7Band(t,{mexpr:'envergonhado',jexpr:'surpreso',mblink:0});fRect(0,0,W,H,'rgba(60,0,20,.45)');e7Crowd(t,.3);
    {const k=seg(u,.05,.35);ctx.save();ctx.translate(540,lerp(-400,760,easeOut(k)));ctx.rotate(-.05);tzPhone(0,0,.95,0,()=>{e2Chat(u,[{l:['Não sobe naquele palco.','Foi lá que tudo','deu errado.'],red:1,k:1}])});ctx.restore()}
    tzTitle('ERA ISSO? 😬',1460,seg(p,.45,.6),100,'#ffd23f');break}
  case 17:{e7Stage(t,{spotX:MX});e7Band(t,{mexpr:'envergonhado',m:{talk:1}});e7Crowd(t,.6);
    e1Bubble(560,560,1.45,['Desculpa...','é a nossa','PRIMEIRA VEZ!'],0,seg(u,.15,.45));tzKicker('ELE RESPIRA...',330,seg(u,.02,.2),'#7fd3ff');break}
  case 18:{e7Stage(t,{spotX:MX});e7Band(t,{mexpr:'rindo',jexpr:'rindo'});e7Crowd(t,.8);
    for(let j=0;j<5;j++){const k=easeBack(seg(p,.05+j*.08,.2+j*.08));if(k<=0)continue;const r=rng(j*3+2);ctx.save();ctx.translate(140+j*200,1580-r()*140+Math.sin(t*8+j)*10);ctx.rotate((r()-.5)*.4);ctx.scale(k,k);txtC(j<3?'HA HA!':'👏',0,0,j<3?'900 64px Oswald':'900 80px Inter','#ffd23f');ctx.restore()}
    tzTitle('A PLATEIA RI...',330,seg(u,.05,.3),96,'#fff');tzTitle('E APLAUDE! 👏',440,seg(p,.5,.65),104,'#2bb673');break}
  case 19:{e7Stage(t,{spotX:MX,dim:.25});e7Band(t,{mexpr:'rindo',jexpr:'rindo'});e7Crowd(t,.5);
    const mw=p>.35&&p<.8;e1Cat(150,1585,1.25,1,{t});if(mw){const k=easeBack(seg(p,.35,.45));ctx.save();ctx.translate(290,1290);ctx.scale(k,k);fRect(-120,-55,240,110,'#fff',40);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-60,50);ctx.lineTo(-90,95);ctx.lineTo(-20,50);ctx.fill();txtC('MIAU ♪',0,4,'900 50px Oswald','#e0463d');ctx.restore()}
    tzTitle('ATÉ O GATO! 🐱',380,seg(u,.05,.3),104,'#ffd23f');break}
  case 20:{e7Stage(t,{spotX:540});const go=p>.55;e7Band(t,{jplay:go?1:0,strum:go?1:0,press:go?[(Math.floor(t*4)%7)+3]:[],mexpr:'feliz',jexpr:'feliz',j:go?{}:{talk:1}});e7Crowd(t,.6);
    for(let j=0;j<3;j++){const k=easeBack(seg(p,.05+j*.15,.2+j*.15));if(k>0&&!go){ctx.save();ctx.translate(290+j*250,560);ctx.scale(k,k);fCirc(0,0,95,['#e0463d','#2f6fd6','#2bb673'][j]);txtC(String(j+1),0,8,'900 100px Oswald','#fff');ctx.restore()}}
    if(go){for(let j=0;j<6;j++){const q=(t*.5+j/6)%1;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',240+j*120,1000-q*260,'900 80px Inter','#ffd23f');ctx.restore()}tzTitle('E ELES TOCAM! 🎶',420,seg(p,.55,.7),100,'#fff')}break}
  case 21:{const z=lerp(1.25,1.1,eIO(p));ctx.translate(540,1150);ctx.scale(z,z);ctx.translate(-540,-1150);e7Stage(t,{spotX:540});glow(540,1100,700,'rgba(255,210,120,A)',.25);
    e7Band(t,{jplay:1,strum:1,press:[(Math.floor(t*4)%7)+3],mexpr:'feliz',jexpr:'feliz'});ctx.setTransform(1,0,0,1,0,0);e7Crowd(t,.6);
    for(let j=0;j<8;j++){const q=((t*.35)+j/8)%1;const x=lerp(260,820,q),y=820-Math.sin(q*Math.PI)*240;ctx.save();ctx.globalAlpha=Math.sin(q*Math.PI);txtC(j%2?'♪':'♫',x,y,'900 76px Inter','#ffd23f');ctx.restore()}
    tzTitle('SEM ERRAR ✔',420,seg(p,.3,.5),120,'#2bb673');break}
  case 22:{e7Stage(t,{spotX:540,dim:.45});e7Band(t,{jplay:1,strum:1,press:[(Math.floor(t*4)%7)+3],mexpr:'feliz',jexpr:'feliz'});e7Crowd(t,seg(p,0,.7),{n:44,sway:1.6});
    tzTitle('LANTERNAS ✨',400,seg(p,.3,.5),110,'#fffbe8');break}
  case 23:{fRect(0,0,W,H,'#ff7a33');tzRays(540,900,t,'rgba(255,255,255,1)',.08);e4Play(540,2050,2.1,{t,expr:'desconfiado',blink:bl(2),strum:1});
    tzTitle('E VOCÊ?',380,seg(u,.05,.3),150,'#fff');tzKicker('TERIA CORAGEM DE SUBIR?',560,seg(u,.35,.6),'#16161c');break}
  case 24:{e7Stage(t,{spotX:540});e6JuliaKeys(JX,SF7,.95,t,{noHands:1,j:{expr:'rindo',armL:[150,20,'fist'],armR:[150,20,'fist'],blink:bl(4)}});e7Mic(MX-150,SF7,SM,430,{rot:.75});
    e4Play(MX,SF7,SM,{t,expr:'rindo',blink:bl(2)});e7Crowd(t,1,{n:40,sway:2});tzConfetti(u,12,90);
    for(let j=0;j<4;j++){const k=easeBack(seg(p,.1+j*.1,.25+j*.1));if(k<=0)continue;ctx.save();ctx.translate([90,540,990,540][j],[1250,1220,1250,880][j]+Math.sin(t*9+j)*14);ctx.scale(k,k);txtC('👏',0,0,'900 90px Inter','#fff');ctx.restore()}
    tzTitle('APLAUSO',330,seg(u,.05,.3),120,'#fff');tzTitle('DE PÉ! 🙌',450,seg(u,.2,.45),120,'#ffd23f');break}
  case 25:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.07);for(let j=0;j<9;j++){const lx=60+j*120,ly=170+Math.sin(j*1.1)*20+60;fCirc(lx,ly,10,['#ffd23f','#ff7fb0','#7fd3ff'][j%3]);glow(lx,ly,40,'rgba(255,230,150,A)',.4)}
    const jy=-Math.abs(Math.sin(t*7))*60;e5Julia(700,2000+jy,1.8,{t,expr:'rindo',blink:bl(2),talk:1,armL:[150,20,'fist'],armR:[150,20,'fist']});
    e5GuitarBack(260,2050,1.6,t,null);matheusView(260,2050,1.6,'side',{t,expr:'rindo'});
    e1Bubble(560,560,1.5,['A gente','CONSEGUIU!'],0,seg(u,.05,.35));tzKicker('NA SAÍDA...',330,seg(u,.02,.2),'#6a3fb5');break}
  case 26:{fRect(0,0,W,H,'#e9d8f0');tzRays(540,1000,t,'rgba(255,220,120,1)',.05);const z=lerp(1,1.1,eIO(p));ctx.translate(540,1500);ctx.scale(z,z);ctx.translate(-540,-1500);
    e5Julia(600,2050,1.95,{t,expr:'pensativo',blink:bl(2),talk:1,armR:[24,-145,'fist']});ctx.setTransform(1,0,0,1,0,0);
    e1Bubble(470,560,1.45,['Amanhã eu quero','te PERGUNTAR','uma coisa...'],0,seg(u,.05,.35));if(p>.7)tzTitle('O QUÊ? 👀',330,seg(p,.7,.85),110,'#6a3fb5');break}
  case 27:{if(p<.45){ctx.fillStyle='#07080f';ctx.fillRect(0,0,W,H);const fl=p>.22;const z=1+.06*p;ctx.translate(540,900);ctx.scale(z,z);ctx.translate(-540,-900);
      fRect(140,640,800,480,'#111320',40);txtC(fl?'23:59':'23:58',540,890,'700 300px Oswald','#ff3b3b');glow(540,880,520,'rgba(255,50,50,A)',.35)}
    else{const v=u-D*.45;e1PhoneScene(v,()=>{tzLock(v,'23:59');tzNotif(-30,seg(v,.1,.4),'Você (do futuro)','1 mensagem')},{buzz:v<1.2,s:1.25})}break}
  case 28:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:seg(u,.15,.45)},R7a)],{typing:u<.15}));tzKicker('POR ENQUANTO?!',220,seg(p,.55,.75),'#ff7a33');break}
  case 29:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R7a),Object.assign({k:seg(u,.1,.4)},R7b)]));tzKicker('DIZ NÃO?!',220,seg(p,.6,.75),'#e0463d');break}
  case 30:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R7a),Object.assign({k:1},R7b),Object.assign({k:seg(u,.05,.2),type:seg(u,.05,D*.75)},ME7)],{kb:u<D*.75}));break}
  case 31:{e1PhoneScene(u,()=>e2Chat(u,[Object.assign({k:1},R7a),Object.assign({k:1},R7b),Object.assign({k:1},ME7)],{typing:p<.4&&Math.floor(t*3)%2===0}));
    tzKicker('SEM RESPOSTA',220,seg(p,.4,.6),'#5a6178');if(p>.55)tzTitle('...',1460,seg(p,.55,.7),140,'#fff');break}
  case 32:{ctx.fillStyle=lg(0,H,['#11163a','#1d2350']);ctx.fillRect(0,0,W,H);tzStars(t,7,50);
    e4Play(540,1700,1.2,{t,expr:'pensativo',look:Math.sin(u*3)>0?-1:1,blink:bl(6)});
    e1Bubble(290,470,1.4,['TORCE 📼'],0,seg(u,.05,.3),'19:31');e1Bubble(790,470,1.4,['MEDO'],1,seg(u,.35,.6),'23:59');tzTitle('TORCE × MEDO',740,seg(p,.55,.75),100,'#ffd23f');break}
  case 33: case 34: case 35: case 36:{ctx.fillStyle=lg(0,H,['#0b0f26','#1a1446','#2b0f3a']);ctx.fillRect(0,0,W,H);tzStars(t,8,70);
    const CA=['Dizer NÃO','(obedecer 23:59)'],CB=['Dizer SIM','sem saber a pergunta'];
    if(oi===33){e4Play(320,1640,.95,{t,expr:'desconfiado',blink:bl(7)});e5Julia(780,1640,.95,{t,expr:'feliz',blink:bl(3)});
      {const k=easeBack(seg(u,.3,.6));if(k>0){ctx.save();ctx.translate(780,940);ctx.scale(k,k);fCirc(0,0,80,'#ffd23f');txtC('?',0,10,'900 110px Oswald','#16161c');ctx.restore()}}
      tzTitle('AMANHÃ VEM',360,seg(u,.05,.3),110,'#fff');tzTitle('A PERGUNTA',480,seg(u,.2,.45),110,'#ffd23f');tzKicker('VOCÊ DECIDE',620,seg(u,.4,.6),'#ff7a33')}
    else if(oi<36){e1Choice(oi===34?seg(u,.05,.35):1,'A',CA,'#2bb673',560);e1Choice(oi===35?seg(u,.05,.35):0,'B',CB,'#e0463d',860);
      e4Play(540,1560,.75,{expr:'desconfiado',t,look:oi===34?-1:1,blink:bl(7)});tzKicker('VOCÊ DECIDE',330,.9,'#ff7a33')}
    else{const T0=L[L.length-1].b+.1,ec=seg(t,T0,T0+.4);if(ec<1){ctx.save();ctx.globalAlpha=1-ec;e1Choice(1,'A',CA,'#2bb673',460);e1Choice(1,'B',CB,'#e0463d',740);tzKicker('COMENTA A OU B',260,seg(u,.05,.35),'#ff7a33');ctx.restore()}
      if(ec>0){e7Teaser(t,ec);ctx.save();ctx.globalAlpha=ec;
        tzKicker('AMANHÃ • 18H',300,ec,'#e0463d');tzTitle('QUAL É',420,ec,110,'#fff');tzTitle('A PERGUNTA?',540,ec,110,'#ffd23f');tzKicker('SEGUE PRA VER O EP. 8',1520,ec,'#ff7a33');ctx.restore()}}
    break}
  }
  ctx.restore();ctx.setTransform(1,0,0,1,0,0);
  e1Hud(hud);tzCaption(t)}
