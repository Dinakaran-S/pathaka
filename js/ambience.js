(function(){
'use strict';
var D=document, root=D.documentElement, W=window;
var RM=W.matchMedia('(prefers-reduced-motion: reduce)');
var COARSE=W.matchMedia('(pointer: coarse)').matches;
var LS='pathaka.amb';
var cfg={mode:'full',drone:false};
try{ var s0=JSON.parse(localStorage.getItem(LS)||'null'); if(s0){ if(s0.mode) cfg.mode=s0.mode; } }catch(e){}
function save(){ try{ localStorage.setItem(LS,JSON.stringify({mode:cfg.mode})); }catch(e){} }
function $(s,r){ return (r||D).querySelector(s); }
function rnd(a,b){ return a+Math.random()*(b-a); }
function clamp(v,a,b){ return Math.min(b,Math.max(a,v)); }
var SVGNS='http://www.w3.org/2000/svg';

/* ---------------- scene art ---------------- */
function art(){
  var o=[];
  o.push('<svg class="amb-art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">');
  o.push('<defs>'+
   '<radialGradient id="aSun"><stop offset="0" stop-color="#fffbe6"/><stop offset=".3" stop-color="#ffe08a"/><stop offset=".7" stop-color="#ffa645"/><stop offset="1" stop-color="#ff8a2a" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="aGlow"><stop offset="0" stop-color="#ffc864" stop-opacity=".55"/><stop offset="1" stop-color="#ffc864" stop-opacity="0"/></radialGradient>'+
   '<radialGradient id="aCloud"><stop offset="0" stop-color="#fff0dc" stop-opacity=".6"/><stop offset="1" stop-color="#fff0dc" stop-opacity="0"/></radialGradient>'+
   '<linearGradient id="aFog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc98a" stop-opacity="0"/><stop offset="1" stop-color="#ffc98a" stop-opacity=".32"/></linearGradient>'+
   '</defs>');
  // stars
  var st=''; for(var i=0;i<110;i++){ st+='<circle class="star" cx="'+rnd(0,1600).toFixed(0)+'" cy="'+rnd(0,520).toFixed(0)+'" r="'+rnd(.6,1.8).toFixed(2)+'" fill="#fff6dc" style="animation-delay:'+rnd(0,3).toFixed(2)+'s;animation-duration:'+rnd(2,5).toFixed(1)+'s"/>'; }
  o.push('<g class="ly" data-d=".3"><g class="stars">'+st+'</g></g>');
  // sun mandala
  var rays=''; for(i=0;i<48;i++){ var L=i%2?210:270; rays+='<path d="M-5 -92 L0 -'+L+' L5 -92Z" transform="rotate('+(i*7.5)+')" fill="#ffd27a" opacity="'+(i%2?.35:.55)+'"/>'; }
  var petals=''; for(i=0;i<12;i++){ petals+='<path d="M0 -108 C-26 -140 -26 -178 0 -206 C26 -178 26 -140 0 -108Z" transform="rotate('+(i*30)+')" fill="none" stroke="#ffe3a0" stroke-width="1.3" opacity=".55"/>'; }
  o.push('<g class="ly" data-d=".5"><g transform="translate(800 470)"><g class="sun">'+
    '<circle r="330" fill="url(#aGlow)"/>'+
    '<g class="rays">'+rays+'</g>'+
    '<g class="ring-a">'+petals+'</g>'+
    '<g class="ring-b"><circle r="300" fill="none" stroke="#ffe3a0" stroke-width="1" stroke-dasharray="3 14" opacity=".5"/><circle r="236" fill="none" stroke="#ffe3a0" stroke-width="1.2" stroke-dasharray="1 9" opacity=".45"/></g>'+
    '<circle r="92" fill="url(#aSun)"/></g></g></g>');
  // moon
  o.push('<g class="ly" data-d=".5"><g class="moon"><circle cx="1260" cy="200" r="120" fill="url(#aGlow)"/><path d="M1260 150 A50 50 0 1 0 1260 250 A34 50 0 1 1 1260 150Z" fill="#fff4d2"/></g></g>');
  // clouds
  var cl=''; var ys=[150,240,330,200], dur=[170,230,140,200], del=[-20,-110,-60,-150];
  for(i=0;i<4;i++){ cl+='<g class="cloud" style="animation-duration:'+dur[i]+'s;animation-delay:'+del[i]+'s"><ellipse cx="0" cy="'+ys[i]+'" rx="190" ry="26" fill="url(#aCloud)"/><ellipse cx="90" cy="'+(ys[i]-14)+'" rx="120" ry="22" fill="url(#aCloud)"/><ellipse cx="-80" cy="'+(ys[i]+8)+'" rx="140" ry="18" fill="url(#aCloud)"/></g>'; }
  o.push('<g class="ly" data-d=".8">'+cl+'</g>');
  // far mountains
  o.push('<g class="ly" data-d="1.2"><path class="far" d="M-40 640 L100 560 L230 610 L380 510 L520 600 L650 540 L800 612 L950 528 L1100 600 L1250 516 L1400 592 L1530 540 L1660 590 V1000 H-40Z"/></g>');
  // mid hills + banners + tents
  var fl='';
  function pole(x,y,h,col){ return '<line x1="'+x+'" y1="'+y+'" x2="'+x+'" y2="'+(y-h)+'" stroke="#1a0f08" stroke-width="2.4"/><path class="flag" d="M'+x+' '+(y-h)+' l46 9 l-46 14z" fill="'+col+'" style="animation-delay:'+rnd(0,2).toFixed(2)+'s"/>'; }
  for(i=0;i<5;i++){ fl+=pole(150+i*80+rnd(-10,10),676+rnd(-4,4),rnd(70,120),'#e8c973'); }
  for(i=0;i<5;i++){ fl+=pole(1090+i*84+rnd(-10,10),676+rnd(-4,4),rnd(70,120),'#a3342a'); }
  var tents=''; [90,250,330,1180,1330,1500].forEach(function(x){ tents+='<path d="M'+x+' 700 l24 -30 l24 30Z"/>'; });
  o.push('<g class="ly" data-d="2"><path class="midf" d="M-40 704 C200 650 350 694 520 664 S820 622 1000 672 S1400 640 1660 694 V1000 H-40Z"/><g class="nearf" opacity=".85">'+tents+'</g>'+fl+'<rect x="-40" y="660" width="1700" height="120" fill="url(#aFog)"/></g>');
  // near ground, banyan, chariot
  var spokes=''; for(i=0;i<12;i++){ spokes+='<line x1="0" y1="0" x2="0" y2="-33" transform="rotate('+(i*30)+')"/>'; }
  var roots=''; for(i=0;i<9;i++){ var rx=-70+i*16; roots+='<path class="root nearstroke" d="M'+rx+' -150 q'+rnd(-8,8).toFixed(0)+' 50 '+rnd(-6,6).toFixed(0)+' '+rnd(90,140).toFixed(0)+'" fill="none" stroke-width="2" style="animation-delay:'+rnd(0,3).toFixed(2)+'s"/>'; }
  o.push('<g class="ly" data-d="3.4">'+
    '<path class="nearf" d="M-40 800 C300 774 600 806 900 784 S1400 774 1660 800 V1000 H-40Z"/>'+
    '<g transform="translate(150 806)"><path class="nearf" d="M-14 0 C-12 -60 -22 -110 -30 -150 L30 -150 C22 -110 14 -60 18 0Z"/>'+
      '<g class="nearf"><circle cx="-70" cy="-170" r="62"/><circle cx="-10" cy="-205" r="78"/><circle cx="62" cy="-176" r="64"/><circle cx="-34" cy="-150" r="52"/><circle cx="30" cy="-148" r="50"/></g>'+roots+'</g>'+
    '<g transform="translate(1180 796)">'+
      '<line class="nearstroke" x1="-58" y1="-58" x2="-170" y2="-46" stroke-width="5"/>'+
      '<path class="nearf" d="M-60 -50 L-60 -88 Q-60 -94 -54 -94 L42 -94 Q48 -94 48 -88 L48 -50Z"/>'+
      '<line class="nearstroke" x1="-42" y1="-94" x2="-42" y2="-176" stroke-width="3"/>'+
      '<path class="flag nearf" d="M-42 -176 L-2 -165 L-42 -152Z"/>'+
      '<g class="nearf"><circle cx="-16" cy="-116" r="8"/><path d="M-26 -94 L-22 -110 Q-16 -108 -10 -110 L-6 -94Z"/><circle cx="18" cy="-128" r="8"/><path d="M8 -94 L12 -118 Q18 -116 24 -118 L28 -94Z"/></g>'+
      '<path class="nearstroke" d="M40 -156 Q72 -120 40 -84" fill="none" stroke-width="3"/><line class="nearstroke" x1="40" y1="-156" x2="40" y2="-84" stroke-width=".8"/>'+
      '<g transform="translate(-6 -34)"><g class="wheel nearstroke" fill="none" stroke-width="3"><circle r="34"/><circle r="6"/>'+spokes+'</g><circle r="35" fill="none" stroke="#e8c973" stroke-width="1" opacity=".5"/></g>'+
    '</g>'+
    '</g>');
  // grass
  var gr=''; for(var g=0;g<5;g++){ var b=''; for(i=0;i<30;i++){ var x=g*320+i*10.7+rnd(-3,3), hh=rnd(28,74), dx=rnd(-10,10); b+='<path d="M'+x.toFixed(0)+' 940 Q'+(x+dx/2).toFixed(0)+' '+(900-hh*.6).toFixed(0)+' '+(x+dx).toFixed(0)+' '+(900-hh).toFixed(0)+' Q'+(x+dx/2+3).toFixed(0)+' '+(900-hh*.55).toFixed(0)+' '+(x+5).toFixed(0)+' 940Z"/>'; }
    gr+='<g class="blade nearf" style="animation-delay:'+(g*-.7).toFixed(1)+'s;animation-duration:'+(3+g*.4).toFixed(1)+'s">'+b+'</g>'; }
  o.push('<g class="ly" data-d="4.6">'+gr+'</g>');
  o.push('</svg>');
  return o.join('');
}

/* ---------------- moods ---------------- */
var PAL={
 dark:{
  dawn:{a:'#1d1b3a',b:'#7a3b4f',c:'#e8a15a',far:'#4a2f47',mid:'#2f2038',near:'#170f1c',sy:90,so:1,mo:0,st:.3,hue:0,vig:.55},
  lamp:{a:'#120c10',b:'#2b1810',c:'#6b3a16',far:'#2a1a14',mid:'#1d120d',near:'#0f0a07',sy:200,so:0,mo:0,st:.45,hue:0,vig:.6},
  noon:{a:'#1f3a5a',b:'#4f7f8f',c:'#e3c47a',far:'#3a5568',mid:'#2b4150',near:'#16232c',sy:-150,so:1,mo:0,st:0,hue:-25,vig:.45},
  dusk:{a:'#2a1230',b:'#8a2f3a',c:'#f0833a',far:'#4d2338',mid:'#34182b',near:'#1a0e1a',sy:140,so:1,mo:0,st:.15,hue:15,vig:.55},
  night:{a:'#05060f',b:'#0f1636',c:'#2a2a55',far:'#1a1f3d',mid:'#10142b',near:'#080a18',sy:260,so:0,mo:1,st:1,hue:200,vig:.6}},
 light:{
  dawn:{a:'#f2d6b3',b:'#f0b98f',c:'#fbe3b4',far:'#c99a86',mid:'#a97b6f',near:'#7d5648',sy:90,so:1,mo:0,st:0,hue:0,vig:.18},
  lamp:{a:'#d9c3a0',b:'#c9a878',c:'#b88a52',far:'#a98660',mid:'#8c6a47',near:'#6b4d33',sy:200,so:0,mo:0,st:0,hue:0,vig:.25},
  noon:{a:'#bfe0e8',b:'#e9e1b8',c:'#f8e7b0',far:'#9db4b3',mid:'#7d9694',near:'#546d6c',sy:-150,so:1,mo:0,st:0,hue:-25,vig:.15},
  dusk:{a:'#e7b9a0',b:'#e48f6a',c:'#f5c07a',far:'#b26f5e',mid:'#8e5448',near:'#613a33',sy:140,so:1,mo:0,st:0,hue:15,vig:.2},
  night:{a:'#b9b7e0',b:'#d6a9c0',c:'#f1cfa8',far:'#7f7aa6',mid:'#605b88',near:'#403c66',sy:260,so:0,mo:1,st:.35,hue:200,vig:.2}}
};
var VIEW_MOOD={read:'dawn',scan:'lamp',chars:'noon',time:'dusk',quiz:'night',about:'dawn'};
var FX_W={dawn:{e:8,f:6,m:22},lamp:{e:26,f:0,m:16},noon:{e:2,f:10,m:28},dusk:{e:14,f:12,m:18},night:{e:10,f:26,m:6}};
var mood='dawn';
var lightMq=W.matchMedia('(prefers-color-scheme: light)');
function isLight(){ var t=root.getAttribute('data-theme'); return t?t==='light':lightMq.matches; }

/* ---------------- DOM ---------------- */
var amb=D.createElement('div'); amb.id='amb'; amb.setAttribute('aria-hidden','true');
amb.innerHTML=art()+
  '<canvas id="ambFx"></canvas><div class="amb-grain"></div><div class="amb-vig"></div>';
D.body.insertBefore(amb,D.body.firstChild);
var topc=D.createElement('canvas'); topc.id='ambTop'; topc.setAttribute('aria-hidden','true'); D.body.appendChild(topc);
var lamp=D.createElement('div'); lamp.id='ambLamp'; D.body.appendChild(lamp);
var fx=$('#ambFx'), fctx=fx.getContext('2d'), tctx=topc.getContext('2d');
var layers=[].slice.call(amb.querySelectorAll('.ly'));

function applyMood(m){
  mood=m; var p=PAL[isLight()?'light':'dark'][m];
  var st=amb.style;
  st.setProperty('--sky-a',p.a); st.setProperty('--sky-b',p.b); st.setProperty('--sky-c',p.c);
  st.setProperty('--far',p.far); st.setProperty('--mid',p.mid); st.setProperty('--near',p.near);
  st.setProperty('--sun-y',p.sy); st.setProperty('--sun-o',p.so); st.setProperty('--moon-o',p.mo);
  st.setProperty('--star-o',p.st); st.setProperty('--mist-hue',p.hue); st.setProperty('--vig',p.vig);
}
function moodFromHash(){
  var v=(location.hash||'#/read/0').replace(/^#\/?/,'').split('/')[0];
  return VIEW_MOOD[v]||'dawn';
}

/* ---------------- state / loop ---------------- */
var Wd=0,Ht=0,DPR=1;
function resize(){
  DPR=Math.min(W.devicePixelRatio||1,1.5); Wd=W.innerWidth; Ht=W.innerHeight;
  [fx,topc].forEach(function(c){ c.width=Math.round(Wd*DPR); c.height=Math.round(Ht*DPR); });
  fctx.setTransform(DPR,0,0,DPR,0,0); tctx.setTransform(DPR,0,0,DPR,0,0);
}
resize(); W.addEventListener('resize',resize);

var mx=0,my=0,tmx=0,tmy=0,sy=0,lx=-999,ly=-999,tlx=-999,tly=-999;
W.addEventListener('pointermove',function(e){
  tmx=(e.clientX/Wd-.5)*2; tmy=(e.clientY/Ht-.5)*2;
  if(e.pointerType==='mouse'){ tlx=e.clientX; tly=e.clientY; lamp.classList.toggle('on',cfg.mode==='full'&&!RM.matches); }
},{passive:true});
D.addEventListener('pointerleave',function(){ lamp.classList.remove('on'); });
W.addEventListener('scroll',function(){ sy=clamp(W.scrollY/Math.max(1,Ht),0,2); },{passive:true});

var emb=[],fly=[],mote=[],arrows=[],flocks=[],shooters=[],petals=[],sparks=[];
var tArrow=6,tBird=8,tShoot=4,running=false,last=0,clock=0;
var scale=function(){ return (COARSE||Wd<700)?.55:1; };

function spawnEmber(init){ emb.push({x:rnd(0,Wd),y:init?rnd(0,Ht):Ht+10,vx:rnd(-8,8),vy:-rnd(14,40),r:rnd(.8,2.4),a:rnd(.4,.9),ph:rnd(0,6.28)}); }
function spawnFly(){ fly.push({x:rnd(0,Wd),y:rnd(Ht*.45,Ht),ph:rnd(0,6.28),sp:rnd(.4,1.1),r:rnd(1.2,2.4),bl:rnd(.6,1.6)}); }
function spawnMote(){ mote.push({x:rnd(0,Wd),y:rnd(0,Ht),vx:rnd(4,14),vy:rnd(-3,3),r:rnd(.5,1.4),a:rnd(.15,.4)}); }
function spawnPetal(init){ petals.push({x:rnd(0,Wd),y:init?rnd(-20,Ht):-20,vy:rnd(18,36),sw:rnd(.6,1.4),ph:rnd(0,6.28),r:rnd(4,7),rot:rnd(0,6.28),vr:rnd(-1,1),hue:Math.random()<.6?'#f4b9c4':'#f7d889'}); }
function volley(){
  var n=Math.round(rnd(3,6)), ltr=Math.random()<.5;
  for(var i=0;i<n;i++){
    var x0=ltr?rnd(-80,Wd*.2):rnd(Wd*.8,Wd+80), x1=ltr?rnd(Wd*.7,Wd+100):rnd(-100,Wd*.3);
    arrows.push({t0:clock+i*.14+rnd(0,.08),dur:rnd(1.5,2.2),x0:x0,y0:rnd(Ht*.55,Ht*.8),x1:x1,y1:rnd(Ht*.5,Ht*.8),h:rnd(Ht*.35,Ht*.6)});
  }
}
function flock(){
  var ltr=Math.random()<.5, y=rnd(Ht*.12,Ht*.38), n=Math.round(rnd(4,7)), arr=[];
  for(var i=0;i<n;i++) arr.push({dx:i*rnd(26,40)*(ltr?-1:1),dy:Math.abs(i-n/2)*rnd(6,12),ph:rnd(0,6)});
  flocks.push({x:ltr?-60:Wd+60,y:y,v:(ltr?1:-1)*rnd(40,70),b:arr});
}
function shoot(){ shooters.push({x:rnd(Wd*.2,Wd),y:rnd(0,Ht*.3),vx:-rnd(380,560),vy:rnd(160,260),life:0,max:rnd(.7,1.1)}); }
function burst(x,y,col,n){
  if(RM.matches||cfg.mode==='off') return;
  for(var i=0;i<(n||30);i++){ var a=rnd(0,6.28), v=rnd(60,260); sparks.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-80,life:0,max:rnd(.7,1.4),r:rnd(1.5,3.2),c:col||'#ffd978',conf:false}); }
}
function confetti(){
  if(RM.matches||cfg.mode==='off') return;
  var cols=['#f4b9c4','#f7d889','#ffffff','#e8a15a','#c7e0a8'];
  for(var i=0;i<90;i++){ sparks.push({x:rnd(0,Wd),y:rnd(-60,-5),vx:rnd(-40,40),vy:rnd(60,160),life:0,max:rnd(2.2,3.6),r:rnd(3,6),c:cols[i%cols.length],conf:true,rot:rnd(0,6.28),vr:rnd(-6,6)}); }
}

function fill(arr,target,fn){ while(arr.length<target) fn(); if(arr.length>target) arr.length=target; }

function frame(ts){
  if(!running) return;
  var dt=Math.min(.05,((ts||0)-last)/1000); last=ts||0; clock+=dt;
  var full=cfg.mode==='full';
  // parallax
  mx+=(tmx-mx)*.06; my+=(tmy-my)*.06;
  layers.forEach(function(l){ var d=parseFloat(l.getAttribute('data-d'))||1; l.style.transform='translate3d('+(mx*d*-9).toFixed(2)+'px,'+((my*d*-5)+(sy*d*-16)).toFixed(2)+'px,0)'; });
  if(full){ lx+=(tlx-lx)*.16; ly+=(tly-ly)*.16; lamp.style.transform='translate3d('+lx.toFixed(1)+'px,'+ly.toFixed(1)+'px,0)'; }
  // targets
  var w=FX_W[mood]||FX_W.dawn, sc=scale()*(full?1:.45), lt=isLight()?.5:1;
  fill(emb,Math.round(w.e*sc*lt),function(){spawnEmber(false)});
  fill(fly,Math.round(w.f*sc*lt),spawnFly);
  fill(mote,Math.round(w.m*sc),spawnMote);
  fill(petals,full?(COARSE?4:9):(cfg.mode==='calm'?3:0),function(){spawnPetal(false)});
  fctx.clearRect(0,0,Wd,Ht); tctx.clearRect(0,0,Wd,Ht);
  fctx.globalCompositeOperation='lighter';
  var i,p;
  for(i=0;i<emb.length;i++){ p=emb[i]; p.x+=(p.vx+Math.sin(clock*1.3+p.ph)*10)*dt; p.y+=p.vy*dt;
    if(p.y<-10){ p.y=Ht+10; p.x=rnd(0,Wd); }
    var fl=.55+.45*Math.sin(clock*5+p.ph);
    fctx.fillStyle='rgba(255,150,50,'+(p.a*fl*.18).toFixed(3)+')'; fctx.beginPath(); fctx.arc(p.x,p.y,p.r*4,0,6.283); fctx.fill();
    fctx.fillStyle='rgba(255,214,130,'+(p.a*fl).toFixed(3)+')'; fctx.beginPath(); fctx.arc(p.x,p.y,p.r,0,6.283); fctx.fill(); }
  for(i=0;i<fly.length;i++){ p=fly[i]; p.ph+=dt*p.sp; p.x+=Math.cos(p.ph*1.7)*18*dt; p.y+=Math.sin(p.ph*1.1)*14*dt;
    if(p.x<-20)p.x=Wd+20; if(p.x>Wd+20)p.x=-20; if(p.y<Ht*.3)p.y=Ht*.3; if(p.y>Ht+10)p.y=Ht*.5;
    var b=Math.pow((Math.sin(clock*p.bl+p.ph*3)+1)/2,2);
    fctx.fillStyle='rgba(200,255,140,'+(b*.2).toFixed(3)+')'; fctx.beginPath(); fctx.arc(p.x,p.y,p.r*5,0,6.283); fctx.fill();
    fctx.fillStyle='rgba(235,255,170,'+(b*.95).toFixed(3)+')'; fctx.beginPath(); fctx.arc(p.x,p.y,p.r,0,6.283); fctx.fill(); }
  for(i=0;i<mote.length;i++){ p=mote[i]; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.x>Wd+5){p.x=-5;p.y=rnd(0,Ht);} if(p.y<-5)p.y=Ht; if(p.y>Ht+5)p.y=0;
    fctx.fillStyle='rgba(255,236,200,'+p.a.toFixed(3)+')'; fctx.beginPath(); fctx.arc(p.x,p.y,p.r,0,6.283); fctx.fill(); }
  fctx.globalCompositeOperation='source-over';
  // events (full only)
  if(full){
    tArrow-=dt; if(tArrow<=0){ volley(); tArrow=rnd(11,20); }
    tBird-=dt; if(tBird<=0){ if(mood!=='night'&&mood!=='lamp') flock(); tBird=rnd(14,26); }
    tShoot-=dt; if(tShoot<=0){ if(mood==='night') shoot(); tShoot=rnd(5,10); }
  }
  for(i=arrows.length-1;i>=0;i--){ var A=arrows[i], t=(clock-A.t0)/A.dur; if(t<0) continue; if(t>1.02){ arrows.splice(i,1); continue; }
    var pt=function(u){ return {x:A.x0+(A.x1-A.x0)*u,y:A.y0+(A.y1-A.y0)*u-4*A.h*u*(1-u)}; };
    var head=pt(Math.min(1,t)), tail;
    fctx.lineCap='round';
    for(var k=0;k<14;k++){ var u0=t-k*.012, u1=t-(k+1)*.012; if(u1<0) break; var a0=pt(u0), a1=pt(u1);
      fctx.strokeStyle='rgba(255,226,150,'+(.55*(1-k/14)).toFixed(3)+')'; fctx.lineWidth=2.2*(1-k/18); fctx.beginPath(); fctx.moveTo(a0.x,a0.y); fctx.lineTo(a1.x,a1.y); fctx.stroke(); }
    var pb=pt(Math.max(0,t-.02)), ang=Math.atan2(head.y-pb.y,head.x-pb.x);
    fctx.save(); fctx.translate(head.x,head.y); fctx.rotate(ang); fctx.fillStyle='#fff1c4'; fctx.beginPath(); fctx.moveTo(7,0); fctx.lineTo(-3,-3); fctx.lineTo(-3,3); fctx.closePath(); fctx.fill(); fctx.restore(); }
  for(i=flocks.length-1;i>=0;i--){ var F=flocks[i]; F.x+=F.v*dt; if(F.x<-120||F.x>Wd+120){ flocks.splice(i,1); continue; }
    fctx.strokeStyle=isLight()?'rgba(70,40,30,.7)':'rgba(20,10,10,.65)'; fctx.lineWidth=1.6; fctx.lineCap='round';
    F.b.forEach(function(bd){ var x=F.x+bd.dx, y=F.y+bd.dy+Math.sin(clock*.8+bd.ph)*6, fl=Math.sin(clock*9+bd.ph)*5;
      fctx.beginPath(); fctx.moveTo(x-9,y-fl); fctx.quadraticCurveTo(x-4,y-5+fl*.4,x,y); fctx.quadraticCurveTo(x+4,y-5+fl*.4,x+9,y-fl); fctx.stroke(); }); }
  for(i=shooters.length-1;i>=0;i--){ var S=shooters[i]; S.life+=dt; S.x+=S.vx*dt; S.y+=S.vy*dt; if(S.life>S.max){ shooters.splice(i,1); continue; }
    var al=1-S.life/S.max, g=fctx.createLinearGradient(S.x,S.y,S.x-S.vx*.14,S.y-S.vy*.14);
    g.addColorStop(0,'rgba(255,250,225,'+al.toFixed(3)+')'); g.addColorStop(1,'rgba(255,250,225,0)');
    fctx.strokeStyle=g; fctx.lineWidth=2; fctx.beginPath(); fctx.moveTo(S.x,S.y); fctx.lineTo(S.x-S.vx*.14,S.y-S.vy*.14); fctx.stroke(); }
  // top layer: petals + sparks
  for(i=0;i<petals.length;i++){ p=petals[i]; p.y+=p.vy*dt; p.x+=Math.sin(clock*p.sw+p.ph)*26*dt; p.rot+=p.vr*dt;
    if(p.y>Ht+20){ p.y=-20; p.x=rnd(0,Wd); }
    tctx.save(); tctx.translate(p.x,p.y); tctx.rotate(p.rot); tctx.globalAlpha=.5; tctx.fillStyle=p.hue; tctx.beginPath(); tctx.ellipse(0,0,p.r,p.r*.55,0,0,6.283); tctx.fill(); tctx.restore(); }
  for(i=sparks.length-1;i>=0;i--){ p=sparks[i]; p.life+=dt; if(p.life>p.max||p.y>Ht+30){ sparks.splice(i,1); continue; }
    p.vy+=(p.conf?40:300)*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; var al2=1-p.life/p.max;
    tctx.globalAlpha=clamp(al2,0,1); tctx.fillStyle=p.c;
    if(p.conf){ p.rot+=p.vr*dt; tctx.save(); tctx.translate(p.x,p.y); tctx.rotate(p.rot); tctx.fillRect(-p.r,-p.r*.5,p.r*2,p.r); tctx.restore(); }
    else { tctx.beginPath(); tctx.arc(p.x,p.y,p.r*al2+.4,0,6.283); tctx.fill(); } }
  tctx.globalAlpha=1;
  requestAnimationFrame(frame);
}
function startLoop(){ if(running||RM.matches||cfg.mode==='off'||D.hidden) return; running=true; last=performance.now(); requestAnimationFrame(frame); }
function stopLoop(){ running=false; }
D.addEventListener('visibilitychange',function(){ if(D.hidden){ stopLoop(); } else { startLoop(); playMist(); } });

