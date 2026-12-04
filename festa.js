// incentivo a cada prato ou tarefa concluída
(function(){
var F=["Feito.","Muito bem.","Mais um passo.","Cuidado que se nota."];
window.festa=function(m){
 var t=document.createElement("div");t.setAttribute("role","status");t.textContent=m||F[Math.floor(Math.random()*F.length)];
 t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#FFFDFA;color:#3A2A22;border:1px solid #C9A96A;padding:14px 22px;border-radius:99px;font:400 18px Georgia,serif;z-index:9998;white-space:nowrap;pointer-events:none;box-shadow:0 6px 18px rgba(0,0,0,.2)";
 document.body.appendChild(t);setTimeout(function(){t.remove()},1800);
 for(var i=0;i<0;i++)(function(){var c=document.createElement("i");
  c.style.cssText="position:fixed;bottom:60px;left:50%;width:10px;height:10px;border-radius:50%;z-index:9997;pointer-events:none;transition:transform .9s ease-out,opacity .9s;background:"+["#E08A3C","#2F5D54","#B9581C","#8DB580"][i%4];
  document.body.appendChild(c);setTimeout(function(){c.style.transform="translate("+(Math.random()*300-150)+"px,"+(-80-Math.random()*260)+"px)";c.style.opacity=0},20);setTimeout(function(){c.remove()},1000)})();
};
document.addEventListener("change",function(e){var i=e.target;if(i.type==="checkbox"&&i.checked&&i.closest(".chk"))window.festa()});
})();
