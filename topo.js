// acesso da Dra. no alto e assinatura da CorAge no rodapé
(function(){
function vai(){
 var inicio=/(\/|index\.html)$/.test(location.pathname);
 if(!/painel\.html$/.test(location.pathname)){
  var a=document.createElement("a");a.href="painel.html";a.textContent="Área da Dra.";
  a.style.cssText="position:absolute;top:10px;"+(inicio?"left":"right")+":14px;z-index:10000;display:flex;align-items:center;min-height:44px;padding:0 16px;border-radius:99px;background:#2F5D54;color:#fff;font:600 15px system-ui,sans-serif;text-decoration:none";
  document.body.appendChild(a);
  var m=document.querySelector("main");if(m&&!inicio)m.style.paddingTop="62px";
 }
 var f=document.querySelector("footer");if(!f)return;
 var crn=/CRN-3 41306/.test(f.textContent)?"<br>Dra. Ana Paula · CRN-3 41306":"";
 var b="display:block;margin:12px auto 0;max-width:340px;padding:14px;border-radius:16px;text-decoration:none;font:600 17px/1.4 system-ui,sans-serif;";
 f.style.cssText="text-align:center;color:#3A2A22;font-size:16px;opacity:1";
 f.innerHTML="Nutrindo Vidas"+crn+
 '<a href="https://corageprodutosdigitais.com.br/" target="_blank" rel="noopener" style="'+b+'background:#B9581C;color:#fff"><span style="display:block;font:700 24px Georgia,serif">CorAge</span>Produtos digitais · Conhecer</a>'+
 '<a href="https://instagram.com/eve.imagememarca" target="_blank" rel="noopener" style="'+b+'border:1.5px solid #2F5D54;color:#2F5D54;background:#fff">Criadora e desenvolvedora<br>@eve.imagememarca</a>'+
 '<span style="display:block;margin-top:10px;font-size:14px">© Direitos reservados</span>';
}
if(document.readyState==="loading")addEventListener("DOMContentLoaded",vai);else vai();
})();