function playMist(){}

/* ---------------- mode ---------------- */
function setMode(m){
  cfg.mode=m; save();
  D.body.classList.toggle('amb-on',m!=='off');
  amb.setAttribute('data-mode',m);
  if(m==='off'){ stopLoop(); lamp.classList.remove('on'); } else { startLoop(); if(RM.matches){ frameStatic(); } }
  if(m==='calm') lamp.classList.remove('on');
  playMist(); updCtl();
}
function frameStatic(){ fctx.clearRect(0,0,Wd,Ht); tctx.clearRect(0,0,Wd,Ht); }

/* ---------------- controls ---------------- */
var T={
 en:{scene:'Scene',full:'Full',calm:'Calm',off:'Off',drone:'Tanpura drone'},
 hi:{scene:'दृश्य',full:'पूर्ण',calm:'शांत',off:'बंद',drone:'तानपुरा'},
 ta:{scene:'காட்சி',full:'முழு',calm:'அமைதி',off:'நிறுத்து',drone:'தம்புரா'},
 te:{scene:'దృశ్యం',full:'పూర్తి',calm:'ప్రశాంతం',off:'ఆఫ్',drone:'తంబుర'}
};
function tr(k){ var l=(root.lang||'en').slice(0,2); return (T[l]||T.en)[k]; }
var ctl=D.createElement('div'); ctl.id='ambCtl'; ctl.setAttribute('role','group');
ctl.innerHTML=
 '<button type="button" id="cScene"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg></button>'+
 '<button type="button" id="cDrone" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 3v13"/><path d="M8 7c-3 3-3 9 1 12 2 1.5 4.5 1.5 6 0 4-3 4-9 1-12"/><path d="M9 19c0-3 1-6 3-8 2 2 3 5 3 8"/></svg></button>'+
 '<span class="ctl-tip" id="cTip" role="status" aria-live="polite"></span>';
