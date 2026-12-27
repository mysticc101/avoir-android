import { $, $$, animate, reduce, viewer, openMedia } from './interfaz.js?v=184';
import { planDePago, mesesDeAhorro } from './proyecciones.js';
import { icon } from './simbolos.js';
const stories = {
  compra: ['Un gasto en cuotas','Prueba con S/ 900 sin intereses.','Nuevo movimiento con el teclado y la opción de cuotas','movimiento','Ver otra compra en Android','Plan de cuotas en Android'],
  historial: ['Encuentra un pago','Busca por nombre o filtra tus gastos, ingresos y transferencias.','Movimientos y filtros en Android','dia','Ver un día','Detalle del día en Análisis'],
  inicio: ['Tu saldo a la vista','Elige las cuentas que quieres sumar y separa el crédito.','Pantalla de inicio con el presupuesto diario','grupo','Agrupar cuentas','Selección de cuentas para un grupo'],
  banco: ['Evita gastos duplicados','Vincula el aviso del banco al gasto para contarlo una sola vez.','Bandeja de avisos bancarios','aviso','Revisar un aviso','Confirmar un aviso bancario'],
  reparto: ['Una foto de la boleta','Corrige los productos y reparte lo que pidió cada persona.','Boleta de una cena compartida','#boleta','Probar el reparto'],
  credito: ['El próximo pago','Consulta la deuda y las cuotas que vienen.','Deuda de Visa Azul y próximas cuotas','tarjetas','Ver las tarjetas','Mis cuentas y el cupo disponible'],
  dia: ['Del mes al día','Toca un día en la app para ver tus pagos. Compara lo que llevas gastado con el mes anterior.','Calendario de gastos del mes en Análisis','gasto','Ver gasto acumulado','Gasto por cuenta y evolución frente al mes anterior'],
  meta: ['Tu próxima meta','Te faltan S/ 5,100. Elige un aporte mensual.','Ahorro para un fondo de emergencia','presupuesto','Ver límite por categoría','Presupuesto por categoría']
};
// Las capturas son de Android. Los controles calculan ejemplos en la web.
const examples = {
  compra: {
    label:'Número de cuotas sin intereses', options:[3,6,12], unit:n=>n+' cuotas',
    result:n=>'S/ '+(planDePago(90000,n)[0]/100).toFixed(2)+' al mes',
  },
  meta: {
    label:'Aporte mensual', options:[300,425,600], unit:n=>'S/ '+n,
    result:n=>'Llegarías en '+mesesDeAhorro(510000,n*100)+' meses', current:425,
  }
};
function showExample(name) {
  const host = $('#prueba');
  const example = examples[name];
  host.replaceChildren();
  host.hidden = !example;
  if (!example) return;
  const group = document.createElement('div');
  group.setAttribute('role','group');
  group.setAttribute('aria-label',example.label);
  const output = document.createElement('output');
  const choose = value => {
    example.current = value;
    for(const [i,button] of [...group.children].entries()) {
      button.setAttribute('aria-pressed',String(example.options[i]===value));
    }
    output.textContent = example.result(value);
    animate(output,[{opacity:.6,transform:'translateY(3px)'},{opacity:1,transform:'none'}],180);
  };
  for(const value of example.options) {
    const button=document.createElement('button');
    button.type='button';
    button.textContent=example.unit(value);
    button.onclick=()=>choose(value);
    group.append(button);
  }
  host.append(group,output);
  choose(example.current ?? example.options[0]);
}
showExample('compra');
const screenButton=$('.screen'),extra=$('#extra'),folder='assets/beta17/';
const strip=$('.chapters'),buttons=$$('.chapters button');
const arrow=extra.querySelector('svg');
const images=new Map();
const story=$('.story');
let storyMotion;
let selectedIndex=0;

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
    if(name==='dia') {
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
  const direction=i>selectedIndex?1:-1;
  selectedIndex=i;
  $('.display').dataset.step=i;
  showImage(name,direction);
  showExample(name);
  $('#story-title').textContent=title;
  $('#story-copy').textContent=copy;
  extra.href=ref==='gasto'?'assets/beta20/ritmo.png':ref==='dia'?'assets/beta20/dia.png':caption?folder+ref+'.webp':ref;
  extra.dataset.caption=caption||'';
  extra.replaceChildren(label,arrow);
  storyMotion?.cancel();
  if(!reduce.matches && story.animate) {
    storyMotion=story.animate([
      {opacity:.54,transform:'translateY('+(direction*9)+'px)'},
      {opacity:1,transform:'translateY(0)'}
    ],{duration:210,easing:'cubic-bezier(.2,.75,.25,1)'});
  }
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
