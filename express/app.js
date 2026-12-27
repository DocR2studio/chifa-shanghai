'use strict';
const icons={pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',home:'<path d="m3 10 9-7 9 7v10H3Z"/><path d="M9 20v-7h6v7"/>',bag:'<path d="M5 7h14l2 14H3Z"/><path d="M8 8V6a4 4 0 0 1 8 0v2"/>',store:'<path d="M3 9h18l-2-6H5Zm1 0v12h16V9M8 21v-7h5v7"/><path d="M3 9q2 5 5 0 2 5 5 0 3 5 8 0"/>',arrow:'<path d="m14 6-6 6 6 6M8 12h13"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',bike:'<circle cx="5.5" cy="17" r="3.2"/><circle cx="18.5" cy="17" r="3.2"/><path d="M5.5 17h5l3.5-5.5h3.5l1 5.5"/><path d="M14 11.5 12.8 8H16"/><path d="M8.5 17c.2-2 1.6-3.4 3.5-3.6"/><rect x="1.8" y="6" width="7.2" height="5.5" rx=".8"/><path d="M9 11.5h3.5"/>',user:'<circle cx="12" cy="7" r="4"/><path d="M4 22v-3a8 8 0 0 1 16 0v3"/>'};
const icon=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[n]||icons.bag}</svg>`;
const $=s=>document.querySelector(s), money=n=>`S/ ${n.toFixed(2)}`, esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const categories=['Frutas','Verduras','Lácteos','Locales'];
// PRECIOS: todos los precios de Express viven en este arreglo (campo price, en soles). Para cambiar un precio, edita solo aquí.
const products=[
{id:'palta',name:'Palta fuerte',unit:'1 kg · selección del mercado',price:7.5,cat:'Frutas',art:'palta'},
{id:'platano',name:'Plátano de seda',unit:'1 kg · maduro y dulce',price:4,cat:'Frutas',art:'platano'},
{id:'manzana',name:'Manzana delicia',unit:'1 kg · fresca y crocante',price:5.5,cat:'Frutas',art:'manzana'},
{id:'naranja',name:'Naranja de mesa',unit:'1 kg · para tu día',price:3.5,cat:'Frutas',art:'naranja'},
{id:'papa',name:'Papa amarilla',unit:'1 kg · selección del mercado',price:4,cat:'Verduras',art:'papa'},
{id:'zanahoria',name:'Zanahoria fresca',unit:'1 kg · selección del mercado',price:3,cat:'Verduras',art:'zanahoria'},
{id:'leche',name:'Leche entera',unit:'1 litro · presentación de ejemplo',price:5,cat:'Lácteos',art:'milk'},
{id:'queso',name:'Queso fresco',unit:'250 g · presentación de ejemplo',price:8,cat:'Lácteos',art:'queso'},
{id:'yogurt',name:'Yogurt natural',unit:'1 litro · presentación de ejemplo',price:8.5,cat:'Lácteos',art:'milk'},
{id:'chaufa',name:'Chaufa con pollo',unit:'Chifa Shanghai · carta digital',price:13,cat:'Locales',art:'plato',photo:'assets/platos/chaufa-pollo.jpg?v=7',real:true},
{id:'tallarin',name:'Tallarín saltado con pollo',unit:'Chifa Shanghai · carta digital',price:15,cat:'Locales',art:'plato',photo:'assets/platos/tallarin-pollo.jpg?v=7',real:true},
{id:'chijaukay',name:'Pollo chijaukay',unit:'Chifa Shanghai · carta digital',price:18,cat:'Locales',art:'plato',real:true},
{id:'combinado-especial',name:'Combinado especial',unit:'Chifa Shanghai · carta digital',price:19,cat:'Locales',art:'plato',photo:'../img/platos/combinado-especial.jpg',real:true},
{id:'tallarin-carne',name:'Tallarín saltado con carne',unit:'Chifa Shanghai · carta digital',price:16,cat:'Locales',art:'plato',photo:'../img/platos/tallarin-carne.jpg',real:true},
{id:'pollo-verduras',name:'Pollo con verduras',unit:'Chifa Shanghai · carta digital',price:19,cat:'Locales',art:'plato',photo:'../img/platos/pollo-verduras.jpg',real:true},
{id:'chicharron-pollo',name:'Chicharrón de pollo',unit:'Chifa Shanghai · a la carta',price:34,cat:'Locales',art:'plato',photo:'../img/platos/chicharron-pollo.jpg',real:true},
{id:'siu-mai',name:'Siu mai',unit:'3 x S/ 11.00',price:11,cat:'Bocaditos',photo:'assets/bocaditos/siu-mai.jpg?v=6',real:true},
{id:'sui-kao',name:'Sui kao',unit:'3 x S/ 10.00',price:10,cat:'Bocaditos',photo:'assets/bocaditos/sui-kao.jpg?v=6',real:true},
{id:'langostinos',name:'Langostinos empanizados',unit:'S/ 4.00 c/u',price:4,cat:'Bocaditos',photo:'assets/bocaditos/langostinos.jpg?v=6',real:true},
{id:'tequenos-queso',name:'Tequeños rellenos de queso',unit:'4 x S/ 9.00',price:9,cat:'Bocaditos',photo:'assets/bocaditos/tequenos-queso.jpg?v=6',real:true},
{id:'tequenos-chocolate',name:'Tequeños rellenos de chocolate',unit:'4 x S/ 11.00',price:11,cat:'Bocaditos',photo:'assets/bocaditos/tequenos-chocolate.jpg?v=6',real:true},
{id:'langostinos-queso',name:'Langostinos empanizados con queso crema',unit:'3 x S/ 14.00',price:14,cat:'Bocaditos',photo:'assets/bocaditos/langostinos-queso.jpg?v=6',real:true},
{id:'alitas',name:'Alitas empanizadas',unit:'S/ 5.00 c/u',price:5,cat:'Bocaditos',photo:'assets/bocaditos/alitas.jpg?v=6',real:true},
{id:'enrollado-1',name:'Enrollado de primavera x1',unit:'S/ 5.00 c/u',price:5,cat:'Bocaditos',photo:'assets/bocaditos/enrollados.jpg?v=6',real:true},
{id:'enrollado',name:'Enrollado de primavera x3',unit:'3 x S/ 14.00',price:14,cat:'Bocaditos',photo:'assets/bocaditos/enrollados.jpg?v=6',real:true},
{id:'min-pao-1',name:'Min pao dulce o salado x1',unit:'S/ 6.00 c/u',price:6,cat:'Bocaditos',photo:'assets/bocaditos/min-pao.jpg?v=6',real:true},
{id:'min-pao',name:'Min pao dulce o salado x3',unit:'3 x S/ 16.00',price:16,cat:'Bocaditos',photo:'assets/bocaditos/min-pao.jpg?v=6',real:true},
{id:'wantan',name:'Wantán frito especial x6',unit:'6 x S/ 12.00 · relleno de chancho y pollo',price:12,cat:'Bocaditos',photo:'assets/bocaditos/wantan-frito.jpg?v=6',real:true},
{id:'wantan-12',name:'Wantán frito especial x12',unit:'12 x S/ 22.00 · relleno de chancho y pollo',price:22,cat:'Bocaditos',photo:'assets/bocaditos/wantan-frito.jpg?v=6',real:true}
];
const MOTORIZADO_API='https://shanghai-motorizadoapp.onrender.com';
const CHIFA_COORDS=[-13.6349,-72.8803];
const STEP_INDEX={accepted:0,en_route:1,arrived:2,completed:3};
const STEP_LABELS={pendiente:'Cocinando',accepted:'Cocinando · Carrera aceptada',en_route:'Recogido · En camino',arrived:'En el destino · En espera',completed:'Entregado y cancelado'};
let cart={},page='home',category='',query='',address='',order=null,map=null,rider=null,liveTrail=null,liveLink=null,liveData=null,sliderTimer=null,submittingOrder=false,liveClockSkew=0,chatOpen=false,chatMessages=[],chatOrderId=null;
const chatReadRiderCounts=new Map();
const fee=4, main=$('#main');

const totals=()=>({qty:Object.values(cart).reduce((a,b)=>a+b,0),subtotal:products.reduce((a,p)=>a+p.price*(cart[p.id]||0),0)});
function toast(text){$('#toast').textContent=text;$('#toast').classList.add('show');clearTimeout(toast.timeout);toast.timeout=setTimeout(()=>$('#toast').classList.remove('show'),2000)}
function add(id,delta=1){cart[id]=Math.max(0,(cart[id]||0)+delta);if(!cart[id])delete cart[id];if(page==='cart')render();else{dock();nav()}if(delta>0){toast('Agregado a tu carrito');bump(id);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}}}
function bump(id){document.querySelectorAll(`[data-add="${CSS.escape(id)}"]`).forEach(b=>{b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop')});const n=$('.navbadge'),d=$('.dock');[n,d].forEach(el=>{if(el){el.classList.remove('bump');void el.offsetWidth;el.classList.add('bump')}})}
function dock(){const t=totals();$('#cartDock').innerHTML=t.qty&&!['login','cart','checkout','tracking'].includes(page)?`<button class="dock" data-go="cart"><span class="count">${t.qty}</span><span>Ver mi carrito</span><strong>${money(t.subtotal)}</strong></button>`:''}
function nav(){$('#nav').innerHTML=[['home','home','Inicio'],['categories','store','Explorar'],['cart','bag','Carrito'],['tracking','bike','Mis pedidos']].map(([p,i,label])=>`<button data-go="${p}" class="${page===p||(p==='categories'&&page==='category')?'active':''}"><span class="navicon">${icon(i)}${p==='cart'&&totals().qty?`<b class="navbadge">${totals().qty}</b>`:''}</span><span>${label}</span></button>`).join('')+'<i class="navglow" aria-hidden="true"></i>'}
function head(title,back='home'){return `<div class="pagehead"><button class="back" data-go="${back}" aria-label="Volver">${icon('arrow')}</button><h1>${title}</h1></div>`}
function productSrc(p){return p.photo||`assets/${p.art}.svg`}
function productAlt(p){return `${p.photo?'Foto':'Ilustración'} de ${esc(p.name)}`}
function priceHTML(p){return `<strong>${money(p.price)}</strong>`}
function card(p){return `<article class="product${p.cat==='Bocaditos'?' promo-card':''}${p.photo?' has-photo':''}"><img src="${productSrc(p)}" alt="${productAlt(p)}" loading="lazy" decoding="async"><button class="add" data-add="${p.id}" aria-label="Agregar ${esc(p.name)}">+</button><div class="info"><small>${p.real?'Chifa Shanghai':'Mercado local'}</small><h3>${p.name}</h3><small>${(u=>u[0]==='Chifa Shanghai'?(u[1]?u[1][0].toUpperCase()+u[1].slice(1):''):u[0])(p.unit.split(' · '))}</small>${priceHTML(p)}</div></article>`}
function novedades(){const items=products.filter(p=>p.cat==='Bocaditos');return `<div class="novedades"><div class="sectiontitle"><h2>Novedades</h2></div><p class="promo-lead">Bocaditos chinos de Chifa Shanghai, recién salidos de la cocina.</p><div class="scroller promo-scroller">${items.map(card).join('')}</div><p class="eventos">Bocaditos por cientos para eventos: <a href="tel:+51959688688">959 688 688</a></p></div>`}

function slider(){const slides=[
['assets/hero/rider.jpg?v=7','De aquí, para ti','Lo bueno de Abancay, a tu puerta.','Tu mercado y tus locales favoritos, en un solo lugar.','Pedir de Chifa Shanghai','data-cat="Locales"'],
['assets/hero/bocaditos.jpg?v=7','Novedades','Bocaditos chinos recién hechos','Wantán, siu mai, min pao, tequeños y más, directo de la cocina.','Ver bocaditos','data-cat="Bocaditos"'],
['assets/hero/carta-shanghai.jpg?v=7','La carta de siempre','Chifa Shanghai en tu celular.','Los platos de siempre, con delivery a tu puerta en Abancay.','Explorar la carta','data-cat="Locales"']];
return `<div class="slider" id="slider"><div class="slides">${slides.map(([img,k,t,p,cta,a],i)=>`<article class="slide"><img src="${img}" alt="" ${i?'loading="lazy"':''} decoding="async"><span>${k}</span><h2>${t}</h2><p>${p}</p><button class="cta" ${a}>${cta} →</button></article>`).join('')}</div><div class="dots" aria-hidden="true">${slides.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>`}
function initSlider(){clearInterval(sliderTimer);const el=$('#slider .slides');if(!el)return;const dots=[...document.querySelectorAll('#slider .dots i')];let idx=0,hold=false;const sync=()=>{idx=Math.round(el.scrollLeft/el.clientWidth);dots.forEach((d,i)=>d.classList.toggle('on',i===idx))};el.addEventListener('scroll',()=>{clearTimeout(el._t);el._t=setTimeout(sync,60)},{passive:true});['touchstart','pointerdown'].forEach(ev=>el.addEventListener(ev,()=>{hold=true},{passive:true}));['touchend','pointerup'].forEach(ev=>el.addEventListener(ev,()=>{setTimeout(()=>hold=false,3500)},{passive:true}));if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;sliderTimer=setInterval(()=>{if(hold||document.hidden||!el.isConnected){if(!el.isConnected)clearInterval(sliderTimer);return}const n=(idx+1)%dots.length;el.scrollTo({left:n*el.clientWidth,behavior:'smooth'})},4800)}
function revealCards(){const items=document.querySelectorAll('main .product,main .localcard,main .cat,main .sectiontitle');if(!('IntersectionObserver' in window)){return}const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -6% 0px'});items.forEach((el,i)=>{el.classList.add('reveal');el.style.setProperty('--d',`${Math.min(i%6,5)*55}ms`);io.observe(el)})}
document.addEventListener('load',e=>{const t=e.target;if(t.tagName==='IMG')t.classList.add('ld')},true);document.addEventListener('error',e=>{const t=e.target;if(t.tagName==='IMG')t.classList.add('ld')},true);
function imgFade(){document.querySelectorAll('main .product.has-photo img:not(.ld)').forEach(i=>{if(i.complete&&i.naturalWidth)i.classList.add('ld');else{i.addEventListener('load',()=>i.classList.add('ld'),{once:true});i.addEventListener('error',()=>i.classList.add('ld'),{once:true})}})}
function tiles(){return `<div class="categories">${categories.map((c,i)=>`<button class="cat" data-cat="${c}"><span class="tile">${i===3?`<img class="tile-logo" src="assets/logo-shanghai.jpg" alt="">`:`<img src="assets/${['manzana','zanahoria','milk'][i]}.svg" alt="">`}</span>${c}</button>`).join('')}</div>`}
function storecard(){return `<button class="localcard" data-cat="Locales"><div class="storebanner photo"><img class="storebg" src="assets/hero/carta-shanghai.jpg?v=7" alt="" loading="lazy" decoding="async"><img class="storelogo" src="assets/logo-shanghai.jpg" alt="Chifa Shanghai"><span class="storebadge">Carta oficial</span></div><div class="storeinfo"><strong>Chifa Shanghai</strong><p>El sabor de siempre, ahora más cerca.</p><p>${icon('clock')} Delivery en vivo · Abancay</p></div></button>`}
function search(){return `<label class="search" style="margin:0">${icon('search')}<input id="search" aria-label="Buscar productos o locales" type="search" placeholder="¿Qué necesitas hoy?" value="${esc(query)}"></label>`}
function home(){return `<section>${sessionBar()}<div class="brand"><div class="wordmark">shanghai<span>EXPRESS</span></div><small>Tu ciudad.<br>En la puerta de casa.</small></div>${search()}<div id="results"></div><div id="homeContent">${slider()}${novedades()}<div class="sectiontitle"><h2>¿Qué se te antoja?</h2></div>${tiles()}<div class="sectiontitle"><h2>Lo más pedido</h2><button data-cat="Locales">Ver carta →</button></div><div class="scroller">${products.filter(p=>p.cat==='Locales').map(card).join('')}</div><div class="sectiontitle"><h2>De tu barrio</h2><button data-cat="Locales">Ver locales →</button></div><div class="scroller">${storecard()}<div class="localcard soon"><span class="eyebrow">MUY PRONTO</span><h3>Más negocios,<br>más Abancay.</h3><small>Nuevos aliados por descubrir</small></div></div><div class="sectiontitle"><h2>Fresco para tu día</h2><button data-cat="Frutas">Ver todo →</button></div><div class="scroller">${products.slice(0,4).map(card).join('')}</div><p class="footer-note">SHANGHAI EXPRESS<br>Delivery local en Abancay.</p></div></section>`}
function categoryPage(){const c=category||'Frutas';return `${head(c)}<section>${c==='Locales'||c==='Bocaditos'?`<div class="catbanner"><img src="assets/hero/${c==='Locales'?'rider':'bocaditos'}.jpg?v=7" alt="" decoding="async"><div><span class="eyebrow">${c==='Locales'?'Carta · Chifa Shanghai':'Novedades'}</span><strong>${c==='Locales'?'Del wok a tu puerta':'Bocaditos chinos'}</strong></div></div>`:''}<p class="pageintro">${c==='Locales'?'Los sabores y negocios de nuestra ciudad.':c==='Bocaditos'?'Bocaditos chinos de Chifa Shanghai, recién salidos de la cocina.':'Fresco, cercano y seleccionado para ti.'}</p><div class="chips">${categories.map(x=>`<button class="chip ${x===c?'active':''}" data-cat="${x}">${x}</button>`).join('')}</div>${c==='Locales'?storecard():''}<div class="sectiontitle"><h2>${c==='Locales'?'De la carta Shanghai':'Seleccionados para ti'}</h2></div><div class="products">${products.filter(p=>p.cat===c).map(card).join('')}</div>${c==='Bocaditos'?'<p class="sample"><span class="eventos">Bocaditos por cientos para eventos: <a href="tel:+51959688688">959 688 688</a></span></p>':''}${c==='Locales'?'<p><a href="https://docr2studio.github.io/chifa-shanghai/carta/" target="_blank" rel="noopener" style="color:var(--red);font-size:12px">Ver carta digital completa →</a></p>':''}</section>`}
function totalBlock(){const t=totals();return `<div class="totals"><div><span>Productos (${t.qty})</span><span>${money(t.subtotal)}</span></div><div><span>Delivery</span><span>${money(fee)}</span></div><div class="grand"><span>Total</span><span>${money(t.subtotal+fee)}</span></div></div>`}
function cartPage(){const t=totals();return `${head('Tu carrito')}<section>${!t.qty?`<div class="empty">${icon('bag')}<h2>Un antojo es un buen comienzo</h2><p>Encuentra algo rico para tu día.</p><button class="primary" data-go="home">Explorar productos</button></div>`:`<p class="pageintro">Una canasta, muchas cosas buenas.</p>${products.filter(p=>cart[p.id]).map(p=>`<article class="cartline"><img src="${productSrc(p)}" alt="${productAlt(p)}"><div class="detail"><h3>${p.name}</h3><small>${p.unit}</small><div class="quantity"><button data-minus="${p.id}" aria-label="Quitar una unidad de ${p.name}">−</button><span>${cart[p.id]}</span><button data-add="${p.id}" aria-label="Agregar una unidad de ${p.name}">+</button></div></div><span class="cart-price"><strong>${money(p.price*cart[p.id])}</strong></span></article>`).join('')}${totalBlock()}<button class="primary" data-go="checkout">Continuar con mi pedido →</button>`}</section>`}
function checkout(){return `${head('Últimos detalles')}<section><p class="pageintro">Completa tus datos para enviar tu pedido en vivo a Chifa Shanghai.</p><form id="checkoutForm"><label>Nombre<input name="name" placeholder="Tu nombre" required maxlength="80" autocomplete="off"></label><label>Celular<input name="phone" type="tel" inputmode="numeric" pattern="9[0-9]{8}" title="9 dígitos, empezando por 9" placeholder="Ej. 999999999" required maxlength="9" autocomplete="off" value="${esc(session?.phone||'')}"></label><label>Dirección en Abancay<input name="address" value="${esc(address)}" placeholder="Ej. Av. Arenas 123" required maxlength="160" autocomplete="off"></label><label>Referencia <span style="font-weight:400;color:var(--muted)">(opcional)</span><input name="reference" placeholder="Ej. Puerta azul, primer piso" maxlength="200" autocomplete="off"></label><fieldset><legend>¿Cómo pagarás?</legend><label class="payment"><input type="radio" name="payment" value="Efectivo" checked>Efectivo<small>Al recibir</small></label><label class="payment"><input type="radio" name="payment" value="Yape">Yape<small>Al entregar</small></label></fieldset>${totalBlock()}<button class="primary" type="submit" ${submittingOrder?'disabled':''}>${submittingOrder?'Enviando pedido…':`Solicitar pedido · ${money(totals().subtotal+fee)}`}</button></form></section>`}
function searchResults(){setTimeout(imgFade,0);const q=query.trim().toLocaleLowerCase('es');$('#homeContent').hidden=!!q;$('#results').innerHTML=q?`<div class="sectiontitle"><h2>Resultados</h2></div>${'chifa shanghai'.includes(q)?storecard():''}<div class="products" style="margin-top:15px">${products.filter(p=>(p.name+' '+p.cat+' '+p.unit).toLocaleLowerCase('es').includes(q)).map(card).join('')||'<p class="noresults">No encontramos ese producto. Prueba con “palta”, “leche” o “chaufa”.</p>'}</div>`:''}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.action)handleAction(b.dataset.action);else if(b.dataset.order){const selected=orders.find(o=>o.id===b.dataset.order&&o.owner===session?.id);if(selected){order=selected;liveData=order.lastLive||null;go('tracking')}}else if(b.dataset.go)go(b.dataset.go);else if(b.dataset.cat){category=b.dataset.cat;go('category')}else if(b.dataset.add)add(b.dataset.add);else if(b.dataset.minus)add(b.dataset.minus,-1)});
$('#address').onclick=()=>{$('#addressInput').value=address;$('#addressDialog').showModal()};$('#addressDialog').addEventListener('close',()=>{if($('#addressDialog').returnValue==='save'){address=$('#addressInput').value.trim();$('#addressText').textContent=address||'Elige tu dirección'}});document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));

const SESSION_KEY='shanghai-express:session:v2', GUEST_KEY='shanghai-express:guest:v2';
let session=null,orders=[],pendingPhone='',codeSent=false,loginError='',storageAvailable=true;
function readLocal(key,fallback){try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback}catch(e){storageAvailable=false;return fallback}}
function writeLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true}catch(e){storageAvailable=false;return false}}
function uniqueId(){return window.crypto?.randomUUID?.()||`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}

