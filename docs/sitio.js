const $ = s => document.querySelector(s);
const steps = Array.from(document.querySelectorAll('#items button'));
const units = Array.from(document.querySelectorAll('[data-currency]'));
const menu = $('#menu');
const theme = $('#theme');
const stage = $('.demo');
const screenImage = $('#screen');
const home = $('.phone');
const slide = () => steps.find(s => s.getAttribute('aria-pressed') === 'true');
const narrow = matchMedia('(max-width: 760px)');
let revision = 0;
let currency = 'PEN';
let dark = false;

// Cambio la captura y el texto al mismo tiempo para que coincidan incluso con una conexión lenta.
async function show({step = slide(), code = currency, night = dark}) {
  const number = ++revision;
  const folder = code === 'USD' ? 'assets/usd/' : 'assets/';
  const sources = [folder + (night ? 'noche' : 'inicio') + '.webp',folder + (night ? 'oscuro/' : '') + step.dataset.screen + '.webp'];
  $('#status').textContent = '';
  try {
    await Promise.all(sources.map(src => {
      const img = new Image();
      img.src = src;
      return img.decode();
    }));
  } catch {
    if (number === revision) $('#status').textContent = 'No se pudo cargar la captura. Vuelve a intentarlo.';
    return;
  }
  if (number !== revision) return;
  if (code !== currency || night !== dark) home.src = sources[0];
  if (step !== slide() || code !== currency || night !== dark) {
    screenImage.src = sources[1];
    screenImage.alt = step.dataset.alt;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      screenImage.animate([{opacity:.52,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:235,easing:'ease-out'});
    }
  }
  currency = code;
  dark = night;
  updateWidget();
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]').content = dark ? '#0c0e16' : '#f8fbf6';
  theme.title = dark ? 'Usar modo claro' : 'Usar modo oscuro';
  theme.setAttribute('aria-label',theme.title);
  stage.dataset.slide = step.dataset.screen;
  for (const text of document.querySelectorAll('[data-for]')) text.hidden = text.dataset.for !== step.dataset.screen;
  for (const s of steps) s.setAttribute('aria-pressed',String(s === step));
  for (const choice of units) choice.setAttribute('aria-pressed',String(choice.dataset.currency === code));
}
for (const choice of units) choice.onclick = () => show({code:choice.dataset.currency});
for (const step of steps) step.onclick = () => show({step});
function move(delta, focus = false) {
  const step = steps[(steps.indexOf(slide()) + delta + steps.length) % steps.length];
  if (focus) step.focus({preventScroll:true});
  show({step});
}
$('#next').onclick = () => move(1);
$('#prev').onclick = () => move(-1);
$('#items').onkeydown = e => {
  if (!['ArrowRight','ArrowLeft'].includes(e.key)) return;
  e.preventDefault();
  move(e.key === 'ArrowRight' ? 1 : -1,true);
};
let touch;
$('.visual').addEventListener('touchstart', e => {
  touch = e.touches.length === 1 ? e.touches[0] : null;
},{passive:true});
$('.visual').addEventListener('touchend', e => {
  if (!touch) return;
  const dx = e.changedTouches[0].clientX - touch.clientX;
  const dy = e.changedTouches[0].clientY - touch.clientY;
  if (Math.abs(dx) > Math.max(50,Math.abs(dy)*1.6)) move(dx < 0 ? 1 : -1);
  touch = null;
},{passive:true});

function toggleMenu(open){
  $('#links').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.hidden = !narrow.matches;
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  toggleMenu(open);
  if(open) $('#links a').focus({preventScroll:true});
};
narrow.onchange = () => {menu.hidden = !narrow.matches; toggleMenu(false)};
document.addEventListener('click',e => {if(!e.target.closest('#menu'))toggleMenu(false)});
document.addEventListener('keydown',e => {
  if(e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin',e => {if(!e.target.closest('header'))toggleMenu(false)});
$('.migration').onclick = () => {$('#actualizar').open = true};
theme.hidden = false;
theme.onclick = () => show({night:!dark});
if (matchMedia('(prefers-color-scheme: dark)').matches) show({night:true});

const preview = $('#preview');
for(const device of document.querySelectorAll('.device,.sample')){
  const sample=device.classList.contains('sample');
  const opener = sample ? device : document.createElement('button');
  if(!sample) opener.className='expand';
  if(!sample) opener.setAttribute('aria-label',device.closest('.stage')?'Ampliar inicio':'Ampliar captura');
  opener.setAttribute('aria-haspopup','dialog');
  opener.onclick=()=>{
    const image=device.querySelector('img');
    const large=preview.querySelector('img');
    large.src=image.src;
    large.alt=image.alt;
    preview.showModal();
    preview.scrollTop=0;
  };
  if(!sample) device.append(opener);
}
preview.onclick=e=>{if(e.target===preview || e.target.closest('button'))preview.close()};

const motion = $('.motion');
motion.hidden = false;
motion.onclick = () => {
  const paused = $('.scene').classList.toggle('still');
  motion.title = paused ? 'Reanudar paisaje' : 'Pausar paisaje';
  motion.setAttribute('aria-label', motion.title);
  motion.querySelector('path').setAttribute('d', paused ? 'M7 5l11 7-11 7Z' : 'M9 6v12M15 6v12');
};

const picker = $('.studio-art img');
let selection = 0;
async function updateWidget(){
  const which = $('[data-widget][aria-pressed=true]');
  const size = $('[data-size][aria-pressed=true]');
  const label = which.textContent + ', tamaño ' + size.textContent + ' en el editor de Inicio.';
  const path = 'assets/' + which.dataset.widget + '-' + size.dataset.size + (dark ? '-oscuro' : '') + '.webp';
  const token = ++selection;
  const next = new Image();
  next.src = path;
  try { await next.decode() } catch {
    if (token === selection) $('#status').textContent = 'No se pudo cargar la vista previa.';
    return;
  }
  if(token !== selection) return;
  picker.src = path;
  picker.alt = label;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    picker.animate([{opacity:.65,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:270,easing:'ease-out'});
}
for(const control of document.querySelectorAll('.studio button')){
  control.onclick = () => {
    for(const b of control.parentElement.children) b.setAttribute('aria-pressed',String(b === control));
    updateWidget();
  };
}
const film = $('#film');
const video = film.querySelector('video');
for(const link of document.querySelectorAll('[data-video]')){
  link.onclick = e => {
    if(e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !film.showModal) return;
    e.preventDefault();
    video.src = link.href;
    video.setAttribute('aria-label',link.dataset.video === 'recorrido' ?
      'Recorrido por Avoir con ejemplos de boletas, avisos bancarios y presupuesto' :
      link.dataset.video === 'compartir-y-vincular' ? 'Repartir el importe de una cena y revisar la coincidencia con un aviso bancario' :
      'Galería, selección del tamaño y resultado en Inicio');
    film.showModal();
    video.play().catch(()=>{ /* Si el navegador bloquea el inicio automático, dejo los controles a mano. */ });
  };
}
film.onclick = e => {if(e.target === film || e.target.closest('button')) film.close()};
film.onclose = () => { video.pause(); video.removeAttribute('src'); video.load() };


