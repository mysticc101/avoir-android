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

const sticky=()=>$('header').classList.toggle('stuck',window.scrollY>8);
sticky();window.addEventListener('scroll',sticky,{passive:true});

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

  viewer.showModal();
  if(kind==='film') media.play().catch(()=>{});
}
if(viewer.showModal){
  $('.watch').onclick=e=>{
    if(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    openMedia(e.currentTarget.href,'Recorrido sin sonido por avisos bancarios, reparto de gastos, tarjetas y análisis','film');
  };
  viewer.onclick=e=>{if(e.target===viewer||e.target.closest('button'))viewer.close();};
  viewer.onclose=()=>{
    viewer.querySelector('video')?.pause();
    viewer.querySelector('div').replaceChildren();
  };
}

  for (const anchor of $$('[data-photo]')) {
    anchor.addEventListener('click', event => {
      if(!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      openMedia(anchor.href, anchor.dataset.photo);
    });
  }