/* ===== Registro obligatorio de clientes con verificacion por codigo (Shanghai Express) ===== */
const AUTH_KEY='shanghai-express:auth:v3', REG_KEY='shanghai-express:registro:v3';
let regPending=null, regStage='form', regName='', regPhone='', regBusy=false, regMsg='', regMsgKind='bad', regPoll=null, regOffline=false, booting=true;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let regWaking=false;
function setWaking(on){if(regWaking===on)return;regWaking=on;if(page==='login'&&!booting)render()}
async function authApiOnce(path,opts,timeout){const ctrl=new AbortController();const t=setTimeout(()=>ctrl.abort(),timeout);try{const res=await fetch(MOTORIZADO_API+path,Object.assign({signal:ctrl.signal,cache:'no-store'},opts||{}));let d={};try{d=await res.json()}catch(e){}return {status:res.status,data:d}}finally{clearTimeout(t)}}
// Render gratuito puede tardar en despertar: reintenta ante fallos de red, 502/503/504 o respuestas no JSON.
async function authApi(path,opts){const waits=[0,2500,4000,6000,8000];let last=null;for(let i=0;i<waits.length;i++){if(waits[i])await sleep(waits[i]);try{const r=await authApiOnce(path,opts,i===0?20000:30000);if([502,503,504].includes(r.status)&&i<waits.length-1&&!(r.data&&r.data.error)){last=r;setWaking(true);continue}setWaking(false);return r}catch(e){last=e;if(i<waits.length-1)setWaking(true)}}setWaking(false);if(last&&typeof last.status==='number')return last;throw last||new Error('network')}
function fmtPhone(p){p=String(p||'');return p.length===9?p.slice(0,3)+' '+p.slice(3,6)+' '+p.slice(6):p}
function waIcon(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.1s.9 2.4 1 2.6a9.3 9.3 0 0 0 3.6 3.2c1.3.6 1.9.6 2.5.5.4-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2Z"/></svg>'}
function shieldIcon(){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.3 7.5 9.5 4.4-1.2 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/></svg>'}
function saveReg(){if(regPending)writeLocal(REG_KEY,regPending);else{try{localStorage.removeItem(REG_KEY)}catch(e){}}}
function clearOldSessions(){try{localStorage.removeItem(SESSION_KEY);localStorage.removeItem(GUEST_KEY)}catch(e){}}
function stopRegPoll(){if(regPoll){clearInterval(regPoll);regPoll=null}}
function startRegPoll(){stopRegPoll();if(!regPending)return;regPoll=setInterval(checkRegStatus,5000)}
async function checkRegStatus(){if(!regPending||page!=='login'){stopRegPoll();return}try{const r=await authApi('/api/customers/requests/'+encodeURIComponent(regPending.requestId),{headers:{'X-Request-Secret':regPending.secret}});if(r.status===404){regPending=null;saveReg();regStage='form';regMsg='Tu solicitud ya no está disponible. Vuelve a solicitar la verificación.';regMsgKind='bad';stopRegPoll();render();return}if(r.data&&r.data.request){const st=r.data.request.status;const prev=regStage;regPending=Object.assign({},regPending,r.data.request);saveReg();if(st!=='pending'){regStage=st==='verified'?'replaced':st;stopRegPoll();render()}else if(prev!=='waiting'){regStage='waiting';render()}}}catch(e){}}
function activateCustomer(token,customer){stopRegPoll();regPending=null;saveReg();writeLocal(AUTH_KEY,{token,customer});session={kind:'customer',id:customer.id,phone:customer.phone,name:customer.name,userNo:customer.userNo,token};cart={};address='';$('#addressText').textContent='Elige tu dirección';loadOwnOrders();loginError='';regMsg='';go('home')}
async function restoreAuth(){
  clearOldSessions();
  const auth=readLocal(AUTH_KEY,null);
  if(auth&&typeof auth.token==='string'&&/^[a-f0-9]{64}$/.test(auth.token)){
    try{const r=await authApi('/api/customers/session',{headers:{Authorization:'Bearer '+auth.token}});
      if(r.status===200&&r.data.customer){booting=false;activateCustomer(auth.token,r.data.customer);return}
      if(r.status===401){try{localStorage.removeItem(AUTH_KEY)}catch(e){}}
      else regOffline=true;
    }catch(e){regOffline=true}
  } else if(auth){try{localStorage.removeItem(AUTH_KEY)}catch(e){}}
  const pend=readLocal(REG_KEY,null);
  if(!session&&pend&&typeof pend.requestId==='string'&&typeof pend.secret==='string'){regPending=pend;regName=pend.name||'';regPhone=pend.phone||'';regStage=pend.status&&pend.status!=='pending'&&pend.status!=='verified'?pend.status:'waiting';if(regStage==='waiting')startRegPoll()}
  booting=false;page='login';render();if(regStage==='waiting'&&regPending)checkRegStatus();
}
function loginScreen(){
  const hero=(title,intro)=>'<div class="login-hero"><div class="login-logo"><img src="assets/logo-delivery.png?v=6" alt="Shanghai Express Delivery"></div><span class="eyebrow">Tu ciudad, más cerca</span><h1>'+title+'</h1><p class="login-intro">'+intro+'</p></div>';
  if(booting)return '<section class="login-screen">'+hero('Hola, qué bueno<br>tenerte por aquí.','Estamos preparando tu acceso.')+'<div class="login-sheet"><p class="reg-status"><span class="reg-pulse"></span>Verificando tu sesión…</p></div></section>';
  if(regPending&&regStage!=='form'){
    const p=regPending, label='Usuario '+esc(p.userNo||'');
    let body='';
    if(regStage==='waiting'){
      body='<div class="reg-steps"><span class="on"><i>1</i></span><b></b><span class="on"><i>2</i></span><b></b><span><i>3</i></span></div>'
      +'<div class="reg-wait"><span class="reg-ref">Solicitud · <strong>'+label+'</strong></span>'
      +'<p class="reg-status"><span class="reg-pulse"></span>Esperando tu código de verificación</p></div>'
      +'<a class="btn-wa" id="regWa" href="'+esc(p.waUrl||'#')+'" target="_blank" rel="noopener">'+waIcon()+' Enviar solicitud por WhatsApp</a>'
      +'<p class="reg-note">'+shieldIcon()+'<span>Envía tu solicitud por WhatsApp a Shanghai Express. Te responderemos con un código de 6 dígitos; escríbelo aquí abajo para activar tu perfil.</span></p>'
      +'<form id="verifyForm" class="reg-code"><label for="regCode">Código de verificación<input id="regCode" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" placeholder="······" required></label>'
      +(regMsg?'<p class="reg-msg '+regMsgKind+'" role="alert">'+esc(regMsg)+'</p>':'')
      +(regWaking?'<p class="reg-msg info" role="status">Conectando con Shanghai Express… El servidor está despertando, espera unos segundos.</p>':'')
      +'<button class="primary" type="submit" '+(regBusy?'disabled':'')+'>'+(regBusy?(regWaking?'Conectando…':'Verificando…'):'Verificar y entrar')+'</button></form>'
      +'<div class="reg-links"><button class="text" type="button" data-action="reg-restart">Cambiar mis datos</button></div>';
    } else {
      const txt=regStage==='rejected'?'Tu solicitud fue rechazada. Si crees que es un error, comunícate con Shanghai Express.':regStage==='expired'?'Tu código venció. Solicita una nueva verificación.':regStage==='locked'?'Se agotaron los intentos con ese código. Solicita una nueva verificación.':'Tu solicitud ya no está activa. Solicita una nueva verificación.';
      body='<div class="reg-wait"><span class="reg-ref">Solicitud · <strong>'+label+'</strong></span><p class="reg-msg bad" role="alert">'+txt+'</p></div>'
      +'<button class="primary" type="button" data-action="reg-restart" style="width:100%">Solicitar nueva verificación</button>';
    }
    return '<section class="login-screen">'+hero('Verifica tu<br>número.','Hola, '+esc(p.name||'')+'. Celular +51 '+esc(fmtPhone(p.phone))+'.')+'<div class="login-sheet">'+body+'</div></section>';
  }
  return '<section class="login-screen">'+hero('Hola, qué bueno<br>tenerte por aquí.','Regístrate con tu nombre y tu celular para pedir en Shanghai Express.')+'<div class="login-sheet">'
    +'<div class="reg-steps"><span class="on"><i>1</i> Tus datos</span><b></b><span><i>2</i> Verificación</span></div>'
    +'<form id="loginForm">'
    +'<div class="reg-field"><label for="regName">Nombre</label><input id="regName" name="name" autocomplete="name" maxlength="60" placeholder="Tu nombre" required value="'+esc(regName)+'"></div>'
    +'<div class="reg-field"><label for="loginPhone">Celular</label><div class="phone-field"><span>PE <b>+51</b></span><input id="loginPhone" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="9" pattern="9[0-9]{8}" placeholder="999 999 999" aria-describedby="loginHint" required value="'+esc(regPhone)+'"></div><p class="fieldhint" id="loginHint">Perú · 9 dígitos, empezando por 9.</p></div>'
    +(regMsg?'<p class="reg-msg '+regMsgKind+'" role="alert">'+esc(regMsg)+'</p>':(regOffline?'<p class="reg-msg info">No pudimos comprobar tu sesión. Revisa tu conexión.</p><button class="text" type="button" data-action="reg-retry-session">Reintentar</button>':''))
    +'<button class="primary" type="submit" '+(regBusy?'disabled':'')+'>'+(regBusy?(regWaking?'Conectando…':'Enviando…'):'Solicitar verificación')+'</button>'
    +(regWaking?'<p class="reg-msg info" role="status">Conectando con Shanghai Express… El servidor está despertando, espera unos segundos.</p>':'')
    +'</form>'
    +'<p class="reg-note">'+shieldIcon()+'<span>Para cuidar tu cuenta, cada registro se verifica con un código que te envía Shanghai Express por WhatsApp.</span></p>'
    +(!storageAvailable?'<p class="notice">El almacenamiento local no está disponible. Esta sesión solo durará mientras la pestaña esté abierta.</p>':'')+'</div></section>'
}
async function handleLogin(e){
  e.preventDefault();const f=new FormData(e.currentTarget);
  const name=String(f.get('name')||'').replace(/\s+/g,' ').trim(), phone=String(f.get('phone')||'').replace(/\D/g,'');
  regName=name;regPhone=phone;
  if(name.length<2){regMsg='Escribe tu nombre.';regMsgKind='bad';render();$('#regName')?.focus();return}
  if(!/^9\d{8}$/.test(phone)){regMsg='Escribe un celular peruano de 9 dígitos que empiece por 9.';regMsgKind='bad';render();$('#loginPhone')?.focus();return}
  regBusy=true;regMsg='';render();
  try{const r=await authApi('/api/customers/register',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,phone})});
    regBusy=false;
    if(r.status===200&&r.data.request&&r.data.secret){regPending=Object.assign({},r.data.request,{requestId:r.data.request.id,secret:r.data.secret});saveReg();regStage='waiting';regMsg='';render();startRegPoll();return}
    regMsg=r.data.error||'No pudimos enviar tu solicitud. Inténtalo de nuevo.';regMsgKind='bad';render();
  }catch(err){regBusy=false;regMsg='Sin conexión con Shanghai Express. Revisa tu internet e inténtalo de nuevo.';regMsgKind='bad';render()}
}
async function handleVerify(e){
  e.preventDefault();if(!regPending)return;
  const code=String(new FormData(e.currentTarget).get('code')||'').replace(/\D/g,'');
  if(!/^\d{6}$/.test(code)){regMsg='Escribe el código de 6 dígitos.';regMsgKind='bad';render();return}
  regBusy=true;regMsg='';render();
  try{const r=await authApi('/api/customers/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({requestId:regPending.requestId,secret:regPending.secret,code})});
    regBusy=false;
    if(r.status===200&&r.data.token&&r.data.customer){activateCustomer(r.data.token,r.data.customer);return}
    if(r.data.status&&r.data.status!=='pending'){regStage=r.data.status;stopRegPoll()}
    regMsg=r.data.error||'No pudimos verificar el código.';regMsgKind='bad';render();
  }catch(err){regBusy=false;regMsg='Sin conexión con Shanghai Express. Revisa tu internet e inténtalo de nuevo.';regMsgKind='bad';render()}
}
function regRestart(){stopRegPoll();if(regPending){regName=regPending.name||regName;regPhone=regPending.phone||regPhone}regPending=null;saveReg();regStage='form';regMsg='';render()}
function skipLogin(){}
function enterApp(next){session=next;cart={};address='';$('#addressText').textContent='Elige tu dirección';loadOwnOrders();go('home')}
function switchSession(){const auth=readLocal(AUTH_KEY,null);if(auth&&auth.token){authApi('/api/customers/logout',{method:'POST',headers:{Authorization:'Bearer '+auth.token}}).catch(()=>{})}try{localStorage.removeItem(AUTH_KEY)}catch(e){}session=null;order=null;liveData=null;orders=[];cart={};address='';regPending=null;saveReg();regStage='form';regMsg='';$('#addressText').textContent='Elige tu dirección';go('login')}
function sessionValid(s){return !!(s&&s.kind==='customer'&&typeof s.id==='string')}
function sessionBar(){return '<div class="sessionbar"><span>'+(session?.kind==='customer'?esc(session.name||'Cliente')+' · Usuario '+esc(session.userNo||'')+' · +51 ••••••'+esc(String(session.phone||'').slice(-3)):'')+'</span><button class="text" data-action="switch-session">Cambiar</button></div>'}

function ordersKey(){return `shanghai-express:orders:v2:${session.id}`}
function orderDedupeKey(o){return String(o?.serverId||o?.id||'').trim().toUpperCase()}
function dedupeOrders(list){
  const seen=new Map();
  for(const o of (list||[])){
    if(!o||typeof o.id!=='string')continue;
    const k=orderDedupeKey(o);
    if(!k)continue;
    const prev=seen.get(k);
    if(!prev){seen.set(k,o);continue}
    const prevScore=(prev.lastLive?2:0)+(prev.serverId?1:0);
    const curScore=(o.lastLive?2:0)+(o.serverId?1:0);
    if(curScore>prevScore||(curScore===prevScore&&(o.requestedAt||0)>(prev.requestedAt||0))){
      seen.set(k,o);
    }
  }
  return [...seen.values()].sort((a,b)=>(b.requestedAt||0)-(a.requestedAt||0)).slice(0,30);
}
function loadOwnOrders(){if(!session){orders=[];order=null;liveData=null;return}const saved=readLocal(ordersKey(),[]);const filtered=Array.isArray(saved)?saved.filter(o=>o&&o.owner===session.id&&typeof o.id==='string'&&Number.isFinite(o.requestedAt)&&typeof o.address==='string'&&Number.isFinite(o.total)):[];orders=dedupeOrders(filtered);order=orders[0]||null;liveData=order?.lastLive||null;if(order){address=order.address;$('#addressText').textContent=address}}
function saveOrders(){if(!session)return;orders=dedupeOrders(orders.filter(o=>o.owner===session.id));writeLocal(ordersKey(),orders)}

function fmtTime(ts){if(!ts)return '';try{return new Date(ts).toLocaleTimeString('es-PE',{hour:'numeric',minute:'2-digit',hour12:true})}catch(e){return ''}}
function normalizePeruWhatsApp(phone){const digits=String(phone||'').replace(/\D+/g,'');if(!digits)return '';if(digits.length===9&&digits.startsWith('9'))return '51'+digits;return digits}
function normalizeTelHref(phone){const clean=String(phone||'').replace(/[^\d+]/g,'');if(!clean)return '';if(/^9\d{8}$/.test(clean))return '+51'+clean;return clean}
function stepCopy(step,name){const r=name||'Tu motorizado';if(step==='accepted')return {title:`Cocinando · Carrera aceptada por ${r}`,sub:`Cocina sigue preparando tu pedido; ${r} ya aceptó la carrera`};if(step==='en_route')return {title:`Recogido · ${r} va en camino`,sub:'Tu pedido salió de cocina hacia tu dirección'};if(step==='arrived')return {title:'En el destino · En espera',sub:`${r} llegó a tu dirección y te espera afuera`};if(step==='completed')return {title:'Entregado y cancelado',sub:'¡Buen provecho!'};return {title:'Cocinando tu pedido',sub:'En cocina · buscando motorizado disponible'}}

function fmtDuration(ms){
  if(ms===null||ms===undefined||!isFinite(ms)||ms<0)return '00:00';
  const s=Math.floor(ms/1000);
  const h=Math.floor(s/3600),m=Math.floor((s%3600)/60),sec=s%60;
  const pad=n=>String(n).padStart(2,'0');
  return h>0?`${h}:${pad(m)}:${pad(sec)}`:`${pad(m)}:${pad(sec)}`;
}

function buildTimersHtml(timestamps,status){
  const ts=timestamps||{};
  const now=Date.now()+liveClockSkew;
  const createdAt=ts.createdAt?Number(ts.createdAt):(order?.requestedAt||null);
  const acceptedAt=ts.acceptedAt?Number(ts.acceptedAt):null;
  const enRouteAt=ts.enRouteAt?Number(ts.enRouteAt):null;
  const arrivedAt=ts.arrivedAt?Number(ts.arrivedAt):null;
  const completedAt=ts.completedAt?Number(ts.completedAt):null;
  const st=status||'pendiente';
  const isFinished=st==='completed'||st==='cancelado';

  function mk(label,start,end,activeSts){
    if(!start)return {label,state:'idle',start:'',ms:0};
    if(end)return {label,state:'done',start,ms:Math.max(0,end-start)};
    if(activeSts.indexOf(st)!==-1&&!isFinished)return {label,state:'running',start,ms:Math.max(0,now-start)};
    if(isFinished&&completedAt)return {label,state:'done',start,ms:Math.max(0,completedAt-start)};
    return {label,state:'running',start,ms:Math.max(0,now-start)};
  }

  const stages=[
    mk('Cocinando',createdAt,enRouteAt,['pendiente','accepted']),
    mk('Llevando',enRouteAt,arrivedAt,['en_route']),
    mk('En espera',arrivedAt,completedAt,['arrived']),
  ];
  const total=createdAt
    ?(completedAt?{label:'Tiempo total',state:'done',start:createdAt,ms:Math.max(0,completedAt-createdAt)}
      :{label:'Tiempo total',state:isFinished?'done':'running',start:createdAt,ms:Math.max(0,now-createdAt)})
    :{label:'Tiempo total',state:'idle',start:'',ms:0};

  const cell=(c,extra='')=>`<div class="xt-cell ${c.state}${extra}"><span class="xt-lbl">${c.label}</span><strong class="xt-val" data-xt-state="${c.state}" data-xt-start="${c.start}">${c.state==='idle'?'00:00':fmtDuration(c.ms)}</strong></div>`;
  return `<div class="xtimers xtimers-4" aria-label="Cronómetro del pedido">${stages.map(s=>cell(s)).join('')}${cell(total,' xt-total')}</div>`;
}

function tickExpressTimers(){
  if(page!=='tracking')return;
  const now=Date.now()+liveClockSkew;
  document.querySelectorAll('.xt-val[data-xt-state="running"]').forEach(el=>{
    const start=Number(el.getAttribute('data-xt-start'));
    if(start)el.textContent=fmtDuration(Math.max(0,now-start));
  });
}

function unreadRiderCount(d){
  const oid=order?.serverId||'';
  if(!oid)return 0;
  const msgs=Array.isArray(d?.messages)?d.messages:chatMessages;
  const totalRider=msgs.filter(m=>m.sender==='rider').length;
  const read=chatReadRiderCounts.get(oid)||0;
  return chatOpen&&chatOrderId===oid?0:Math.max(0,totalRider-read);
}

function driverCard(d){
  const name=d?.riderName||'Motorizado asignado';
  const plate=(d?.riderPlate||'').trim();
  const phone=(d?.riderPhone||'').trim();
  const tel=normalizeTelHref(phone);
  const unread=unreadRiderCount(d);
  const chatBtn=`<button type="button" class="driver-btn btn-chat" data-action="open-chat">${icon('chat')} Chatear${unread?`<span class="chat-badge">${unread}</span>`:''}</button>`;
  const callBtn=`<button type="button" class="driver-btn btn-call" data-action="open-call">${icon('phone')} Llamar</button>`;
  return `<article class="assigned-card"><div class="assigned-top"><div class="assigned-avatar" aria-hidden="true">${icon('bike')}</div><div><small class="driver-label">TU MOTORIZADO ASIGNADO</small><h2>${esc(name)}</h2>${plate?`<p class="driver-plate"><span>${esc(plate)}</span></p>`:''}</div></div><div class="driver-actions">${chatBtn}${callBtn}</div></article>`;
}

function historyBlock(){
  const curKey=orderDedupeKey(order);
  const previous=dedupeOrders(orders).filter(o=>o.id!==order?.id&&orderDedupeKey(o)!==curKey);
  return previous.length?`<div class="sectiontitle"><h2>Tus otros pedidos</h2></div><div class="order-history">${previous.map(o=>{const st=o.lastLive?.stepStatus||(o.serverId?'pendiente':'sin_enviar');const lbl=STEP_LABELS[st]||(o.serverId?'En proceso':'Pendiente de envío');return `<button class="history-row" data-order="${esc(o.id)}"><span><strong>#${esc(o.serverId||o.id.slice(-6).toUpperCase())}</strong><small>${esc(lbl)}</small></span><b>${money(o.total)} →</b></button>`}).join('')}</div>`:'';
}

function waitingScreen(){
  const code=order.serverId||order.id.slice(-6).toUpperCase();
  const isError=order.syncState==='error';
  const isSending=order.syncState==='sending';
  const ts=(liveData&&liveData.timestamps)||(order.lastLive&&order.lastLive.timestamps)||{createdAt:order.requestedAt};
  return `${head('Seguimiento en vivo')}<section class="waiting-screen"><span class="livepill waiting">${isError?'SIN CONEXIÓN':isSending?'ENVIANDO PEDIDO':'EN VIVO · COCINANDO'}</span><div class="waiting-visual"><div class="radar r1"></div><div class="radar r2"></div><div class="radar r3"></div><div class="waiting-bike">${icon('bike')}</div></div><h1>${isError?'No pudimos conectar con el servidor':'Cocinando tu pedido — Buscando motorizado'}</h1><p>${isError?'Verifica tu conexión e inténtalo de nuevo para enviar tu pedido al equipo de reparto.':'Tu pedido ya está en el sistema de Chifa Shanghai. En cuanto un motorizado lo acepte, verás su nombre y su ubicación GPS aquí en tiempo real.'}</p>${isError?`<button class="primary" data-action="retry-send">Reintentar envío</button>`:`<div class="waiting-dots" role="status" aria-label="Esperando motorizado"><i></i><i></i><i></i></div>`}<div id="timersSlot" style="width:100%">${buildTimersHtml(ts,'pendiente')}</div><div class="waiting-summary"><span>Pedido #${esc(code)}</span><strong>${money(order.total)}</strong><small>${esc(order.address)}${order.reference?' · '+esc(order.reference):''}</small></div><button class="text" data-go="home">Volver al inicio mientras espero</button>${historyBlock()}</section>`;
}

function tracking(){
  if(!order)return `${head('Mis pedidos')}<section><div class="empty">${icon('bike')}<h2>Tu próximo pedido empieza aquí</h2><p>Cuando hagas un pedido verás su estado y el GPS real de tu motorizado aquí.</p><button class="primary" data-go="home">Ir al inicio</button></div></section>`;
  const d=liveData&&liveData.found?liveData:(order.lastLive||null);
  const assigned=!!(d&&d.assigned&&d.stepStatus&&d.stepStatus!=='pendiente');
  if(!order.serverId||!assigned)return waitingScreen();

  const step=d.stepStatus||'accepted';
  const idx=STEP_INDEX[step]??0;
  const copy=stepCopy(step,d.riderName);
  const ts=d.timestamps||{createdAt:order.requestedAt};
  const pillClass=step==='completed'?'livepill done':'livepill';
  const pillText=step==='completed'?'PEDIDO ENTREGADO':(d.last&&d.gpsActive?'GPS EN VIVO':'EN VIVO · CONECTADO');
  const speedText=step==='completed'?'Entrega completada':(d.last&&d.last.spd!=null?`${Math.round(d.last.spd*3.6)} km/h`:(d.last?'GPS activo':'Esperando GPS'));
  const stepsMeta=[
    ['Carrera aceptada',fmtTime(ts.acceptedAt)],
    ['Recogido · En camino',fmtTime(ts.enRouteAt)],
    ['En destino',fmtTime(ts.arrivedAt)],
    ['Entregado y cancelado',fmtTime(ts.completedAt)],
  ];

  return `<div class="trackingtitle"><span id="livePill" class="${pillClass}">${pillText}</span><h1 id="trackingStatus" aria-live="polite">${esc(copy.title)}</h1><p id="trackingSub" class="tracking-sub">${esc(copy.sub)}</p><p>Pedido #${esc(order.serverId)} · Abancay</p></div><section class="tracking-driver" id="driverSlot">${driverCard(d)}</section><div class="mapwrap"><div id="map"><div class="mapfallback">Cargando mapa de Abancay…</div></div></div><p class="mapnote" id="mapNote">${d.last?esc(d.riderName||'Tu motorizado')+' · ubicación GPS en tiempo real.':'Esperando señal GPS del motorizado…'}</p><section><div id="timersSlot">${buildTimersHtml(ts,step)}</div><div class="eta"><div><small>ESTADO DEL REPARTO</small><strong id="eta">${esc(speedText)}</strong></div><span style="color:var(--red)">${icon('clock')}</span></div><div class="steps">${stepsMeta.map(([lbl,t],i)=>`<div class="step ${i<=idx?'done':''}" data-step="${i}">${lbl}<small data-step-time="${i}">${esc(t)}</small></div>`).join('')}</div><div class="notice">Entrega a: <strong>${esc(order.address)}</strong>${order.reference?' · '+esc(order.reference):''}<br>Pago: ${esc(order.payment)} · ${money(order.total)}</div><button class="text" data-go="home">Seguir explorando</button>${historyBlock()}</section>`;
}

function initLiveMap(){
  if(!window.L){const m=$('#map');if(m)m.innerHTML='<div class="mapfallback">Mapa no disponible. El seguimiento continúa en vivo.</div>';return}
  map=L.map('map',{zoomControl:false,scrollWheelZoom:false}).setView(CHIFA_COORDS,16);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(map);
  L.control.zoom({position:'bottomright'}).addTo(map);
  const storeIcon=L.divIcon({className:'map-pin pin-store',html:icon('store'),iconSize:[34,34],iconAnchor:[17,17]});
  L.marker(CHIFA_COORDS,{icon:storeIcon}).addTo(map).bindPopup('Chifa Shanghai · Punto de recojo');
  liveTrail=L.polyline([],{color:'#d9a93a',weight:4,opacity:.9}).addTo(map);
  if(liveData&&liveData.last)updateMapWithLive(liveData);
}

function updateMapWithLive(d){
  if(!map||!window.L||!d||!d.last||!Number.isFinite(d.last.lat)||!Number.isFinite(d.last.lng))return;
  const ll=[d.last.lat,d.last.lng];
  if(!rider){
    rider=L.marker(ll,{icon:L.divIcon({className:'rider',html:icon('bike'),iconSize:[44,44],iconAnchor:[22,22]}),zIndexOffset:1000}).addTo(map).bindPopup(esc(d.riderName||'Motorizado'));
    const bounds=L.latLngBounds([CHIFA_COORDS,ll]);
    map.fitBounds(bounds.pad(.28),{maxZoom:17});
  }else{
    glideRider(ll);
  }
  if(liveTrail){
    const pts=(d.trail||[]).filter(p=>Number.isFinite(p.lat)&&Number.isFinite(p.lng)).map(p=>[p.lat,p.lng]);
    liveTrail.setLatLngs(pts.length>=2?pts:[]);
  }
}

function glideRider(to){
  if(!rider)return;
  const from=rider.getLatLng();
  if(rider._glide)cancelAnimationFrame(rider._glide);
  const start=performance.now(),dur=900;
  const step=now=>{
    const k=Math.min(1,(now-start)/dur),e=1-Math.pow(1-k,3);
    rider.setLatLng([from.lat+(to[0]-from.lat)*e,from.lng+(to[1]-from.lng)*e]);
    if(k<1)rider._glide=requestAnimationFrame(step);
  };
  rider._glide=requestAnimationFrame(step);
}

function liveFetch(path,opts,ms){
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),ms||10000);
  return fetch(MOTORIZADO_API+path,Object.assign({signal:ctrl.signal,cache:'no-store'},opts||{})).finally(()=>clearTimeout(t));
}

