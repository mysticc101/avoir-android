'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const animate = (el, frames, time, delay = 0) => {
  if (!reduce.matches && el.animate)
    el.animate(frames, {duration:time, delay, fill:'backwards', easing:'cubic-bezier(.21,.77,.35,1)'});
};

function theme(dark) {
  document.documentElement.classList.toggle('dark',dark);
  $('#theme use').setAttribute('href', dark ? '#sun' : '#moon');
  $('#theme').setAttribute('aria-label',dark ? 'Activar modo claro' : 'Activar modo oscuro');
  $('meta[name="theme-color"]').content = dark ? '#101314' : '#fafaf7';
}
try { theme(localStorage.getItem('avoir-mode') === 'dark'); } catch { theme(false); }
$('#theme').hidden = false;
$('#theme').onclick = () => {
  const dark = !document.documentElement.classList.contains('dark');
  theme(dark);
  try {localStorage.setItem('avoir-mode',dark?'dark':'light');} catch {}
};

// Cada escena combina la captura de Android con dos ampliaciones.
const stage=$('.stage'), play=$('#rotation'), scenes=$$('.scene'), choices=$$('.switch button');
let playing=!reduce.matches,index=0,timer,visible=true;
const sticky=()=>$('header').classList.toggle('stuck',window.scrollY>8);
sticky();window.addEventListener('scroll',sticky,{passive:true});
function schedule(){
  clearTimeout(timer);
  if(playing && visible && !document.hidden && !$('#viewer').open)timer=setTimeout(()=>pick(index+1),7700);
}
function pick(n){
  index=(n+choices.length)%choices.length;
  stage.dataset.scene=String(index);
  choices.forEach((c,i)=>{
    c.setAttribute('aria-pressed',String(i===index));
    scenes[i].setAttribute('aria-hidden',String(i!==index));
    scenes[i].inert=i!==index;
  });
  schedule();
}
function rotate(value){
  playing=value;
  $('.intro').toggleAttribute('data-paused',!playing);
  play.setAttribute('aria-label',playing?'Pausar recorrido':'Reproducir recorrido');
  play.innerHTML=playing?'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>':'<svg><use href="#play"/></svg>';
  schedule();
}
play.hidden=false;
play.onclick=()=>rotate(!playing);
choices.forEach((c,i)=>c.onclick=()=>{rotate(false);pick(i)});
stage.addEventListener('focusin',()=>rotate(false));
let start;
stage.addEventListener('touchstart',e=>{start=e.touches[0]}, {passive:true});
stage.addEventListener('touchend',e=>{
  if(!start)return;
  const x=e.changedTouches[0].clientX-start.clientX, y=e.changedTouches[0].clientY-start.clientY;
  if(Math.abs(x)>48&&Math.abs(x)>Math.abs(y)*1.3){rotate(false);pick(index+(x<0?1:-1))}
  start=null;
},{passive:true});
document.addEventListener('visibilitychange',schedule);
if('IntersectionObserver' in window){
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting&&entry.intersectionRatio>=.32;schedule()},{threshold:.32}).observe(stage);
}
reduce.addEventListener('change',()=>rotate(!reduce.matches));
rotate(playing);
animate($('.device'),[{opacity:0,translate:'0 20px',scale:'.965'},{opacity:1,translate:'0 0',scale:'1'}],760);
$$('.today .enlarge').forEach((el,i)=>animate(el,[{opacity:0,translate:(i?'-':'')+'30px 12px',scale:'.92'},{opacity:1,translate:'0 0',scale:'1'}],760,240+i*80));

