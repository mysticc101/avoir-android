import { icon } from './simbolos.js';
const stories = {
  compra: ['Un gasto en cuotas','Elige la tarjeta y decide en cuántos meses pagar la compra.','Nuevo movimiento con el teclado y la opción de cuotas','movimiento','Ver las cuotas','Plan de cuotas en Android'],
  historial: ['Encuentra un pago','Busca por nombre o filtra tus gastos, ingresos y transferencias.','Movimientos y filtros en Android','dia','Ver un día','Detalle del día en Análisis'],
  inicio: ['Tu saldo a la vista','Elige las cuentas que quieres sumar y separa el crédito.','Pantalla de inicio con el presupuesto diario','grupo','Agrupar cuentas','Selección de cuentas para un grupo'],
  banco: ['¿Ya lo apunté?','Vincula el aviso del banco al gasto para contarlo una sola vez.','Bandeja de avisos bancarios','aviso','Revisar un aviso','Confirmar un aviso bancario'],
  reparto: ['Una foto de la boleta','Corrige los productos y reparte lo que pidió cada persona.','Boleta de una cena compartida','#boleta','Probar el reparto'],
  credito: ['El próximo pago','Consulta la deuda y las cuotas que vienen.','Deuda de Visa Azul y próximas cuotas','tarjetas','Ver las tarjetas','Mis cuentas y el cupo disponible'],
  dia: ['Del mes al día','Toca una fecha para ver en qué gastaste.','Detalle de un día en Análisis','gasto','Comparar cuentas','Gasto por cuenta'],
  meta: ['Tu próxima meta','Prueba con otro aporte para saber cuándo llegarás.','Ahorro para un fondo de emergencia','presupuesto','Ver presupuesto','Presupuesto por categoría']
};
const screenButton=$('.screen'),extra=$('#extra'),folder='assets/beta17/';
const strip=$('.chapters'),buttons=$$('.chapters button');
const arrow=extra.querySelector('svg');
const images=new Map();

// Cada pestaña conserva su imagen. Una descarga tardía nunca sustituye a la elegida.
function prepare(name,first) {
  if(images.has(name)) return images.get(name);
  const image=first || new Image(880,1858);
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
    image.src=folder+name+'.webp';
  }
  return image;
}

function showImage(name) {
  const image=prepare(name);
  image.fetchPriority='high';
  image.loading='eager';
  const ready=image.complete && image.naturalWidth>0;
  if(ready) screenButton.removeAttribute('aria-busy');
  else screenButton.setAttribute('aria-busy','true');
  screenButton.setAttribute('aria-label','Ampliar captura de Android');
  image.id='mobile';
  screenButton.replaceChildren(image);
}

const firstImage=prepare('compra',$('#mobile'));
if(firstImage.complete && !firstImage.naturalWidth) firstImage.onerror();
if(!navigator.connection?.saveData && 'IntersectionObserver' in window) {
  const nearby=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting)) return;
    nearby.disconnect();
    for(const button of buttons) prepare(button.dataset.shot);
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
    if(!screenButton.querySelector('img')) showImage(name);
    return;
  }
  const [title,copy,,ref,label,caption]=stories[name];
  buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  // Deja las demás opciones bajo el dedo. Solo desplaza la parte recortada.
  if(strip.scrollWidth>strip.clientWidth) {
    const left=button.offsetLeft-strip.scrollLeft;
    const right=left+button.offsetWidth-strip.clientWidth;
    if(left<0 || right>0) strip.scrollLeft+=left<0?left-8:right+8;
  }
  $('.display').dataset.step=i;
  showImage(name);
  $('#story-title').textContent=title;
  $('#story-copy').textContent=copy;
  extra.href=caption?folder+ref+'.webp':ref;
  extra.dataset.caption=caption||'';
  extra.replaceChildren(label,arrow);
});
extra.dataset.caption=stories.compra[5];
screenButton.onclick=()=>{
  const active=screenButton.querySelector('img');
  if(!active) return showImage(strip.querySelector('[aria-pressed=true]').dataset.shot);
  if(viewer.showModal) openMedia(active.src,active.alt);
  else location.href=active.src;
};
if(viewer.showModal){
  extra.onclick=e=>{
    if(!extra.dataset.caption) return;
    e.preventDefault();
    openMedia(extra.href,extra.dataset.caption);
  };
}
$$('details').forEach(q=>q.ontoggle=()=>{
  if(q.open) for (const item of $$('details')) if(item!==q) item.open=false;
});