function stopLiveRider(){
  if(!liveLink)return;
  clearInterval(liveLink.poll);
  try{liveLink.es&&liveLink.es.close()}catch(e){}
  liveLink=null;
}

function connectLiveRider(){
  stopLiveRider();
  if(page!=='tracking'||!order||!order.serverId)return;
  const id=encodeURIComponent(order.serverId);
  const link={es:null,poll:null};
  liveLink=link;
  const pollOnce=()=>liveFetch('/api/rider/live?id='+id,null,8000)
    .then(r=>r.ok?r.json():null)
    .then(d=>{
      if(liveLink===link&&d){
        applyLiveUpdate(d);
        if(d.activeCall&&d.activeCall.state==='ringing'&&d.activeCall.caller==='rider'&&xcallState==='idle'){
          pollExpressCallSignals();
        }
      }
    })
    .catch(()=>{});
  link.poll=setInterval(pollOnce,2000);
  pollOnce();
  try{
    link.es=new EventSource(MOTORIZADO_API+'/api/rider/stream?id='+id);
    ['snapshot','update'].forEach(ev=>link.es.addEventListener(ev,e=>{
      if(liveLink!==link)return;
      try{applyLiveUpdate(JSON.parse(e.data))}catch(_){}
    }));
    link.es.addEventListener('message',e=>{
      if(liveLink!==link)return;
      try{
        const payload=JSON.parse(e.data);
        if(payload&&Array.isArray(payload.messages)){
          syncExpressMessages(payload.messages);
          const slot=$('#driverSlot');
          if(slot&&liveData&&liveData.assigned)slot.innerHTML=driverCard(liveData);
        }
      }catch(_){}
    });
    link.es.addEventListener('call',e=>{
      if(liveLink!==link)return;
      try{
        const payload=JSON.parse(e.data);
        if(payload&&payload.signal)handleExpressCallSignal(payload.signal);
      }catch(_){}
    });
  }catch(e){}
}

