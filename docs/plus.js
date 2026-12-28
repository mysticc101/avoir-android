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
// Ilustraciones pequeñas para reconocer las hojas sin descargar nueve capturas.
const sheetArt = {
  inicio: '<rect x="4" y="6" width="40" height="32" rx="6" fill="#8fd9bd"/><path fill="#0d8165" d="M4 12a6 6 0 0 1 6-6h28a6 6 0 0 1 6 6v3H4z"/><circle cx="10" cy="11" r="1.5" fill="#fff"/><rect x="9" y="20" width="11" height="13" rx="2" fill="#fff"/><path d="M25 31v-4m6 4V21m6 10v-7" stroke="#11664f" stroke-width="3"/>',
  analisis: '<circle cx="23" cy="23" r="13.5" stroke="#84b3ff" stroke-width="9"/><path d="M23 9.5a13.5 13.5 0 0 0-11.7 20.25" stroke="#3562b4" stroke-width="9" stroke-linecap="butt"/><path d="M25 3a19 19 0 0 1 19 19H32a7 7 0 0 0-7-7Z" fill="#386aca" stroke="#f5faff" stroke-width="1.5"/>',
  patrimonio: '<path d="M5 16 21 5l16 11zM6 32h30v5H6z" fill="#ac681a"/><path d="M9 17h5v14H9zm9 0h5v14h-5zm9 0h5v14h-5z" fill="#e9b565"/><circle cx="35" cy="30" r="10" fill="#ffdc83" stroke="#fff5d8" stroke-width="1.6"/><path d="M39 26h-6v5h5v4h-7m4-11v13" stroke="#a56312" stroke-width="1.8"/>',
  tarjetas: '<g transform="rotate(-12 19 18)"><rect x="4" y="7" width="34" height="23" rx="4" fill="#8460c6"/><path d="M4 13h34v4H4z" fill="#503294"/></g><rect x="10" y="15" width="35" height="24" rx="5" fill="#c2acfa" stroke="#f5edff" stroke-width="1.5"/><path d="M16 32h10" stroke="#5c40a6" stroke-width="2.5"/><rect x="16" y="21" width="8" height="6" rx="1.5" fill="white"/>',
  cuotas: '<rect x="6" y="8" width="36" height="31" rx="6" fill="#ffc2b3"/><path d="M6 14q0-6 6-6h24q6 0 6 6v4H6z" fill="#d46147"/><path d="M15 5v7m18-7v7" stroke="#913c2e" stroke-width="3"/><path d="M13 24h3m6 0h3m-12 7h3" stroke="#b14432" stroke-width="3"/><circle cx="34" cy="31" r="8.5" fill="#c74c32"/><path d="m30 31 3 3 5-6" stroke="white" stroke-width="2"/>',
  metas: '<circle cx="22" cy="24" r="17" fill="#f098b4"/><circle cx="22" cy="24" r="11" fill="#ffeff6"/><circle cx="22" cy="24" r="5.5" fill="#d64a7e"/><path d="M22 24 39 7" stroke="#872c54" stroke-width="2.8"/><path d="M33 13v-5l7-6v6h6l-7 6h-6z" fill="#b53367"/>',
  movimientos: '<rect x="3" y="5" width="36" height="16" rx="8" fill="#78d8d4"/><rect x="9" y="24" width="36" height="16" rx="8" fill="#10877f"/><path d="M11 13h18m-4-4 4 4-4 4" stroke="#085d61" stroke-width="2.4"/><path d="M37 32H19m4-4-4 4 4 4" stroke="white" stroke-width="2.4"/>',
  diario: '<rect x="9" y="4" width="31" height="36" rx="5" fill="#4d68ad"/><rect x="13" y="4" width="27" height="33" rx="4" fill="#a1bdf3"/><path d="M8 12h7m-7 9h7m-7 9h7" stroke="#354b94" stroke-width="3"/><path d="M21 13h12m-12 6h9" stroke="#fff" stroke-width="2.6"/><path d="M29 27h6v13l-3-3-3 3z" fill="#425aa0"/>',
  balance: '<path d="M24 6v31m-9 1h18M5 13h38" stroke="#288162" stroke-width="3"/><path d="m4 26 7-13 7 13m12 0 7-13 7 13" stroke="#50b38c" stroke-width="2"/><path d="M2 25h18a9 9 0 0 1-18 0m26 0h18a9 9 0 0 1-18 0" fill="#57c193"/><circle cx="24" cy="13" r="4.8" fill="#0b6a51"/><circle cx="24" cy="13" r="2" fill="#b7f0d9"/>'
};
for (const section of document.querySelectorAll('[data-book]')) {
  const nav = section.querySelector('.book-nav');
  const [prev,picker,next] = nav.querySelectorAll('button');
  const index = section.querySelector('.book-index');
  const grid = index.querySelector('.book-grid');
  const shot = section.querySelector('.sheet');
  const frame = section.querySelector('.book-frame');
  const caption = section.querySelector('[aria-live]');
  const base = new URL('.', shot.querySelector('img').src);
  let request = 0, current = 0;
  const options = pages.map(([file,title], i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.innerHTML = '<svg viewBox="0 0 48 44" aria-hidden="true">'+sheetArt[file]+'</svg>';
    button.append(title);
    button.onclick = () => { index.close(); goTo(i); };
    grid.append(button);
    return button;
  });
  function select(i) {
    current = i;
    const title = pages[i][1];
    picker.querySelector('span').textContent = title;
    picker.querySelector('small').textContent = (i+1)+' / '+pages.length;
    picker.setAttribute('aria-label',title+', '+(i+1)+' de '+pages.length+'. Elegir hoja');
    options.forEach((button, n) => {
      if(i===n) button.setAttribute('aria-current','page');
      else button.removeAttribute('aria-current');
    });
  }
  const cache = new Map([[0,shot.querySelector('img')]]);
  let target = 0;
  function imageFor(i,priority='low') {
    const existing = cache.get(i);
    if (existing && (!existing.complete || existing.naturalWidth)) return existing;
    const [file,title,copy] = pages[i];
    const photo = new Image();
    photo.alt = title + '. ' + copy;
    photo.decoding = 'async';
    photo.fetchPriority = priority;
    photo.src = new URL(file+'.webp',base);
    cache.set(i,photo);
    photo.decode?.().catch(()=>{}); // Si falla, se puede reintentar al elegir la hoja.
    return photo;
  }
  const wrap = n => (n + pages.length) % pages.length;
  const saveData = navigator.connection?.saveData;
  function warmWorkbook() {
    imageFor(0).loading = 'eager';
    imageFor(wrap(target+1));
    imageFor(wrap(target-1));
    if (!saveData) pages.forEach((_,i)=>imageFor(i));
  }
  // Mantengo la portada ligera y anticipo las dos direcciones al acercarse al libro.
  const nearby = section.closest('.book-more') || section;
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries=>{
      if (!entries.some(entry=>entry.isIntersecting)) return;
      observer.disconnect();
      warmWorkbook();
    },{rootMargin:'1400px 0px'});
    observer.observe(nearby);
  }
  for (const el of [nearby,...document.querySelectorAll('[href="#excel"], [data-panel="excel"]')]) {
    for (const event of ['focusin','pointerenter','pointerdown']) {
      el.addEventListener(event,warmWorkbook,{once:true,passive:true});
    }
  }
  if (location.hash==='#excel') warmWorkbook();
  function goTo(n) {
    const direction = n < target ? -1 : 1;
    const turn = ++request;
    const i = target = wrap(n);
    const [,title,copy] = pages[i];
    const photo = imageFor(i,'high');
    function present() {
      if (turn !== request) return;
      frame.removeAttribute('aria-busy');
      caption.textContent = copy;
      if (photo===shot.firstElementChild) return;
      const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches && photo.animate;
      shot.firstElementChild.getAnimations?.().forEach(a=>a.cancel());
      shot.replaceChildren(photo);
      shot.dataset.loaded = i;
      shot.setAttribute('aria-label','Ampliar '+title);
      select(i);
      frame.scrollTo(0,0);
      if (motion) {
        photo.animate([{opacity:.75,transform:'translateX('+(direction*18)+'px)'},{opacity:1,transform:'none'}],
          {duration:180,easing:'cubic-bezier(.2,.75,.22,1)'});
      }
      if (saveData) {
        imageFor(wrap(i+1));
        imageFor(wrap(i-1));
      }
    }
    if (photo.complete && photo.naturalWidth) return present();
    frame.setAttribute('aria-busy','true');
    photo.fetchPriority = 'high';
    photo.onload = present;
    photo.onerror = () => {
      if (turn !== request) return;
      target = current;
      caption.textContent = 'No se pudo cargar la hoja. Elígela otra vez.';
      frame.removeAttribute('aria-busy');
    };
  }
  picker.onclick = () => {
    options.forEach((b,i)=>{ b.autofocus = i===current; });
    index.showModal();
  };
  index.querySelector('.book-top button').onclick = () => index.close();
  index.addEventListener('click',e=>{
    if(e.target!==index)return;
    const rect=index.getBoundingClientRect();
    if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom) index.close();
  });
  index.addEventListener('close',()=>picker.focus({preventScroll:true}));
  grid.addEventListener('keydown',e=>{
    const i=options.indexOf(e.target);
    const key={ArrowRight:i+1, ArrowLeft:i-1, ArrowDown:i+3, ArrowUp:i-3, Home:0, End:pages.length-1}[e.key];
    if(key===undefined || e.altKey || e.ctrlKey || e.metaKey)return;
    e.preventDefault();
    options[(key+pages.length)%pages.length].focus();
  });
  prev.onclick = () => goTo(target-1);
  next.onclick = () => goTo(target+1);
  shot.dataset.loaded = 0;
  select(0);
  nav.hidden = false;
  caption.textContent = pages[0][2];
}

const tour = document.querySelector('[data-tour]');
if(tour) import('./laboratorio.js?v=219').then(({start})=>start(tour)).catch(()=>{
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
    part('save').hidden = !second || saved;
    part('restart').hidden = !saved;
    part('left').textContent = saved ? 'Una sola lectura' : 'Una línea repetida';
    counter.classList.toggle('saved',saved);
    part('feedback').textContent = saved
      ? 'Guardé los tres productos en un solo gasto de S/ 18.40. La garantía reutiliza el mismo comprobante.'
      : 'La leche ya estaba en la primera foto. El total sube solo S/ 8.40 por las manzanas.';
    if(!second) {
      part('left').textContent = 'Primera foto';
      part('feedback').textContent = 'Añade la segunda foto para ver qué pasa con la leche.';
    }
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
