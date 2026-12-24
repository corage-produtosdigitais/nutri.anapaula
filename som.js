// sons leves de natureza, feitos no próprio celular
(function(){
var K="som_anapaula",ctx,saida,timer,on=false;
try{on=localStorage.getItem(K)==="1"}catch(e){}
var vol=50;try{var g0=localStorage.getItem(K+"_vol");if(g0!==null)vol=+g0}catch(e){}
function ganho(){return vol/50*1.2}
function liga(){
 if(ctx){ctx.resume();return}
 var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();
 saida=ctx.createGain();saida.gain.value=ganho();var macio=ctx.createBiquadFilter();macio.type="lowpass";macio.frequency.value=1700;saida.connect(macio);macio.connect(ctx.destination);
 var eco=ctx.createDelay(1),fb=ctx.createGain();eco.delayTime.value=.42;fb.gain.value=.3;eco.connect(fb);fb.connect(eco);eco.connect(saida);
 // melodia calma (tipo caixinha/harpa) sobre acordes suaves
 var AC=[[261.6,329.6,392],[220,261.6,329.6],[174.6,220,261.6],[196,246.9,293.7]],ESC=[261.6,293.7,329.6,392,440],passo=0,prox=0;
 function nota(hz,t,dur,vol,sobe,tipo){var o=ctx.createOscillator(),g=ctx.createGain();o.type=tipo;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+sobe);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(saida);if(tipo==="sine")g.connect(eco);o.start(t);o.stop(t+dur+.05)}
 setInterval(function(){if(!on||ctx.state!=="running")return;if(prox<ctx.currentTime)prox=ctx.currentTime+.1;
  while(prox<ctx.currentTime+1){var ac=AC[Math.floor(passo/8)%4];if(passo%8===0)ac.forEach(function(h){nota(h/2,prox,7.8,.04,2.4,"sine")});
   if(passo%2===0||Math.random()<.3){var h=passo%4===0?ac[Math.floor(Math.random()*3)]:ESC[Math.floor(Math.random()*ESC.length)];nota(h,prox,2.8,.04,.12,"sine")}
   passo++;prox+=.9}},250);
 passaro();
}
function pio(t,hz){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*1.18,t+.12);o.frequency.exponentialRampToValueAtTime(hz*.92,t+.24);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.025,t+.07);g.gain.exponentialRampToValueAtTime(.0001,t+.27);o.connect(g);g.connect(saida);o.start(t);o.stop(t+.3)}
function passaro(){clearTimeout(timer);timer=setTimeout(function(){if(on&&!document.hidden&&ctx.state==="running"){var t=ctx.currentTime,h=950+Math.random()*350,q=2+Math.floor(Math.random()*3);for(var i=0;i<q;i++)pio(t+i*.34,h+i*40)}passaro()},4000+Math.random()*6000)}
var b=document.createElement("button");b.type="button";
b.style.cssText="position:absolute;top:12px;right:12px;z-index:50;min-height:44px;padding:0 16px;border-radius:99px;border:1px solid #E6D6CA;background:rgba(255,255,255,.9);color:#2F5D54;font:600 15px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px";
function txt(){b.innerHTML='<svg class="ic" width="22" height="22" viewBox="0 0 40 40" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16h6l8-7v22l-8-7H7Z" fill="#FBE6D2" stroke="#2F5D54"/><path d="M26 15q4 5 0 10M30 11q8 9 0 18" fill="none" stroke="#2F5D54"/></svg>'+(on?"Música":"Ligar som");b.setAttribute("aria-pressed",on);b.setAttribute("aria-label",on?"Desligar som":"Ligar som");if(barra){barra.style.display=on?"block":"none";if(on)lugar()}}
b.onclick=function(e){e.stopPropagation();on=!on;try{localStorage.setItem(K,on?"1":"0")}catch(x){}if(on)liga();else if(ctx)ctx.suspend();txt()};
document.body.appendChild(b);
// barrinha de volume: aparece quando o som está ligado
var barra=document.createElement("input");barra.id="volsom";barra.type="range";barra.min=0;barra.max=100;barra.value=vol;barra.setAttribute("aria-label","Volume do som");
barra.style.cssText="z-index:75;width:120px;height:32px;margin:0;padding:0 10px;box-sizing:border-box;accent-color:#2F5D54;background:rgba(255,255,255,.95);border:1px solid #E6D6CA;border-radius:99px";
barra.oninput=function(){vol=+barra.value;try{localStorage.setItem(K+"_vol",vol)}catch(x){}if(saida)saida.gain.value=ganho()};
document.body.appendChild(barra);
function lugar(){var r=b.getBoundingClientRect(),fixo=getComputedStyle(b).position==="fixed",marca=document.querySelector(".barra .marca");
barra.style.position=fixo?"fixed":"absolute";barra.style.width="120px";
// na página inicial a barrinha fica dentro do topo, ao lado do alto-falante, para não cobrir o texto
if(fixo&&marca){var m=marca.getBoundingClientRect(),w=Math.min(100,r.left-m.right-14);if(w>=60){barra.style.width=w+"px";barra.style.top=(r.top+(r.height-32)/2)+"px";barra.style.right=(document.documentElement.clientWidth-r.left+6)+"px";return}}
barra.style.top=(r.bottom+(fixo?0:window.scrollY)+6)+"px";barra.style.right=Math.max(8,document.documentElement.clientWidth-r.right)+"px"}
addEventListener("resize",function(){if(on)lugar()});
txt();
// o navegador só libera o som depois de um toque
document.addEventListener("click",function(){if(on)liga()});
document.addEventListener("visibilitychange",function(){if(ctx){if(document.hidden)ctx.suspend();else if(on)ctx.resume()}});
})();
