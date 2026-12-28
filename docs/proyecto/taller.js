import { animate, openMedia } from '../interfaz.js?v=184';
import { planDePago } from '../proyecciones.js';
import { balances } from '../saldo.js';
import {icon} from '../simbolos.js';

const panels = [...document.querySelectorAll('[data-panel]')];
const findPanel = key => panels.find(button=>button.dataset.panel===key);
function select(key) {
  const selected = findPanel(key) || panels[0];
  panels.forEach(button=>{
    const active=button===selected;
    button.setAttribute('aria-pressed',String(active));
    document.getElementById(button.dataset.panel).hidden=!active;
  });
  const example = document.getElementById(selected.dataset.panel);
  animate(example,[{opacity:.3,translate:'0 8px'},{opacity:1,translate:'0 0'}],340);
}
for(const button of panels) {
  button.insertAdjacentHTML('afterbegin',icon(button.dataset.icon));
  button.addEventListener('click',()=>{
    const key=button.dataset.panel;
    if(button.getAttribute('aria-pressed')==='true')return;
    select(key);
    history.replaceState(null,'','#'+key);
  });
}

const operations=document.querySelectorAll('[data-operation]');
const money=n=>'S/ '+(n/100).toLocaleString('en-US',{minimumFractionDigits:2});
function showMovement(type){
  const b=balances([{account:0,type,category:'Mercado',cents:12000}]);
  operations.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.operation===type)));
  document.querySelector('[data-debit]').textContent='−S/ 120.00';
  document.querySelector('[data-destination]').textContent=type==='Gasto'?'Mercado':'Efectivo';
  document.querySelector('[data-funds]').textContent=money(b.total);
  document.querySelector('[data-daily]').textContent=money(b.daily);
}
operations.forEach(button=>button.addEventListener('click',()=>showMovement(button.dataset.operation)));
showMovement('Transferencia');

const update=document.querySelector('[data-update]');
update.onclick=()=>{
  const row=document.querySelector('[data-row]');
  row.hidden=!row.hidden;
  document.querySelector('[data-sum]').textContent=row.hidden?'S/ 57.00':'S/ 65.00';
  update.textContent=row.hidden?'Actualizar con un viaje':'Deshacer viaje';
};

const sheets = document.querySelectorAll('[data-quota]');
function plan(count) {
  const months = ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sept','Oct','Nov','Dic'];
  const payments = planDePago(100000,count);
  const payment = payments[0]/100;
  document.querySelector('.payment b').textContent='S/ '+payment.toFixed(2);
  const amounts=new Map();
  for(const cents of payments) amounts.set(cents,(amounts.get(cents)||0)+1);
  document.querySelector('.schedule').textContent=[...amounts].map(([value,n])=>n+' × '+money(value)).join('  +  ');
  sheets.forEach(button=>button.setAttribute('aria-pressed',String(+button.dataset.quota===count)));
  document.querySelector('.bars').innerHTML=months.map((month,i)=>
    '<div style="--bar:'+ ((payments[i]||0)/334)+'%;--order:'+i+'"><i></i><span>'+month+'</span></div>'
  ).join('');
}
sheets.forEach(button=>button.addEventListener('click',()=>plan(+button.dataset.quota)));
plan(3);

const captions={
  calendario:['Calendario de gastos de diciembre','Agrupé los gastos por día. El tono de cada fecha indica cuánto se gastó y al tocarla se abren sus movimientos.'],
  ritmo:['Gasto acumulado por cuenta y periodo','Comparé el gasto acumulado hasta el día 27 con los mismos días del mes anterior. Así ambos periodos tienen la misma duración.'],
  perspectiva:['Detalle del saldo estimado al 31 de diciembre','Del saldo actual resté los pagos previstos y una estimación de los gastos habituales que faltan.']
};
const screen=document.querySelector('.inspect');
const caption=document.querySelector('.reading-caption');
const views=document.querySelectorAll('[data-view]');
let changing=0;
for(const choice of views) {
  choice.onclick=()=>{
    const seq=++changing;
    const key=choice.dataset.view;
    const photo=new Image(1080,2160);
    photo.alt=captions[key][0];
    screen.setAttribute('aria-busy','true');
    photo.onload=()=>{
      if(seq!==changing)return;
      views.forEach(b=>b.setAttribute('aria-pressed',String(b===choice)));
      screen.querySelector('img').replaceWith(photo);
      screen.setAttribute('aria-label','Ampliar '+photo.alt);
      caption.textContent=captions[key][1];
      screen.removeAttribute('aria-busy');
      animate(photo,[{opacity:.55},{opacity:1}],220);
    };
    photo.onerror=()=>{
      if(seq!==changing)return;
      screen.removeAttribute('aria-busy');
      caption.textContent='Vuelve a elegir la captura para cargarla.';
    };
    photo.src='../assets/beta20/'+key+'.png';
  };
}
screen.onclick=()=>{
  const image=screen.querySelector('img');
  openMedia(image.src,image.alt);
};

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
