import { $, $$, reduce, viewer, openMedia } from './interfaz.js?v=184';
import { icon } from './simbolos.js';
const stories = {
  compra: ['Guarda la boleta con tu compra','Adjunta una foto al anotar el gasto. Podrás abrirla desde el mismo movimiento.','Gasto de S/ 31.27 con una foto adjunta'],
  detalle: ['Encuentra el comprobante','Abre el gasto y toca la foto para leerla completa.','Detalle del gasto con la foto de la boleta'],
  garantia: ['Ten la garantía a mano','Indica hasta cuándo es válida. La foto ya está ahí.','Garantía con el mismo comprobante del gasto'],
  historial: ['Encuentra un pago','Busca por nombre o filtra gastos, ingresos y transferencias.','Movimientos y filtros en Android'],
  inicio: ['Tu saldo a la vista','Elige qué cuentas sumar y mantén el crédito aparte.','Inicio con el presupuesto diario'],
  banco: ['Un pago, un gasto','Si ya anotaste la compra, vincula el aviso del banco para evitar duplicados.','Bandeja de avisos bancarios'],
  reparto: ['Divide la cuenta','Revisa la boleta y elige qué productos compartiste.','Boleta de una cena compartida'],
  credito: ['El próximo pago','Consulta la deuda de cada tarjeta y las cuotas que vienen.','Deuda de Visa Azul y próximas cuotas'],
  dia: ['Del mes al día','El calendario te lleva a los movimientos de cada fecha.','Calendario de gastos del mes'],
  meta: ['Tu próxima meta','Cambia el aporte mensual para ver cuándo llegarías.','Ahorro para un fondo de emergencia']
};
const screenButton=$('.screen'),folder='assets/beta17/';
const strip=$('.chapters'),buttons=$$('.chapters button');
const images=new Map();
const story=$('.story');
const proofButtons=$$('[data-proof]');
const proofFiles={compra:'adjunta',detalle:'detalle',garantia:'garantia'};
const proofSteps=$('.proof-steps');
let proofIndex=0;
let storyMotion;
let selectedIndex=0;

// Cada pestaña conserva su imagen. Una descarga tardía nunca sustituye a la elegida.
function prepare(name,first) {
  if(images.has(name)) return images.get(name);
  const image=first || new Image(880,1858);
  image.draggable=false;
  images.set(name,image);
  image.alt=stories[name][2];
  image.onload=()=>{
    if(image.parentNode===screenButton) screenButton.removeAttribute('aria-busy');
  };
  image.onerror=()=>{
    images.delete(name);
    if(image.parentNode!==screenButton) return;
    screenButton.removeAttribute('aria-busy');
    screenButton.setAttribute('aria-label','Reintentar la carga de la captura');
    screenButton.textContent='Reintentar';
  };
  if(!first) {
    image.fetchPriority='low';
    image.decoding='async';
    if(Object.hasOwn(proofFiles,name)) {
      image.width=810;
      image.height=1755;
      image.src='assets/comprobantes/'+proofFiles[name]+'.webp';
    } else if(name==='dia') {
      image.width=1080;
      image.height=2160;
      image.src='assets/beta20/calendario.png';
    } else image.src=folder+name+'.webp';
  }
  return image;
}

function showImage(name, direction=1) {
  const image=prepare(name);
  const previous=screenButton.querySelector('#mobile');
  image.fetchPriority='high';
  image.loading='eager';
  const ready=image.complete && image.naturalWidth>0;
  if(ready) screenButton.removeAttribute('aria-busy');
  else screenButton.setAttribute('aria-busy','true');
  screenButton.setAttribute('aria-label','Ampliar captura de Android');
  screenButton.dataset.direction=direction>0?'forward':'back';
  image.removeAttribute('aria-hidden');
  image.id='mobile';
  screenButton.replaceChildren(image);
  // Conserva solo el fotograma de salida y solo si la nueva captura ya está lista.
  if(ready && !reduce.matches && previous?.naturalWidth && previous!==image) {
    previous.removeAttribute('id');
    previous.setAttribute('aria-hidden','true');
    screenButton.append(previous);
  }
}