function dropMissingOrder(sid){
  if(!sid)return false;
  const before=orders.length;
  orders=orders.filter(o=>String(o.serverId||'')!==String(sid));
  if(orders.length===before)return false;
  const wasCurrent=!!order&&String(order.serverId||'')===String(sid);
  saveOrders();
  if(wasCurrent){
    stopLiveRider();
    order=orders[0]||null;
    liveData=order?.lastLive||null;
    if(page==='tracking'){if(order)render();else go('home')}
  }
  return true;
}
function applyLiveUpdate(d){
  if(d&&d.found===false&&d.id){dropMissingOrder(d.id);return}
  if(!d||!d.found||!order||page!=='tracking')return;
  if(d.serverTime)liveClockSkew=d.serverTime-Date.now();
  if(Array.isArray(d.messages))syncExpressMessages(d.messages);
  const prevAssigned=!!(liveData&&liveData.assigned&&liveData.stepStatus&&liveData.stepStatus!=='pendiente');
  const nowAssigned=!!(d.assigned&&d.stepStatus&&d.stepStatus!=='pendiente');
  liveData=d;
  order.lastLive=d;
  saveOrders();

  // Transition between waiting screen and assigned tracking view
  if(prevAssigned!==nowAssigned){
    render();
    return;
  }
  if(!nowAssigned){
    const tSlot=$('#timersSlot');
    if(tSlot)tSlot.innerHTML=buildTimersHtml(d.timestamps||{createdAt:order.requestedAt},'pendiente');
    return;
  }

  // Update live UI in place without destroying the Leaflet map
  const step=d.stepStatus||'accepted';
  const idx=STEP_INDEX[step]??0;
  const copy=stepCopy(step,d.riderName);
  const st=$('#trackingStatus'); if(st)st.textContent=copy.title;
  const sub=$('#trackingSub'); if(sub)sub.textContent=copy.sub;
  const slot=$('#driverSlot'); if(slot)slot.innerHTML=driverCard(d);
  const pill=$('#livePill');
  if(pill){
    pill.className=step==='completed'?'livepill done':'livepill';
    pill.textContent=step==='completed'?'PEDIDO ENTREGADO':(d.last&&d.gpsActive?'GPS EN VIVO':'EN VIVO · CONECTADO');
  }
  const eta=$('#eta');
  if(eta){
    eta.textContent=step==='completed'?'Entrega completada':(d.last&&d.last.spd!=null?`${Math.round(d.last.spd*3.6)} km/h`:(d.last?'GPS activo':'Esperando GPS'));
  }
  const ts=d.timestamps||{createdAt:order.requestedAt};
  const tSlot=$('#timersSlot');
  if(tSlot)tSlot.innerHTML=buildTimersHtml(ts,step);
  const times=[fmtTime(ts.acceptedAt),fmtTime(ts.enRouteAt),fmtTime(ts.arrivedAt),fmtTime(ts.completedAt)];
  document.querySelectorAll('[data-step]').forEach((el,i)=>el.classList.toggle('done',i<=idx));
  document.querySelectorAll('[data-step-time]').forEach((el,i)=>{el.textContent=times[i]||''});

  const note=$('#mapNote');
  if(note){
    if(d.last){
      const age=Math.max(0,Math.round((Date.now()-(d.last.t||Date.now()))/1000));
      note.textContent=`${d.riderName||'Tu motorizado'} · GPS real actualizado hace ${age} s.`;
    }else{
      note.textContent='Esperando señal GPS del motorizado…';
    }
  }
  updateMapWithLive(d);
}

