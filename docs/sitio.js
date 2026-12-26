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
const mobile=$('#mobile'),extra=$('#extra'),folder='assets/beta17/';
const arrow=extra.querySelector('svg');
for (const b of $$('.chapters button')) b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon));
$$('.chapters button').forEach((button,i)=>button.onclick=()=>{
  if(button.getAttribute('aria-pressed')==='true') return;
  const name=button.dataset.shot;
  const [title,copy,alt,ref,label,caption]=stories[name];
  $$('.chapters button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  const strip=$('.chapters');
  if(strip.scrollWidth>strip.clientWidth) strip.scrollTo({left:button.offsetLeft-(strip.clientWidth-button.offsetWidth)/2,behavior:reduce.matches?'instant':'smooth'});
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
extra.dataset.caption=stories.compra[5];
if(viewer.showModal){
  $('.screen').onclick=()=>openMedia(mobile.src,mobile.alt);
  extra.onclick=e=>{
    if(!extra.dataset.caption) return;
    e.preventDefault();
    openMedia(extra.href,extra.dataset.caption);
  };
}
$$('details').forEach(q=>q.ontoggle=()=>{
  if(q.open) for (const item of $$('details')) if(item!==q) item.open=false;
});