screenButton.addEventListener('animationend',event=>{
  if(event.animationName==='shot-out' && event.target.hasAttribute('aria-hidden')) event.target.remove();
});

const firstImage=prepare('compra',$('#mobile'));
if(firstImage.complete && !firstImage.naturalWidth) firstImage.onerror();
if(!navigator.connection?.saveData && 'IntersectionObserver' in window) {
  const nearby=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting)) return;
    nearby.disconnect();
    for(const button of buttons) prepare(button.dataset.shot);
    for(const button of proofButtons) prepare(button.dataset.proof);
  },{rootMargin:'1200px 0px'});
  nearby.observe(strip);
}
for(const b of buttons) {
  b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon));
  const warm=()=>prepare(b.dataset.shot);
  b.addEventListener('pointerenter',warm);
  b.addEventListener('focus',warm);
}
buttons.forEach((button,i)=>button.onclick=()=>{
  const name=button.dataset.shot;
  if(button.getAttribute('aria-pressed')==='true') {
    if(!screenButton.querySelector('img')) showImage(proofSteps.hidden ? name : proofButtons[proofIndex].dataset.proof);
    return;
  }
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const direction=i>selectedIndex?1:-1;
  selectedIndex=i;
  $('.studio').dataset.scene=name;
  proofSteps.hidden=name!=='compra';
  if(name==='compra') chooseProof(0,direction);
  else showStory(name,direction);
});
function chooseProof(index, direction) {
  proofIndex=index;
  proofButtons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
  showStory(proofButtons[index].dataset.proof,direction);
}
proofButtons.forEach((button,i)=>button.onclick=()=>{
  if(i!==proofIndex) chooseProof(i,i>proofIndex?1:-1);
});
function showStory(name,direction) {
  const [title,copy]=stories[name];
  showImage(name,direction);
  $('#story-title').textContent=title;
  $('#story-copy').textContent=copy;
  storyMotion?.cancel();
  if(!reduce.matches && story.animate) {
    storyMotion=story.animate([
      {opacity:.54,transform:'translateY('+(direction*9)+'px)'},
      {opacity:1,transform:'translateY(0)'}
    ],{duration:210,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
}
let gesture, swiped=false;
screenButton.addEventListener('pointerdown',e=>{
  if(!e.isPrimary || e.button!==0){gesture=null;return;}
  screenButton.setPointerCapture(e.pointerId);
  swiped=false;
  gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
});
screenButton.addEventListener('pointercancel',()=>gesture=null);
screenButton.addEventListener('pointerup',e=>{
  if (!gesture || gesture.id!==e.pointerId) return;
  const dx=e.clientX-gesture.x, dy=e.clientY-gesture.y;
  gesture=null;
  if(Math.abs(dx)<36 || Math.abs(dx)<Math.abs(dy)*1.4) return;
  swiped=true;
  buttons[(selectedIndex+(dx<0?1:-1)+buttons.length)%buttons.length].click();
});
screenButton.onclick=e=>{
  if(swiped && e.detail) {swiped=false;return;}
  const active=screenButton.querySelector('img');
  if(!active) return showImage(proofSteps.hidden ? strip.querySelector('[aria-pressed=true]').dataset.shot : proofButtons[proofIndex].dataset.proof);
  if(viewer.showModal) openMedia(active.src,active.alt);
  else location.href=active.src;
};
$$('details').forEach(q=>q.ontoggle=()=>{
  if(q.open) for (const item of $$('details')) if(item!==q) item.open=false;
});
// Los enlaces antiguos al reparto siguen abriendo la misma simulación.
if(location.hash==='#boleta') location.replace('proyecto/#reparto');