async function sendOrderToMotorizadoApp(o){
  o.syncState='sending';
  saveOrders();
  if(page==='tracking'&&order?.id===o.id)render();
  try{
    const r=await liveFetch('/api/orders',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({
        items:(o.items||[]).map(i=>({name:i.name,qty:i.qty,price:i.price})),
        total:o.total,
        customerName:o.customerName||'',
        phone:o.phone||'',
        address:o.address||'',
        notes:o.reference||'',
        payment:o.payment,
        source:'express'
      })
    },35000);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const d=await r.json();
    if(d&&d.ok&&typeof d.id==='string'){
      o.serverId=d.id;
      o.syncState='sent';
      if(d.serverTime)liveClockSkew=d.serverTime-Date.now();
      const srvCreated=d.order?.timestamps?.createdAt||d.order?.createdAt||Date.now();
      o.lastLive={found:true,assigned:false,stepStatus:'pendiente',orderStatus:'pendiente',riderName:null,riderPlate:'',riderPhone:'',timestamps:{createdAt:srvCreated,acceptedAt:null,enRouteAt:null,arrivedAt:null,completedAt:null},messages:[],last:null,trail:[]};
      saveOrders();
      if(order?.id===o.id){
        liveData=o.lastLive;
        if(page==='tracking')render();
      }
      return true;
    }
    throw new Error('Respuesta invalida');
  }catch(e){
    o.syncState='error';
    saveOrders();
    if(page==='tracking'&&order?.id===o.id)render();
    return false;
  }
}

