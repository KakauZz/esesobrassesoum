const C4=[
 {t:['MIOJO','OU LASANHA?'],a:'MIOJO',b:'LASANHA',bg:['#ffb347','#ff7a33'],p:{expr:'feliz',armR:[150,20,'fist']},s:'"Miojo é vida... mas lasanha!" 🍝'},
 {t:['SÉRIE','OU JOGO?'],a:'SÉRIE',b:'JOGO',bg:['#2a3a3a','#5d7a6a'],p:{expr:'desconfiado',head:8,armL:[10,-20,'open'],armR:[10,-20,'open']},s:'"Série até tarde ou fase nova?" 🎮'},
 {t:['PRAIA','OU SERRA?'],a:'PRAIA',b:'SERRA',bg:['#141a45','#3a1f6e'],p:{expr:'pensativo',head:-12,armR:[24,-145,'fist']},s:'"Sol na cara ou frio no nariz?" 🏖️'},
 {t:['CAFÉ','OU SUCO?'],a:'CAFÉ',b:'SUCO',bg:['#7a1f2f','#d63a3a'],p:{expr:'assustado',armL:[40,-150,'open'],armR:[40,-150,'open']},s:'"Sem cafeína eu não existo!" ☕'}
];
function CAR4(i){const t=.3;
 if(i===0){cBg('#ffb347','#ff5e8a',1);cPill('ESTE OU AQUELE?',110,'#1b1440');cT(['O MATHEUS','ESCOLHE'],250,120,['#fff','#1b1440']);
   matheus5(540,1190,.8,{expr:'surpreso',t,blink:0,armR:[128,42,'open']});cGround(1194);cArrow();cHandle()}
 else if(i<=4){const o=C4[i-1];cBg(o.bg[0],o.bg[1]);
   cT(o.t,170,96,['#fff','#ffd23f']);
   ctx.save();ctx.fillStyle='#fff';rr(120,360,840,120,40);ctx.fill();ctx.restore();
   ctx.save();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(230,420,46,0,7);ctx.fill();ctx.restore();
   txtC('A',230,432,'900 54px Inter','#1b1440');txtC(o.a,640,420,'900 52px Inter','#1b1440');
   ctx.save();ctx.fillStyle='#fff';rr(120,500,840,120,40);ctx.fill();ctx.restore();
   ctx.save();ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.arc(230,560,46,0,7);ctx.fill();ctx.restore();
   txtC('B',230,572,'900 54px Inter','#1b1440');txtC(o.b,640,560,'900 52px Inter','#1b1440');
   matheus5(540,1150,.8,Object.assign({t,blink:0},o.p));cGround(1154);
   txtC(o.s,540,1206,'800 36px Inter','#fff');cHandle();
   if(i<4){ctx.save();ctx.fillStyle='#ffd23f';rr(780,40,240,64,32);ctx.fill();ctx.restore();txtC('ARRASTA →',900,72,'900 30px Inter','#1b1440')}}
 else {cBg('#ff7a33','#5b2a9e',1);cT(['SUA VEZ:','A OU B? 👇'],190,120,['#fff','#ffd23f']);
   matheus5(540,1010,.8,{expr:'rindo',t,blink:0,armR:[128,42,'open']});cGround(1014);
   ctx.fillStyle='#ffd23f';rr(300,1100,480,96,48);ctx.fill();txtC('SEGUIR 👉',540,1164,'900 44px Inter','#1b1440');
   txtC('tem mais do Matheus no perfil',540,1250,'800 34px Inter','#fff');cHandle()}
}