D.body.appendChild(ctl);
var tipT=0; function tip(txt){ var t=$('#cTip'); t.textContent=txt; t.classList.add('show'); clearTimeout(tipT); tipT=setTimeout(function(){ t.classList.remove('show'); },1800); }
function updCtl(){
  var s=$('#cScene'), d=$('#cDrone');
  s.setAttribute('aria-label',tr('scene')+': '+tr(cfg.mode)); s.title=tr('scene')+': '+tr(cfg.mode);
  d.setAttribute('aria-label',tr('drone')); d.title=tr('drone'); d.setAttribute('aria-pressed',String(Drone.on));
}
$('#cScene').addEventListener('click',function(){ var n={full:'calm',calm:'off',off:'full'}[cfg.mode]||'full'; setMode(n); tip(tr('scene')+': '+tr(n)); });
$('#cDrone').addEventListener('click',function(){ if(Drone.on) Drone.stop(); else Drone.start(); updCtl(); tip(tr('drone')+': '+(Drone.on?tr('full'):tr('off'))); });
/* tanpura drone (WebAudio, off by default) */
var Drone={ctx:null,master:null,on:false,timer:0,
  start:function(){
    var AC=W.AudioContext||W.webkitAudioContext; if(!AC) return;
    if(!this.ctx){
      var c=this.ctx=new AC(); this.master=c.createGain(); this.master.gain.value=0;
      var lp=c.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1500;
      var dl=c.createDelay(1); dl.delayTime.value=.37; var fb=c.createGain(); fb.gain.value=.42; var wet=c.createGain(); wet.gain.value=.5;
      this.master.connect(lp); lp.connect(c.destination); lp.connect(dl); dl.connect(fb); fb.connect(dl); dl.connect(wet); wet.connect(c.destination);
    }
    this.ctx.resume(); var t=this.ctx.currentTime; this.master.gain.cancelScheduledValues(t); this.master.gain.setValueAtTime(this.master.gain.value,t); this.master.gain.linearRampToValueAtTime(.5,t+2.5);
    this.on=true; this.loop();
  },
  pluck:function(f,when){
    var c=this.ctx, g=c.createGain(); g.gain.setValueAtTime(0,when); g.gain.linearRampToValueAtTime(.16,when+.012); g.gain.exponentialRampToValueAtTime(.0008,when+5.5); g.connect(this.master);
    for(var i=0;i<5;i++){ var o=c.createOscillator(); o.type=i?'sine':'sawtooth'; o.frequency.value=f*(i+1)*(1+(Math.random()-.5)*.0016);
      var og=c.createGain(); og.gain.value=i?.5/(i+1):.35; o.connect(og); og.connect(g); o.start(when); o.stop(when+5.8); }
  },
  loop:function(){
    if(!this.on) return; var me=this, c=this.ctx, t=c.currentTime+.05, Sa=146.83;
    [Sa*.75,Sa,Sa,Sa*.5].forEach(function(f,i){ me.pluck(f,t+i*1.25); });
    this.timer=setTimeout(function(){ me.loop(); },6200);
  },
  stop:function(){
    this.on=false; clearTimeout(this.timer); if(!this.ctx) return; var c=this.ctx, t=c.currentTime;
    this.master.gain.cancelScheduledValues(t); this.master.gain.setValueAtTime(this.master.gain.value,t); this.master.gain.linearRampToValueAtTime(0,t+1.2);
    setTimeout(function(){ if(!Drone.on) try{ c.suspend(); }catch(e){} },1500);
  }
};