function render(){
  stopLiveRider();
  if(map){map.remove();map=null}
  rider=null;liveTrail=null;
  document.body.classList.toggle('login-open',page==='login');
  document.body.classList.remove('call-open','chat-open');
  nav();dock();
  main.innerHTML=page==='login'?loginScreen():page==='home'?home():page==='category'?categoryPage():page==='categories'?`${head('Explora Abancay')}<section>${tiles()}<div class="sectiontitle"><h2>Tu primer local</h2></div>${storecard()}</section>`:page==='cart'?cartPage():page==='checkout'?checkout():tracking();
  if(page==='login'){if($('#loginForm'))$('#loginForm').addEventListener('submit',handleLogin);if($('#verifyForm'))$('#verifyForm').addEventListener('submit',handleVerify);return}
  main.classList.remove('enter');void main.offsetWidth;main.classList.add('enter');
  if(page==='home')initSlider();else clearInterval(sliderTimer);
  revealCards();imgFade();
  if(page==='home'){$('#search').addEventListener('input',e=>{query=e.target.value;searchResults()});searchResults()}
  if(page==='checkout')$('#checkoutForm').addEventListener('submit',submitOrder);
  if(page==='tracking'&&order&&order.serverId){
    const d=liveData&&liveData.found?liveData:(order.lastLive||null);
    if(d&&d.assigned&&d.stepStatus&&d.stepStatus!=='pendiente')initLiveMap();
    connectLiveRider();
  }
}

function go(p){if(!session&&p!=='login')p='login';if(p==='checkout'&&!totals().qty)p='cart';page=p;render();window.scrollTo(0,0)}

async function submitOrder(e){
  e.preventDefault();
  if(submittingOrder||!session||!totals().qty){if(!totals().qty)go('cart');return}
  submittingOrder=true;
  const f=new FormData(e.currentTarget),id=uniqueId();
  order={
    id,
    owner:session.id,
    customerName:String(f.get('name')||'').trim(),
    phone:String(f.get('phone')||'').trim(),
    reference:String(f.get('reference')||'').trim(),
    address:String(f.get('address')||'').trim(),
    payment:f.get('payment')==='Yape'?'Yape':'Efectivo',
    total:totals().subtotal+fee,
    requestedAt:Date.now(),
    syncState:'sending',
    items:products.filter(p=>cart[p.id]).map(p=>({name:p.name,qty:cart[p.id],price:p.price}))
  };
  liveData=null;
  orders.unshift(order);saveOrders();
  address=order.address;$('#addressText').textContent=address;
  cart={};
  submittingOrder=false;
  go('tracking');
  await sendOrderToMotorizadoApp(order);
}