const stories = {
  banco:['¿Ya lo apunté?', $('#story-copy').textContent,'Bandeja con tres avisos de ejemplo para revisar','nota','Ver el editor de notas','Nota editable antes de registrar el aviso'],
  reparto:['Solo tu parte.','Tomas una foto de la boleta y corriges lo que haga falta. Si pagaste por todos, reparte cada producto para saber cuánto te deben.','Reparto de una cena de 74 soles según lo que pidió cada persona','proyecto/','Repartir una cena aquí'],
  credito:['¿Cuánto toca pagar?','Mira la deuda de cada tarjeta y recorre las próximas cuotas. Al registrar el pago desde otra cuenta, el gasto de la compra se cuenta una sola vez.','Deuda de Visa Azul y cuotas de los próximos meses','movimiento','Ver el plan de cuotas','Plan de una compra en cuotas'],
  dia:['Del mes al día.','Elige una fecha para ver qué compras explican el gasto de ese día. Puedes consultar los movimientos sin perder el mes que estabas revisando.','Detalle del 26 de diciembre en Análisis','gasto','Comparar cuentas','Gasto por cuenta y periodo'],
  meta:['Ahorra con una fecha.','Elige una meta y una imagen. Lleva la cuenta de tus aportes y revisa cuánto falta para llegar.','Metas de ahorro y sus avances','presupuesto','Ver el presupuesto','Presupuesto del mes por categoría'],
  inicio:['Tu saldo, a tu manera.','Elige qué cuentas sumar, agrúpalas y decide qué ves primero. Puedes mantener el crédito separado del dinero que tienes disponible.','Pantalla de inicio personalizada de Avoir','grupo','Ver cómo agrupar cuentas','Selección de cuentas para un grupo']
};
const mobile=$('#mobile'),extra=$('#extra'),folder='assets/beta17/';
const arrow=extra.querySelector('svg');
$$('.chapters button').forEach((button,i)=>button.onclick=()=>{
  if(button.getAttribute('aria-pressed')==='true') return;
  const name=button.dataset.shot;
  const [title,copy,alt,ref,label,caption]=stories[name];
  $$('.chapters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const strip=$('.chapters');
  if(strip.scrollWidth>strip.clientWidth) strip.scrollTo({left:button.offsetLeft-strip.offsetLeft-(strip.clientWidth-button.offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'});
  $('.display').dataset.step=i;
  mobile.src=folder+name+'.webp';
  mobile.alt=alt;
  $('#story-title').textContent=title;
  $('#story-copy').textContent=copy;
  extra.href=caption?folder+ref+'.webp':ref;
  extra.dataset.caption=caption||'';
  extra.replaceChildren(label,arrow);
  for(const el of [mobile,$('.story')]) animate(el,[{opacity:.12,translate:'0 9px'},{opacity:1,translate:'0 0'}],380);
});
extra.dataset.caption=stories.banco[5];
const viewer=$('#viewer');
function openMedia(url,alt,kind) {
  const media=document.createElement(kind==='film'?'video':'img');
  if(kind==='film'){
    media.controls=media.playsInline=media.muted=true;
    media.setAttribute('aria-label',alt);
  }else media.alt=alt;
  media.src=url;
  viewer.querySelector('div').replaceChildren(media);
  viewer.classList.toggle('sheet-view',kind==='sheet');
  viewer.setAttribute('aria-label',alt);
  clearTimeout(timer);
  viewer.showModal();
  if(kind==='film') media.play().catch(()=>{});
}
if(viewer.showModal){
  $('.watch').onclick=e=>{
    e.preventDefault();
    openMedia(e.currentTarget.href,'Recorrido sin sonido por avisos bancarios, reparto de gastos, tarjetas y análisis','film');
  };
  extra.onclick=e=>{
    if(!extra.dataset.caption) return;
    e.preventDefault();
    openMedia(extra.href,extra.dataset.caption);
  };
  viewer.onclick=e=>{if(e.target===viewer||e.target.closest('button'))viewer.close();};
  viewer.onclose=()=>{
    schedule();
    viewer.querySelector('video')?.pause();
    viewer.querySelector('div').replaceChildren();
  };
}
$('.sheet').onclick=()=>{
  const img=$('.sheet img');
  if(viewer.showModal)openMedia(img.src,img.alt,'sheet');
  else location.href=img.src;
};
$$('details').forEach(q=>q.ontoggle=()=>{
  if(q.open) for (const item of $$('details')) if(item!==q) item.open=false;
});
if('IntersectionObserver' in window && !reduce.matches){
  const obs=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
    if(isIntersecting){animate(target,[{opacity:.3,translate:'0 18px'},{opacity:1,translate:'0 0'}],620);obs.unobserve(target);}
  }));
  $$('.show-up').forEach(s=>obs.observe(s));
}