/* ---------------- route + content hooks ---------------- */
var app=$('#app'), host=$('#readerHost'), lastKey=null, turnT=0, okSeen=null, scoreSeen=null;
function turn(){
  app.classList.remove('amb-turn'); host.classList.remove('amb-turn'); void app.offsetWidth;
  app.classList.add('amb-turn'); host.classList.add('amb-turn');
  clearTimeout(turnT); turnT=setTimeout(function(){ app.classList.remove('amb-turn'); host.classList.remove('amb-turn'); },2600);
}
function indexItems(){
  ['.char','.tl li','.chip','.opt','.member'].forEach(function(sel){
    [].forEach.call(app.querySelectorAll(sel),function(n,i){ n.style.setProperty('--i',Math.min(i,24)); });
  });
}
function celebrate(){
  var ok=app.querySelector('.opt.ok');
  if(ok&&ok!==okSeen){ okSeen=ok; if(!app.querySelector('.opt.no')){ var r=ok.getBoundingClientRect(); burst(r.left+r.width/2,r.top+r.height/2,'#ffd978',34); } }
  var bs=app.querySelector('.bigscore');
  if(bs&&bs!==scoreSeen){ scoreSeen=bs; var m=(bs.textContent||'').match(/\d+/); if(m&&+m[0]>=8) confetti(); }
}
var mo=new MutationObserver(function(){
  var key=location.hash||'#/read/0';
  if(app.firstElementChild){ indexItems(); if(key!==lastKey){ lastKey=key; if(cfg.mode!=='off'&&!RM.matches) turn(); } }
  celebrate();
});
mo.observe(app,{childList:true});
W.addEventListener('hashchange',function(){ applyMood(moodFromHash()); if(!app.firstElementChild&&cfg.mode!=='off'&&!RM.matches){ lastKey=location.hash; turn(); } });
new MutationObserver(function(){ updCtl(); }).observe(root,{attributes:true,attributeFilter:['lang']});
new MutationObserver(function(){ applyMood(mood); }).observe(root,{attributes:true,attributeFilter:['data-theme']});
if(lightMq.addEventListener) lightMq.addEventListener('change',function(){ applyMood(mood); });
if(RM.addEventListener) RM.addEventListener('change',function(){ if(RM.matches){ stopLoop(); frameStatic(); playMist(); } else startLoop(); });

/* ---------------- boot ---------------- */
applyMood(moodFromHash());
setMode(cfg.mode);
lastKey=location.hash||'#/read/0';
if(app.firstElementChild){ indexItems(); if(cfg.mode!=='off'&&!RM.matches) turn(); }
if(RM.matches) frameStatic();
W.PathakaAmbience={setMood:applyMood,setMode:setMode,burst:burst,confetti:confetti,volley:volley};
})();

