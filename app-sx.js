/* Transición cinematográfica hacia Shanghai Express (casco + moto que pasa de lado a lado).
   Compartida por la Bienvenida y todas las subpáginas: cualquier enlace a express/ la dispara.
   Las rutas se calculan desde la ubicación de este mismo script, así sirve igual en / y en /china/, /market/, etc. */
(function(){
  var cs=document.currentScript,BASE=cs&&cs.src?cs.src.replace(/[?#].*$/,'').replace(/[^\/]*$/,''):location.origin+'/';
  var BPATH=new URL(BASE,location.href).pathname;
  var CASCO=BASE+'img/casco-express.jpg?v=2',SND=BASE+'img/moto-pasada.mp3?v=1',DEST=BASE+'express/?v=11&from=bienvenida';
  var aud=null,box=null,busy=false,timers=[],rmMq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)');
  function idle(f){(window.requestIdleCallback||function(c){setTimeout(c,1200)})(f,{timeout:4000})}
  function build(){if(box&&box.isConnected)return box;box=document.createElement('div');box.id='sx';box.setAttribute('aria-hidden','true');
    box.innerHTML='<div class="stage"><img alt="" decoding="async" src="'+CASCO+'"><div class="dark"></div><div class="cone"></div><div class="dust"><i></i></div><div class="bloom"></div><div class="spec"></div><div class="visor"><div class="streak"></div></div><div class="vig"></div><div class="grain"></div></div><div class="bk"></div>';
    document.body.appendChild(box);box.addEventListener('click',skip);return box}
  idle(function(){try{build();var im=new Image();im.src=CASCO;aud=new Audio(SND);aud.preload='auto';aud.load()}catch(e){}});
  function clear(){timers.forEach(clearTimeout);timers=[]}
  function reset(){clear();busy=false;try{if(aud){aud.pause();aud.currentTime=0}}catch(e){}if(box)box.className=''}
  function t(f,ms){timers.push(setTimeout(f,ms))}
  function leave(){clear();try{sessionStorage.setItem('sxFrom','1')}catch(e){}location.href=DEST}
  function skip(){if(!busy)return;clear();try{if(aud)aud.pause()}catch(e){}box.classList.add('quick');setTimeout(leave,170)}
  function sound(from){
    try{if(!aud){aud=new Audio(SND)}aud.currentTime=0;aud.volume=1;
      if(from){try{aud.currentTime=from}catch(e){}aud.volume=0;var v=0,iv=setInterval(function(){v=Math.min(1,v+.2);try{aud.volume=v}catch(e){}if(v>=1)clearInterval(iv)},25)}
      var pr=aud.play();if(pr&&pr.catch)pr.catch(function(){})}catch(err){}}
  function isExpress(a){
    var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto|tel|javascript):/i.test(h))return false;
    var u;try{u=new URL(a.href,location.href)}catch(e){return false}
    if(u.origin!==location.origin)return false;
    var p=u.pathname;return p===BPATH+'express/'||p===BPATH+'express'||p===BPATH+'express/index.html'}
  function start(e){
    if(busy){e.preventDefault();return}
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.button>0)return;
    e.preventDefault();busy=true;build();
    if(rmMq&&rmMq.matches){
      /* Movimiento reducido: casco fijo con fundido corto y el sonido desde la aproximación; sin barrido ni zoom */
      box.className='rm on';sound(1.7);
      t(function(){box.classList.add('out')},1100);t(leave,1450);return}
    sound(0);
    box.className='on';
    t(function(){box.classList.add('go')},500);
    t(function(){box.classList.add('out')},2450);
    t(leave,3200);
  }
  document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('a[href]'):null;if(a&&isExpress(a))start(e)},true);
  window.addEventListener('pageshow',function(){reset()});
  document.addEventListener('visibilitychange',function(){if(!document.hidden&&box&&!busy)box.className=''});
})();
