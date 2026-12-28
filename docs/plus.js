// Cada vista es una captura con datos de prueba. El navegador nunca recibe el XLSX.
const pages = [
  ['inicio','Inicio','Transporte representa el 22,9 % del gasto de diciembre.'],
  ['analisis','Análisis','Compara los gastos por categoría y por cuenta.'],
  ['patrimonio','Patrimonio','Consulta tus activos y deudas al cierre del mes.'],
  ['tarjetas','Tarjetas','Revisa el uso del crédito de cada tarjeta.'],
  ['cuotas','Cuotas','Consulta las próximas cuotas y sus vencimientos.'],
  ['metas','Metas','Compara lo ahorrado con el importe que te propusiste.'],
  ['movimientos','Movimientos','Revisa cada operación en su moneda de origen.'],
  ['diario','Diario','Sigue los cargos y abonos en el debe y el haber.'],
  ['balance','Balance','Contrasta tus saldos con los del banco.']
];
for (const section of document.querySelectorAll('[data-book]')) {
  const nav = section.querySelector('.book-nav');
  const [prev,next] = nav.querySelectorAll('button');
  const picker = nav.querySelector('select');
  const shot = section.querySelector('.sheet');
  const frame = section.querySelector('.book-frame');
  const caption = section.querySelector('[aria-live]');
  const base = new URL('.', shot.querySelector('img').src);
  let request = 0;
  for (const [,title] of pages) picker.add(new Option(title+' · '+(picker.length+1)+' de '+pages.length));
  function goTo(index) {
    const turn = ++request;
    const current = (index + pages.length) % pages.length;
    picker.selectedIndex = current;
    const [file,title,copy] = pages[current];
    const photo = new Image();
    photo.alt = title + '. ' + copy;
    photo.onload = () => {
      if (turn !== request) return;
      shot.replaceChildren(photo);
      shot.setAttribute('aria-label','Ampliar '+title);
      frame.scrollTo(0,0);
      caption.textContent = copy;
      frame.removeAttribute('aria-busy');
    };
    photo.onerror = () => {
      if (turn !== request) return;
      picker.selectedIndex = Number(shot.dataset.loaded || 0);
      caption.textContent = 'No se pudo cargar la hoja. Elígela otra vez.';
      frame.removeAttribute('aria-busy');
    };
    photo.addEventListener('load',()=>{ if (turn === request) shot.dataset.loaded = current; });
    frame.setAttribute('aria-busy','true');
    photo.src = new URL(file+'.webp',base);
  }
  picker.onchange = () => goTo(picker.selectedIndex);
  prev.onclick = () => goTo(picker.selectedIndex - 1);
  next.onclick = () => goTo(picker.selectedIndex + 1);
  nav.hidden = false;
  caption.textContent = pages[0][2];
}

const tour = document.querySelector('[data-tour]');
if(tour) import('./laboratorio.js?v=214').then(({start})=>start(tour)).catch(()=>{
  tour.hidden=false;
  tour.textContent='No se pudo abrir la demo. ';
  const retry=document.createElement('button');
  retry.textContent='Volver a cargar';
  retry.onclick=()=>location.reload();
  tour.append(retry);
});

const counter = document.querySelector('[data-counter]');
if (counter) {
  const part = id => counter.querySelector('[data-'+id+']');
  function draw(second,saved) {
    part('overlap').hidden = !second;
    part('total').textContent = second ? 'S/ 18.40' : 'S/ 10.00';
    part('second').hidden = second || saved;
    part('save').hidden = saved;
    part('restart').hidden = !saved;
    part('left').textContent = (saved ? 4 : 5)+' de 5 disponibles';
    counter.classList.toggle('saved',saved);
    part('feedback').textContent = saved
      ? (second ? 'Dos fotos, una sola lectura.' : 'Una foto, una lectura.')
      : (second ? 'La leche aparece en las dos fotos. Solo se suman las manzanas.' : 'Prueba a añadir otra foto antes de guardar.');
  }
  part('second').onclick=()=>{ draw(true,false); part('save').focus({preventScroll:true}); };
  part('save').onclick=()=>{ draw(!part('overlap').hidden,true); part('restart').focus({preventScroll:true}); };
  part('restart').onclick=()=>{ draw(false,false); part('second').focus({preventScroll:true}); };
  counter.hidden=false;
}

// Una sola navegación. En móvil el selector de tema vive dentro del menú.
const sections=document.querySelector('#sections');
const toggle=document.querySelector('#sections-toggle');
const theme=document.querySelector('#theme');
const narrow=matchMedia('(max-width:760px)');
function setMenu(visible){
  toggle.setAttribute('aria-expanded',String(visible));
  sections.classList.toggle('open',visible);
}
function navigation(){
  setMenu(false);
  toggle.hidden=!narrow.matches;
  if(narrow.matches)sections.append(theme);
  else toggle.after(theme);
}
toggle.onclick=event=>{
  const show=!sections.classList.contains('open');
  setMenu(show);
  if(show&&!event.detail)sections.querySelector('a').focus();
};
document.addEventListener('click',event=>{
  if(event.target.closest('#sections-toggle,#theme'))return;
  setMenu(false);
});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&sections.classList.contains('open')){
    setMenu(false);toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout',e=>{
  if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setMenu(false);
});
narrow.addEventListener('change',navigation);
navigation();
