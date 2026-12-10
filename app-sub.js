/* Subpáginas: aparición suave de tarjetas, carga de imágenes con esqueleto y altura del encabezado (para los filtros fijos). */
(function(){
  var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function hh(){var t=document.querySelector('.top');if(t)document.documentElement.style.setProperty('--hh',t.offsetHeight+'px')}
  hh();window.addEventListener('resize',hh);window.addEventListener('load',hh);
  var io=('IntersectionObserver' in window&&!rm)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -4% 0px'}):null;
  function loaded(i){var b=i.closest('.ph');function d(){i.classList.add('ld');if(b)b.classList.add('ok')}
    if(i.complete&&i.naturalWidth)d();else{i.addEventListener('load',d,{once:true});i.addEventListener('error',d,{once:true})}}
  function scan(){
    document.querySelectorAll('.ph img:not([data-s])').forEach(function(i){i.dataset.s='1';loaded(i)});
    var n=0;document.querySelectorAll('.card:not(.reveal),.ci:not(.reveal),.opt:not(.reveal)').forEach(function(el){
      if(!io){el.classList.add('reveal','in');return}
      el.classList.add('reveal');el.style.setProperty('--d',(Math.min(n++,5)*60)+'ms');io.observe(el)})}
  scan();var q=0;new MutationObserver(function(){if(q)return;q=requestAnimationFrame(function(){q=0;scan()});scan()}).observe(document.body,{childList:true,subtree:true});
})();
