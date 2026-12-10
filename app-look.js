/* Bienvenida v4: carrusel de destacados, barra de secciones con seguimiento, aparición de tarjetas. */
(function(){
  var track=document.getElementById('featTrack'),dots=[].slice.call(document.querySelectorAll('#featDots i')),nav=document.querySelector('.secnav');
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function jump(id){var el=document.getElementById(id);if(!el)return;var y=el.getBoundingClientRect().top+window.scrollY-(nav?nav.offsetHeight:0)-8;window.scrollTo({top:y,behavior:reduce?'auto':'smooth'})}
  document.querySelectorAll('[data-jump]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();jump(a.dataset.jump)})});
  if(track&&dots.length){
    var idx=0,hold=0;
    function sync(){var w=track.firstElementChild.offsetWidth+12;idx=Math.round(track.scrollLeft/w);dots.forEach(function(d,i){d.classList.toggle('on',i===idx)})}
    track.addEventListener('scroll',function(){clearTimeout(track._t);track._t=setTimeout(sync,60)},{passive:true});
    track.addEventListener('touchstart',function(){hold=Date.now()},{passive:true});
    if(!reduce)setInterval(function(){if(document.hidden||Date.now()-hold<5000)return;var sp=document.getElementById('splash');if(sp&&sp.style.display!=='none'&&getComputedStyle(sp).display!=='none')return;var n=(idx+1)%dots.length,w=track.firstElementChild.offsetWidth+12;track.scrollTo({left:n*w,behavior:'smooth'})},5000);
  }
  if(nav){
    var chips=[].slice.call(nav.querySelectorAll('a[data-jump]')),bar=nav.querySelector('.secnav-chips'),cur='';
    function onScroll(){nav.classList.toggle('stuck',nav.getBoundingClientRect().top<=0.5);var off=(nav.offsetHeight||60)+40,act=chips[0].dataset.jump;
      chips.forEach(function(c){var el=document.getElementById(c.dataset.jump);if(el&&el.getBoundingClientRect().top-off<=0)act=c.dataset.jump});
      if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)chips.forEach(function(c){var el=document.getElementById(c.dataset.jump);if(el&&el.getBoundingClientRect().top<window.innerHeight*.55)act=c.dataset.jump});
      if(act!==cur){cur=act;chips.forEach(function(c){var on=c.dataset.jump===act;c.classList.toggle('on',on);if(on&&bar)bar.scrollTo({left:c.offsetLeft-bar.offsetWidth/2+c.offsetWidth/2,behavior:'smooth'})})}}
    var raf=0;window.addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(function(){raf=0;onScroll()})},{passive:true});onScroll();
  }

  /* carga suave: la imagen aparece al cargar y su contenedor deja el esqueleto */
  function done(img){img.classList.add('ld');var box=img.closest('.pc,.em.ph,.hs-slide');if(box)box.classList.add('ok')}
  document.querySelectorAll('.pc img,.dish .em.ph img,.hs-slide img').forEach(function(img){if(img.complete&&img.naturalWidth)done(img);else{img.addEventListener('load',function(){done(img)},{once:true});img.addEventListener('error',function(){done(img)},{once:true})}});
  document.addEventListener('load',function(e){var t=e.target;if(t&&t.tagName==='IMG'&&t.closest&&t.closest('#ver'))done(t)},true);
  new MutationObserver(function(){document.querySelectorAll('#verG img:not(.ld)').forEach(function(img){if(img.complete&&img.naturalWidth)done(img)})}).observe(document.getElementById('verG')||document.body,{childList:true});
  var sp=document.getElementById('splash');if(sp&&!sp.querySelector('.glow')){var g=document.createElement('i');g.className='glow';sp.insertBefore(g,sp.firstChild)}
  if('IntersectionObserver' in window&&!reduce){
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -5% 0px'});
    document.querySelectorAll('body>.sc .pc,body>.hs .dish,.chef .pc,.imp .it,body>h3').forEach(function(el){var p=el.parentNode,i=[].indexOf.call(p.children,el);el.classList.add('reveal');el.style.setProperty('--d',(Math.min(i,3)*70)+'ms');io.observe(el)});
  }

  /* ===== transición cinematográfica a Shanghai Express ===== */
  (function(){
    var CASCO='img/casco-express.jpg?v=2',SND='img/moto-pasada.mp3?v=1',DEST='express/?v=10&from=bienvenida';
    var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
    var aud=null,box=null,busy=false,timers=[];
    function idle(f){(window.requestIdleCallback||function(c){setTimeout(c,1200)})(f,{timeout:4000})}
    function build(){if(box)return box;box=document.createElement('div');box.id='sx';box.setAttribute('aria-hidden','true');
      box.innerHTML='<div class="stage"><img alt="" decoding="async" src="'+CASCO+'"><div class="dark"></div><div class="cone"></div><div class="dust"><i></i></div><div class="bloom"></div><div class="spec"></div><div class="visor"><div class="streak"></div></div><div class="vig"></div><div class="grain"></div></div><div class="bk"></div>';
      document.body.appendChild(box);box.addEventListener('click',skip);return box}
    idle(function(){try{build();var im=new Image();im.src=CASCO;aud=new Audio(SND);aud.preload='auto';aud.load()}catch(e){}});
    function clear(){timers.forEach(clearTimeout);timers=[]}
    function reset(){clear();busy=false;try{if(aud){aud.pause();aud.currentTime=0}}catch(e){}if(box)box.className=''}
    function t(f,ms){timers.push(setTimeout(f,ms))}
    function leave(){clear();try{sessionStorage.setItem('sxFrom','1')}catch(e){}location.href=DEST}
    function skip(){if(!busy)return;clear();try{if(aud)aud.pause()}catch(e){}box.classList.add('quick');setTimeout(leave,170)}
    function start(e){
      if(busy){e.preventDefault();return}
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.button>0)return;
      e.preventDefault();busy=true;build();
      if(rm){box.className='rm on';t(leave,420);return}
      try{if(!aud){aud=new Audio(SND)}aud.currentTime=0;aud.volume=1;var pr=aud.play();if(pr&&pr.catch)pr.catch(function(){})}catch(err){}
      box.className='on';
      t(function(){box.classList.add('go')},500);
      t(function(){box.classList.add('out')},2450);
      t(leave,3200);
    }
    document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href')||'';if(/^(\.\/)?express\/?(\?|#|$)/.test(h))a.addEventListener('click',start)});
    window.addEventListener('pageshow',function(ev){reset()});
    document.addEventListener('visibilitychange',function(){if(!document.hidden&&box&&!busy)box.className=''});
  })();
})();
