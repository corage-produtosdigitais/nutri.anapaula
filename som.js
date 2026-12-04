// sons leves de natureza, feitos no próprio celular
(function(){
var K="som_anapaula",ctx,saida,timer,on=false;
try{on=localStorage.getItem(K)==="1"}catch(e){}
function liga(){
 if(ctx){ctx.resume();return}
 var C=window.AudioContext||window.webkitAudioContext;if(!C)return;ctx=new C();
 saida=ctx.createGain();saida.gain.value=.8;saida.connect(ctx.destination);
 var n=ctx.sampleRate*4,buf=ctx.createBuffer(1,n,ctx.sampleRate),d=buf.getChannelData(0),u=0;
 for(var i=0;i<n;i++){u=(u+.02*(Math.random()*2-1))/1.02;d[i]=u*3}
 var s=ctx.createBufferSource();s.buffer=buf;s.loop=true;var f=ctx.createBiquadFilter();f.type="lowpass";f.frequency.value=700;
 var g=ctx.createGain();g.gain.value=.07;var l=ctx.createOscillator(),lg=ctx.createGain();l.frequency.value=.12;lg.gain.value=.03;l.connect(lg);lg.connect(g.gain);
 s.connect(f);f.connect(g);g.connect(saida);s.start();l.start();passaro();
}
function pio(t,hz){var o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*1.35,t+.07);o.frequency.exponentialRampToValueAtTime(hz*.9,t+.13);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.035,t+.03);g.gain.exponentialRampToValueAtTime(.0001,t+.14);o.connect(g);g.connect(saida);o.start(t);o.stop(t+.16)}
function passaro(){clearTimeout(timer);timer=setTimeout(function(){if(on&&!document.hidden&&ctx.state==="running"){var t=ctx.currentTime,h=2200+Math.random()*1200,q=2+Math.floor(Math.random()*3);for(var i=0;i<q;i++)pio(t+i*.18,h+i*90)}passaro()},2500+Math.random()*4500)}
var b=document.createElement("button");b.type="button";
b.style.cssText="position:absolute;top:12px;right:12px;z-index:50;min-height:44px;padding:0 16px;border-radius:99px;border:1px solid #E6D6CA;background:rgba(255,255,255,.9);color:#2F5D54;font:600 15px system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;gap:8px";
function txt(){b.innerHTML='<svg class="ic" width="22" height="22" viewBox="0 0 40 40" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 16h6l8-7v22l-8-7H7Z" fill="#FBE6D2" stroke="#2F5D54"/><path d="M26 15q4 5 0 10M30 11q8 9 0 18" fill="none" stroke="#2F5D54"/></svg>'+(on?"Natureza":"Ligar som");b.setAttribute("aria-pressed",on)}
b.onclick=function(e){e.stopPropagation();on=!on;try{localStorage.setItem(K,on?"1":"0")}catch(x){}if(on)liga();else if(ctx)ctx.suspend();txt()};
txt();document.body.appendChild(b);
// o navegador só libera o som depois de um toque
document.addEventListener("click",function(){if(on)liga()});
document.addEventListener("visibilitychange",function(){if(ctx){if(document.hidden)ctx.suspend();else if(on)ctx.resume()}});
})();