function ensureChatModal(){
  let modal=$('#expressChatModal');
  if(modal)return modal;
  modal=document.createElement('div');
  modal.id='expressChatModal';
  modal.className='xchat-modal';
  modal.hidden=true;
  modal.innerHTML=`<div class="xchat-backdrop" data-close-chat="1"></div><div class="xchat-sheet" role="dialog" aria-modal="true" aria-label="Chat con tu motorizado"><div class="xchat-head"><div><strong id="xchatTitle">Chat en vivo</strong><small id="xchatSub">Conectado con tu motorizado</small></div><button type="button" class="xchat-close" data-close-chat="1" aria-label="Cerrar chat"><svg class="icon" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="xchat-msgs" id="xchatMsgs"></div><form class="xchat-form" id="xchatForm" autocomplete="off"><input id="xchatInput" placeholder="Escribe un mensaje a tu motorizado..." maxlength="400" required><button type="submit" class="xchat-send" id="xchatSend" aria-label="Enviar"><svg class="icon" viewBox="0 0 24 24"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z"/></svg></button></form></div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{if(e.target.closest('[data-close-chat]'))closeExpressChat()});
  modal.querySelector('#xchatForm').addEventListener('submit',sendExpressChatMessage);
  return modal;
}

function renderExpressChatMessages(){
  const box=$('#xchatMsgs');
  if(!box)return;
  if(!chatMessages.length){
    box.innerHTML='<div class="xchat-empty">Aún no hay mensajes. Escribe aquí para coordinar con tu motorizado en tiempo real.</div>';
    return;
  }
  box.innerHTML=chatMessages.map(m=>`<div class="xchat-bubble ${m.sender==='client'?'me':'them'}"><div class="xchat-meta">${esc(m.senderName||(m.sender==='client'?'Tú':'Motorizado'))} · ${esc(fmtTime(m.at))}</div><div class="xchat-txt">${esc(m.text)}</div></div>`).join('');
  box.scrollTop=box.scrollHeight;
}

function syncExpressMessages(msgs){
  if(!Array.isArray(msgs)||!order?.serverId)return;
  chatMessages=msgs;
  if(chatOpen&&chatOrderId===order.serverId){
    const totalRider=msgs.filter(m=>m.sender==='rider').length;
    chatReadRiderCounts.set(order.serverId,totalRider);
    renderExpressChatMessages();
  }
}

async function openExpressChat(){
  if(!order?.serverId)return;
  const modal=ensureChatModal();
  chatOpen=true;
  chatOrderId=order.serverId;
  const d=liveData||order.lastLive||{};
  const title=$('#xchatTitle'),sub=$('#xchatSub');
  if(title)title.textContent=`Chat con ${d.riderName||'tu motorizado'}`;
  if(sub)sub.textContent=`Pedido #${order.serverId} · en tiempo real`;
  chatMessages=Array.isArray(d.messages)?d.messages:chatMessages;
  const totalRider=chatMessages.filter(m=>m.sender==='rider').length;
  chatReadRiderCounts.set(order.serverId,totalRider);
  renderExpressChatMessages();
  modal.hidden=false;
  document.body.classList.add('chat-open');
  const slot=$('#driverSlot');
  if(slot&&liveData&&liveData.assigned)slot.innerHTML=driverCard(liveData);
  setTimeout(()=>{const inp=$('#xchatInput');if(inp)inp.focus()},60);
  try{
    const r=await liveFetch(`/api/orders/${encodeURIComponent(order.serverId)}/messages`,{},8000);
    if(r.ok){
      const data=await r.json();
      if(data&&Array.isArray(data.messages))syncExpressMessages(data.messages);
    }
  }catch(_){}
}

function closeExpressChat(){
  chatOpen=false;
  const modal=$('#expressChatModal');
  if(modal)modal.hidden=true;
  document.body.classList.remove('chat-open');
}

async function sendExpressChatMessage(e){
  e.preventDefault();
  if(!order?.serverId)return;
  const inp=$('#xchatInput'),btn=$('#xchatSend');
  const text=(inp?.value||'').trim();
  if(!text)return;
  if(btn)btn.disabled=true;
  try{
    const r=await liveFetch(`/api/orders/${encodeURIComponent(order.serverId)}/messages`,{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body:JSON.stringify({text,sender:'client',senderName:order.customerName||'Cliente'})
    },10000);
    if(!r.ok)throw new Error('HTTP '+r.status);
    const data=await r.json();
    if(inp)inp.value='';
    if(data&&Array.isArray(data.messages)){
      syncExpressMessages(data.messages);
      if(liveData)liveData.messages=data.messages;
    }
  }catch(_){
    toast('No se pudo enviar el mensaje. Intenta de nuevo.');
  }finally{
    if(btn)btn.disabled=false;
    if(inp)inp.focus();
  }
}

// ---------- Llamada de voz en la misma página (WebRTC + respaldo telefónico) ----------
const XRTC_CONFIG={iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]};
let xcallState='idle',xcallId=null,xcallSeq=0,xcallConnectedAt=null,xcallError='',xcallMuted=false;
let xcallPc=null,xcallLocalStream=null,xcallPendingOffer=null,xcallIceQueue=[];
let xcallPollTimer=null,xcallRingTimer=null,xcallClockTimer=null,xAudioCtx=null;

function xPlayRingtone(){
  try{
    const AC=window.AudioContext||window.webkitAudioContext;
    if(!AC)return;
    if(!xAudioCtx)xAudioCtx=new AC();
    if(xAudioCtx.state==='suspended')xAudioCtx.resume();
    const now=xAudioCtx.currentTime;
    [440,554.37,659.25].forEach((freq,idx)=>{
      const osc=xAudioCtx.createOscillator(),gain=xAudioCtx.createGain();
      osc.type='triangle';
      osc.frequency.setValueAtTime(freq,now+idx*0.16);
      gain.gain.setValueAtTime(0.0001,now+idx*0.16);
      gain.gain.exponentialRampToValueAtTime(0.14,now+idx*0.16+0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001,now+idx*0.16+0.25);
      osc.connect(gain);gain.connect(xAudioCtx.destination);
      osc.start(now+idx*0.16);osc.stop(now+idx*0.16+0.28);
    });
  }catch(_){}
  try{if(navigator.vibrate)navigator.vibrate([240,120,240])}catch(_){}
}
function xStartRing(){xStopRing();xPlayRingtone();xcallRingTimer=setInterval(()=>{if(xcallState==='incoming')xPlayRingtone();else xStopRing()},2400)}
function xStopRing(){if(xcallRingTimer){clearInterval(xcallRingTimer);xcallRingTimer=null}}
function xStartClock(){if(xcallClockTimer)clearInterval(xcallClockTimer);xcallClockTimer=setInterval(()=>{const el=$('#xcallTimer');if(el&&xcallConnectedAt&&xcallState==='connected')el.textContent=fmtDuration(Date.now()-xcallConnectedAt)},1000)}
function xStopClock(){if(xcallClockTimer){clearInterval(xcallClockTimer);xcallClockTimer=null}}

function ensureExpressCallModal(){
  let modal=$('#expressCallModal');
  if(modal)return modal;
  modal=document.createElement('div');
  modal.id='expressCallModal';
  modal.className='xcall-modal';
  modal.hidden=true;
  modal.innerHTML=`<div class="xcall-backdrop" data-close-call="1"></div><div class="xcall-sheet" role="dialog" aria-modal="true" aria-label="Llamada con tu motorizado"><div class="xcall-head"><div><strong id="xcallTitle">Llamar a tu motorizado</strong><small id="xcallSub">Llamada directa dentro de esta página</small></div><button type="button" class="xcall-close" data-close-call="1" aria-label="Cerrar"><svg class="icon" viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg></button></div><div class="xcall-body" id="xcallBody"></div><audio id="expressRemoteAudio" autoplay playsinline></audio></div>`;
  document.body.appendChild(modal);
  modal.addEventListener('click',e=>{
    if(e.target.closest('[data-close-call]')&&xcallState==='idle')closeExpressCall();
    else if(e.target.closest('#btnXcallStart'))startExpressCall();
    else if(e.target.closest('#btnXcallAnswer'))answerExpressCall();
    else if(e.target.closest('#btnXcallReject'))rejectExpressCall();
    else if(e.target.closest('#btnXcallHangup'))hangupExpressCall();
    else if(e.target.closest('#btnXcallMute'))toggleExpressMute();
  });
  return modal;
}

function renderExpressCallModal(){
  const body=$('#xcallBody');if(!body)return;
  const d=liveData||order?.lastLive||{};
  const rName=d.riderName||'tu motorizado';
  const phone=(d.riderPhone||'').trim();
  const tel=normalizeTelHref(phone);
  const wa=normalizePeruWhatsApp(phone);
  const title=$('#xcallTitle'),sub=$('#xcallSub');
  if(title)title.textContent=`Llamar a ${rName}`;
  if(sub)sub.textContent=order?.serverId?`Pedido #${order.serverId} · Voz en vivo`:'Voz en vivo';

  const errHtml=xcallError?`<div class="xcall-err">${esc(xcallError)}</div>`:'';
  const fbHtml=(tel||wa)
    ?`<div class="xcall-fallback"><small>O usa acceso rápido directo:</small><div class="xcall-fb-row">${tel?`<a class="xcall-fb-btn" href="tel:${esc(tel)}">${icon('phone')} Llamada telefónica (${esc(phone)})</a>`:''}${wa?`<a class="xcall-fb-btn wa" href="https://wa.me/${esc(wa)}" target="_blank" rel="noopener">WhatsApp</a>`:''}</div></div>`
    :`<div class="xcall-fallback"><small>La llamada de voz aquí funciona directo por internet sin necesitar número telefónico.</small></div>`;

  if(xcallState==='incoming'){
    body.innerHTML=`${errHtml}<div class="xcall-status ringing"><div class="xcall-ring-ic">${icon('phone')}</div><strong>${esc(rName)} te está llamando</strong><span>Contesta para hablar por voz aquí mismo</span></div><div class="xcall-actions"><button type="button" class="xcall-btn answer" id="btnXcallAnswer">${icon('phone')} Contestar</button><button type="button" class="xcall-btn hangup" id="btnXcallReject">Rechazar</button></div>${fbHtml}`;
    return;
  }
  if(xcallState==='calling'||xcallState==='connecting'){
    body.innerHTML=`${errHtml}<div class="xcall-status ringing"><div class="xcall-ring-ic">${icon('phone')}</div><strong>${xcallState==='calling'?('Llamando a '+esc(rName)+'…'):'Conectando audio…'}</strong><span>Esperando que ${esc(rName)} conteste en su panel</span></div><div class="xcall-actions"><button type="button" class="xcall-btn hangup" id="btnXcallHangup">Colgar</button></div>${fbHtml}`;
    return;
  }
  if(xcallState==='connected'){
    const dur=xcallConnectedAt?fmtDuration(Date.now()-xcallConnectedAt):'00:00';
    body.innerHTML=`${errHtml}<div class="xcall-status live"><div class="xcall-ring-ic live">${icon('phone')}</div><strong>Conectado con ${esc(rName)}</strong><span>En llamada · <b id="xcallTimer">${dur}</b></span></div><div class="xcall-actions"><button type="button" class="xcall-btn mute ${xcallMuted?'on':''}" id="btnXcallMute">${xcallMuted?'Micrófono silenciado':'Silenciar micrófono'}</button><button type="button" class="xcall-btn hangup" id="btnXcallHangup">Colgar</button></div>`;
    return;
  }
  body.innerHTML=`${errHtml}<div class="xcall-status"><strong>Llamada de voz en esta misma página</strong><span>Habla directo con ${esc(rName)} sin salir de Shanghai Express.</span></div><div class="xcall-actions"><button type="button" class="xcall-btn primary" id="btnXcallStart">${icon('phone')} Llamar por voz aquí</button></div>${fbHtml}`;
}

