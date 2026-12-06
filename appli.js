// Petit script commun à toutes les pages de l'appli : hors ligne, retour à la Porte, aide à l'installation.
(function(){
 var me=document.currentScript,R=(me&&me.dataset.racine)||'',PORTAIL=me&&me.hasAttribute('data-portail');
 if('serviceWorker' in navigator&&location.protocol!=='file:'){
  addEventListener('load',function(){navigator.serviceWorker.register(R+'sw.js',{scope:R||'./'}).catch(function(){})});
 }
 try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist()}catch(e){}
 var appli=(matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;
 var css=document.createElement('style');
 css.textContent='.po-porte{position:fixed;left:0;top:calc(env(safe-area-inset-top,0px) + 22%);z-index:2147483000;width:40px;height:44px;display:grid;place-items:center;border:1px solid #c9b48a;border-left:0;border-radius:0 12px 12px 0;background:#121a36e6;color:#ffcf6a;box-shadow:3px 4px 14px #0007;text-decoration:none;-webkit-tap-highlight-color:transparent}'+
 '.po-porte svg{width:20px;height:24px}'+
 '.po-inst{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 14px);transform:translateX(-50%);z-index:2147483000;width:min(440px,calc(100% - 24px));box-sizing:border-box;background:#121a36f2;color:#efe3c6;border:1px solid #d9b46a;border-radius:16px;padding:12px 14px;font:16px/1.4 "EB Garamond",Georgia,serif;box-shadow:0 10px 40px #000a;display:flex;gap:12px;align-items:center}'+
 '.po-inst img{width:44px;height:44px;border-radius:10px;flex:none}.po-inst div{flex:1}.po-inst b{color:#ffcf6a}'+
 '.po-inst button{font:inherit;border-radius:20px;padding:6px 14px;cursor:pointer;border:1px solid #d9b46a;background:#d9b46a;color:#1a1408;min-height:40px}'+
 '.po-inst button.non{background:none;color:#d9b46a;padding:6px 10px}';
 document.head.appendChild(css);
 var PORTE='<svg viewBox="0 0 20 24" aria-hidden="true"><path d="M2 23V9a8 8 0 0 1 16 0v14z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 23V10l6 1.5V22z" fill="currentColor"/></svg>';
 // Dans l'appli installée, il n'y a pas de bouton « retour » du navigateur : un petit onglet ramène à la Porte.
 if(appli&&!PORTAIL&&!document.querySelector('.po-sceau')){
  var a=document.createElement('a');a.className='po-porte';a.href=R+'la-porte-ouverte.html';a.title='Revenir à la Porte';a.setAttribute('aria-label','Revenir à la Porte');a.innerHTML=PORTE;
  document.body.appendChild(a);
 }
 if(!PORTAIL||appli)return;
 var CLE='porte.appli.aide';
 function vu(){try{return localStorage.getItem(CLE)==='1'}catch(e){return false}}
 function bandeau(html,ok){
  if(vu()||document.querySelector('.po-inst'))return;
  var d=document.createElement('div');d.className='po-inst';
  d.innerHTML='<img src="'+R+'icones/icone-192.png" alt=""><div>'+html+'</div>'+(ok?'<button class="oui">Installer</button>':'')+'<button class="non" aria-label="Fermer">✕</button>';
  d.querySelector('.non').onclick=function(){try{localStorage.setItem(CLE,'1')}catch(e){}d.remove()};
  if(ok)d.querySelector('.oui').onclick=function(){d.remove();ok()};
  document.body.appendChild(d);
 }
 addEventListener('beforeinstallprompt',function(e){e.preventDefault();var ev=e;
  bandeau('<b>La Porte Ouverte</b> peut devenir une appli sur ton téléphone.',function(){ev.prompt()});
 });
 var ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 if(ios&&location.protocol==='https:')setTimeout(function(){
  bandeau('Pour l’installer : touche <b>Partager</b> <span aria-hidden="true">⬆︎</span>, puis <b>« Sur l’écran d’accueil »</b>.');
 },2500);
})();
