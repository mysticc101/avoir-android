import { animate, openMedia } from '../interfaz.js?v=184';
import { planDePago } from '../proyecciones.js';
import {icon} from '../simbolos.js';

const panels = [...document.querySelectorAll('[data-panel]')];
const findPanel = key => panels.find(button=>button.dataset.panel===key);
function select(key,focus=false) {
  const selected = findPanel(key) || panels[0];
  panels.forEach(button=>{
    const active=button===selected;
    button.setAttribute('aria-pressed',String(active));
    document.getElementById(button.dataset.panel).hidden=!active;
  });
  if(focus) selected.focus({preventScroll:true});
  const example = document.getElementById(selected.dataset.panel);
  animate(example,[{opacity:.3,translate:'0 8px'},{opacity:1,translate:'0 0'}],340);
}
function choose(key,focus) {
  select(key,focus);
  history.replaceState(null,'','#'+key);
  if (focus) document.querySelector('.demos').scrollIntoView({block:'start'});
}
for(const button of panels) {
  button.insertAdjacentHTML('afterbegin',icon(button.dataset.icon));
  button.addEventListener('click',()=>choose(button.dataset.panel,false));
}
for(const button of document.querySelectorAll('[data-next]')) {
  button.addEventListener('click',()=>choose(button.dataset.next,true));
}

const sheets = document.querySelectorAll('[data-quota]');
function plan(count) {
  const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sept','Oct','Nov','Dic'];
  const payments = planDePago(90000,count);
  const payment = payments[0]/100;
  document.querySelector('.payment b').textContent='S/ '+payment.toFixed(2);
  sheets.forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.quota===count)));
  document.querySelector('.bars').innerHTML=months.map((month,i)=>
    '<div style="--bar:'+ ((payments[i]||0)/900)+'%;--order:'+i+'"><i></i><span>'+month+'</span></div>'
  ).join('');
}
sheets.forEach(button=>button.addEventListener('click',()=>plan(+button.dataset.quota)));
plan(3);

document.querySelectorAll('[data-photo]').forEach(button=>{
  button.onclick=()=>openMedia(button.querySelector('img').src,button.dataset.photo);
});

function loadPanel(){
  const key = location.hash.slice(1);
  if (findPanel(key)) {
    select(key);
    // Los enlaces compartidos abren la experiencia con el selector a la vista.
    window.scrollTo({top:0,behavior:'instant'});
  }
}
window.addEventListener('hashchange',loadPanel);
loadPanel();