function openExpressCall(){
  if(!order?.serverId)return;
  const modal=ensureExpressCallModal();
  xcallError='';
  modal.hidden=false;
  document.body.classList.add('call-open');
  renderExpressCallModal();
  adjustExpressCallPoll(1000);
}

function closeExpressCall(){
  const modal=$('#expressCallModal');
  if(modal)modal.hidden=true;
  document.body.classList.remove('call-open');
  if(xcallState==='idle')adjustExpressCallPoll(0);
}

function xPostCall(payload){
  if(!order?.serverId)return Promise.resolve(null);
  return liveFetch(`/api/orders/${encodeURIComponent(order.serverId)}/call`,{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(Object.assign({from:'client',callerName:order.customerName||'Cliente'},payload||{}))
  },10000).then(r=>r.ok?r.json():null);
}

function xCreatePc(){
  const conn=new RTCPeerConnection(XRTC_CONFIG);
  conn.onicecandidate=e=>{if(e.candidate)xPostCall({action:'ice',callId:xcallId,candidate:e.candidate.toJSON?e.candidate.toJSON():e.candidate}).catch(()=>{})};
  conn.ontrack=e=>{const a=$('#expressRemoteAudio');if(a&&e.streams&&e.streams[0]){a.srcObject=e.streams[0];a.play().catch(()=>{})}};
  conn.onconnectionstatechange=()=>{
    if(!xcallPc||xcallPc!==conn)return;
    if(conn.connectionState==='connected'){xcallState='connected';if(!xcallConnectedAt)xcallConnectedAt=Date.now();xStopRing();xStartClock();renderExpressCallModal()}
    else if(['failed','disconnected','closed'].includes(conn.connectionState)){if(xcallState==='connected'||xcallState==='connecting'){toast('Llamada finalizada');cleanupExpressCall(false)}}
  };
  return conn;
}

async function xGetMic(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error('Tu navegador no soporta llamada de voz aquí. Usa la llamada telefónica abajo.');
  try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true},video:false})}
  catch(err){
    if(err&&(err.name==='NotAllowedError'||err.name==='PermissionDeniedError'))throw new Error('Permiso de micrófono denegado. Actívalo en el navegador o usa la llamada telefónica abajo.');
    throw new Error('No se pudo acceder al micrófono. Usa la llamada telefónica abajo.');
  }
}

async function startExpressCall(){
  if(!order?.serverId)return;
  xcallError='';xcallState='calling';xcallId='CALL-'+Math.random().toString(36).slice(2,10);
  renderExpressCallModal();adjustExpressCallPoll(1000);
  try{
    xcallLocalStream=await xGetMic();
    xcallPc=xCreatePc();
    xcallLocalStream.getTracks().forEach(t=>xcallPc.addTrack(t,xcallLocalStream));
    const offer=await xcallPc.createOffer();
    await xcallPc.setLocalDescription(offer);
    const res=await xPostCall({action:'offer',callId:xcallId,sdp:{type:offer.type,sdp:offer.sdp}});
    if(res&&res.seq)xcallSeq=Math.max(xcallSeq,res.seq);
  }catch(err){
    xcallError=err.message||'No se pudo iniciar la llamada.';
    cleanupExpressCall(false);
    renderExpressCallModal();
  }
}

async function answerExpressCall(){
  if(!order?.serverId||!xcallPendingOffer)return;
  xStopRing();xcallError='';xcallState='connecting';renderExpressCallModal();adjustExpressCallPoll(1000);
  try{
    xcallLocalStream=await xGetMic();
    xcallPc=xCreatePc();
    xcallLocalStream.getTracks().forEach(t=>xcallPc.addTrack(t,xcallLocalStream));
    await xcallPc.setRemoteDescription(new RTCSessionDescription(xcallPendingOffer));
    for(const cand of xcallIceQueue){try{await xcallPc.addIceCandidate(new RTCIceCandidate(cand))}catch(_){}}
    xcallIceQueue=[];
    const answer=await xcallPc.createAnswer();
    await xcallPc.setLocalDescription(answer);
    const res=await xPostCall({action:'answer',callId:xcallId,sdp:{type:answer.type,sdp:answer.sdp}});
    if(res&&res.seq)xcallSeq=Math.max(xcallSeq,res.seq);
    xcallState='connected';xcallConnectedAt=Date.now();xStartClock();renderExpressCallModal();
  }catch(err){
    xcallError=err.message||'No se pudo contestar la llamada.';
    cleanupExpressCall(true);
    renderExpressCallModal();
  }
}

function rejectExpressCall(){const cid=xcallId;cleanupExpressCall(false);closeExpressCall();xPostCall({action:'reject',callId:cid}).catch(()=>{})}
function hangupExpressCall(){const cid=xcallId;cleanupExpressCall(false);renderExpressCallModal();xPostCall({action:'hangup',callId:cid}).catch(()=>{})}
function toggleExpressMute(){xcallMuted=!xcallMuted;if(xcallLocalStream)xcallLocalStream.getAudioTracks().forEach(t=>{t.enabled=!xcallMuted});renderExpressCallModal()}

function cleanupExpressCall(notify){
  xStopRing();xStopClock();
  const cid=xcallId,wasBusy=xcallState!=='idle';
  if(xcallPc){try{xcallPc.close()}catch(_){}xcallPc=null}
  if(xcallLocalStream){xcallLocalStream.getTracks().forEach(t=>t.stop());xcallLocalStream=null}
  const a=$('#expressRemoteAudio');if(a)a.srcObject=null;
  xcallState='idle';xcallConnectedAt=null;xcallMuted=false;xcallPendingOffer=null;xcallIceQueue=[];
  if(notify&&wasBusy)xPostCall({action:'hangup',callId:cid}).catch(()=>{});
  adjustExpressCallPoll(0);
}

async function handleExpressCallSignal(sig){
  if(!sig||sig.from==='client')return;
  if(sig.seq&&sig.seq<=xcallSeq)return;
  if(sig.seq)xcallSeq=sig.seq;
  if(sig.action==='offer'&&sig.sdp){
    if(xcallState==='connected'||xcallState==='calling')return;
    xcallId=sig.callId||null;xcallPendingOffer=sig.sdp;xcallIceQueue=[];xcallError='';xcallState='incoming';
    const modal=ensureExpressCallModal();modal.hidden=false;document.body.classList.add('call-open');
    renderExpressCallModal();xStartRing();adjustExpressCallPoll(1000);
  }else if(sig.action==='answer'&&sig.sdp&&xcallPc&&xcallState==='calling'){
    try{
      await xcallPc.setRemoteDescription(new RTCSessionDescription(sig.sdp));
      for(const cand of xcallIceQueue){try{await xcallPc.addIceCandidate(new RTCIceCandidate(cand))}catch(_){}}
      xcallIceQueue=[];xcallState='connected';xcallConnectedAt=Date.now();xStartClock();renderExpressCallModal();
    }catch(_){}
  }else if(sig.action==='ice'&&sig.candidate){
    if(xcallPc&&xcallPc.remoteDescription){try{await xcallPc.addIceCandidate(new RTCIceCandidate(sig.candidate))}catch(_){}}
    else xcallIceQueue.push(sig.candidate);
  }else if(sig.action==='hangup'||sig.action==='reject'){
    if(xcallState!=='idle'){
      toast(sig.action==='reject'?'El motorizado rechazó la llamada':'El motorizado colgó la llamada');
      cleanupExpressCall(false);
      renderExpressCallModal();
    }
  }
}

async function pollExpressCallSignals(){
  if(!order?.serverId)return;
  try{
    const r=await liveFetch(`/api/orders/${encodeURIComponent(order.serverId)}/call?since=${xcallSeq}&for=client`,{},6000);
    if(!r.ok)return;
    const d=await r.json();
    if(d&&Array.isArray(d.signals)){for(const sig of d.signals)await handleExpressCallSignal(sig)}
  }catch(_){}
}

function adjustExpressCallPoll(ms){
  if(xcallPollTimer){clearInterval(xcallPollTimer);xcallPollTimer=null}
  if(ms>0)xcallPollTimer=setInterval(pollExpressCallSignals,ms);
}

function handleAction(action){
  if(action==='reg-restart')regRestart();
  else if(action==='reg-retry-session'){regOffline=false;booting=true;render();restoreAuth()}
  else if(action==='switch-session')switchSession();
  else if(action==='retry-send'&&order){sendOrderToMotorizadoApp(order)}
  else if(action==='open-chat')openExpressChat();
  else if(action==='open-call')openExpressCall();
}
setInterval(tickExpressTimers,1000);

icons.chat='<path d="M21 11a9 9 0 0 1-9 9H4l-2 2V11a9 9 0 1 1 19 0Z"/><path d="M7 10h10M7 14h6"/>';
icons.phone='<path d="m7 3 3 5-3 3q2 4 6 6l3-3 5 3-2 4C9 23 1 15 3 5Z"/>';
icons.check='<path d="m5 12 4 4L20 5"/>';

const CLEAN_KEY='shanghai_express_clean_v21';
try{if(!localStorage.getItem(CLEAN_KEY)){
  const stale=[];
  for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.indexOf('shanghai-express:orders:')===0)stale.push(k)}
  stale.forEach(k=>localStorage.removeItem(k));
  localStorage.setItem(CLEAN_KEY,String(Date.now()));
}}catch(e){}
session=null;loadOwnOrders();page='login';render();restoreAuth();
window.addEventListener('storage',e=>{if(e.key===AUTH_KEY){const fresh=readLocal(AUTH_KEY,null);if(session&&(!fresh||!fresh.token||fresh.token!==session.token)){session=null;order=null;liveData=null;orders=[];cart={};address='';$('#addressText').textContent='Elige tu dirección';go('login')}}else if(false){const fresh=null;if(!sessionValid(fresh)||fresh.id!==session?.id){session=null;order=null;liveData=null;orders=[];cart={};address='';$('#addressText').textContent='Elige tu dirección';go('login')}}else if(session&&e.key===ordersKey()){const selectedId=order?.id;loadOwnOrders();order=orders.find(o=>o.id===selectedId)||orders[0]||null;liveData=order?.lastLive||null;if(page==='tracking')render()}});
(()=>{const s=document.getElementById('splash');if(!s)return;let done=false;const hide=()=>{if(done)return;done=true;s.classList.add('out');setTimeout(()=>s.remove(),700)};s.addEventListener('click',hide);setTimeout(hide,1900)})();
