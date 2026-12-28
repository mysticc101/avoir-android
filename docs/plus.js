// Zonas de la captura real del libro, en píxeles de origen.
const zones = [
  [0, 0, 2020, 'Vista con datos de ejemplo'],
  [0, 0, 714, 'En diciembre quedaron S/ 1,350.50 después de gastos.'],
  [0, 348, 746, 'Transporte representó el 22,67 % del gasto del mes.'],
  [1274, 348, 746, 'En septiembre los gastos superaron a los ingresos.']
];
for (const control of document.querySelectorAll('.book-control')) {
  const sheet = control.nextElementSibling;
  const image = sheet.querySelector('img');
  const caption = sheet.nextElementSibling.querySelector('span');
  function showZone(index) {
    const [left,top,width,description] = zones[index];
    image.style.transform = 'scale(' + (2020/width) + ') translate(' + (-100*left/2020) + '%, ' + (-100*top/940) + '%)';
    caption.textContent = description;
    control.querySelectorAll('[aria-pressed]').forEach((b,i)=>b.setAttribute('aria-pressed', String(index===i)));
  }
  [...control.children].forEach((button,i)=>button.onclick=()=>showZone(i));
  control.hidden = false;
  showZone(matchMedia('(max-width:600px)').matches ? 1 : 0);
}

const tour = document.querySelector('[data-tour]');
if(tour) import('./laboratorio.js?v=213').then(({start})=>start(tour)).catch(()=>{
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
