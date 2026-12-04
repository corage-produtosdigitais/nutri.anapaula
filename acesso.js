// acesso aprovado pela Dra. (controle simples, no próprio celular)
(function(){
var K="acesso_anapaula";
function selo(s){var h=2166136261;s="nv|"+s+"|ap";for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)}
function ler(t){var m=String(t||"").match(/ac=([^\s&]+)/);if(!m)return null;try{var a=JSON.parse(decodeURIComponent(m[1]));if(a.s===selo(a.n+"|"+a.v)&&a.v>Date.now())return a}catch(e){}return null}
window.Acesso={criar:function(n,dias){var v=Date.now()+dias*864e5;return{n:n,v:v,s:selo(n+"|"+v)}},ler:ler};
function atual(){try{var a=JSON.parse(localStorage.getItem(K));return a&&a.s===selo(a.n+"|"+a.v)&&a.v>Date.now()?a:null}catch(e){return null}}
function guarda(a){try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}}
var chega=ler(location.hash);if(chega){guarda(chega);history.replaceState(null,"",location.pathname)}
if(!document.documentElement.hasAttribute("data-trava")||atual())return;
var d=document.createElement("div");d.style.cssText="position:fixed;left:0;top:0;right:0;bottom:0;overflow:auto;background:#FAF4EE;z-index:9999;padding:40px 22px;text-align:center;font:18px/1.5 system-ui,sans-serif;color:#3A2A22";
var bt="display:block;width:100%;min-height:56px;border-radius:99px;border:0;background:#B9581C;color:#fff;font:500 18px system-ui;text-decoration:none;padding:15px;margin:0 0 10px;box-sizing:border-box;cursor:pointer",cx="width:100%;box-sizing:border-box;font:inherit;padding:14px;border:1px solid #E3D3B4;border-radius:14px;margin:0 0 10px";
d.innerHTML='<div style="max-width:380px;margin:0 auto"><p style="font:italic 28px Georgia,serif;color:#2F5D54;margin:0 0 8px">Área das pacientes</p><p>Este conteúdo é liberado pela Dra. Ana Paula.</p><input id="an" placeholder="Seu nome" style="'+cx+'"><a id="ap" href="#" style="'+bt+'">Pedir acesso pelo WhatsApp</a><p style="margin:22px 0 8px">Já recebeu o link? Cole aqui.</p><input id="al2" placeholder="Cole o link de acesso" style="'+cx+'"><button id="ab" type="button" style="'+bt+';background:#2F5D54">Liberar</button><p id="ae" role="status"></p><a href="index.html" style="color:#7A6A60">Voltar ao início</a></div>';
document.body.appendChild(d);
function $(i){return document.getElementById(i)}
$("ap").onclick=function(){this.href="https://wa.me/5511970547136?text="+encodeURIComponent("Oi, Dra. Ana Paula! Sou "+($("an").value.trim()||"paciente")+" e quero acesso ao app.")};
$("ab").onclick=function(){var a=ler($("al2").value);if(a){guarda(a);location.reload()}else $("ae").textContent="Link inválido ou vencido. Peça um novo."};
addEventListener("hashchange",function(){var a=ler(location.hash);if(a){guarda(a);location.reload()}});
})();
