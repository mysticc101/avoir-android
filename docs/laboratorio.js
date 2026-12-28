import {openMedia,viewer} from './interfaz.js?v=184';
import {icon} from './simbolos.js';
import {balances,initialEntries,accounts,monthBudget} from './saldo.js';
import {exampleBook as book,timeline,ticketTotal,items} from './ensayo.js';

const plans=[
 ['Avisos','Avisos','Del aviso al movimiento','Elige la cuenta y categoría. Guarda el aviso y mira cómo cambia tu saldo.','15 avisos al mes y 3 reglas activas.','Avisos y reglas sin límite mensual.'],
 ['Boletas','Reparto','De la foto al gasto','Lee la boleta de ejemplo, corrige las cantidades y comprueba el total antes de guardar.','5 boletas al mes.','Lecturas sin límite mensual.'],
 ['Pagos','Cuenta','¿Al contado o en cuotas?','Elige una compra y recorre los próximos 90 días. Fíjate en el dinero que queda tras cada pago.','1 comparación al mes.','Compara todas las compras que quieras.'],
 ['Excel','Excel','Tu libro, a tu manera','Elige un color y añade un viaje. Sigue los S/ 12 en el panel, el diario y el presupuesto.','Explora las nueve hojas, también en la prueba.','Con Plus de pago, crea tu archivo y cambia su color cuando quieras.'],
 ['Estilos','Inicio','Tu inicio, a tu manera','Prueba los colores de día y de noche. Toca la pantalla para verla en detalle.','Jade y los modos claro y oscuro.','Cinco estilos con sus iconos y los once widgets.']
];
const styles=[['Jade','jade'],['Océano','oceano'],['Violeta','violeta'],['Cereza','cereza'],['Grafito','grafito']];
const money=n=>(n<0?'−':'')+'S/ '+(Math.abs(n)/100).toLocaleString('en-US',{minimumFractionDigits:2});
const sum=n=>'S/ '+(n/100).toFixed(2);
const metric=(label,value)=>'<div class="lab-metric"><span>'+label+'</span><strong>'+value+'</strong></div>';
const choices=(field,label,values,current)=>'<div class="lab-options" role="group" aria-label="'+label+'">'+values.map((v,i)=>
  '<button type="button" data-op="'+field+'" data-index="'+i+'" aria-pressed="'+(i===current)+'">'+v+'</button>').join('')+'</div>';
const primary=(action,label,disabled=false)=>'<button class="lab-primary" data-op="'+action+'" '+(disabled?'disabled':'')+'>'+label+'</button>';
const expenses=(value,category,note,account,id)=>({type:'Gasto',category,cents:value,note,account,id});
const saved=id=>book.entries.find(e=>e.id===id);
const fresh=()=>({account:0,category:0,scanned:false,units:[1,1,1],amount:1,parts:0,day:0,sheet:0,bookColor:0,style:1,night:null});
const labels=['Comida','Café'];
const amounts=[45000,90000,120000];
const counts=[3,6];
function done(entry) {
  const snapshot=balances(book.entries);
  return '<div class="lab-success">'+icon('OK')+'</div><strong>Gasto registrado</strong>'+
    '<div class="lab-pane">'+metric(entry.note,'−'+money(entry.cents))+metric(entry.category,accounts[entry.account])+'</div>'+
    '<div class="lab-pane">'+metric('Saldo total',money(snapshot.total))+
    '<small>Disponible del presupuesto</small><progress aria-label="Presupuesto disponible" max="'+monthBudget+'" value="'+Math.max(0,snapshot.remaining)+'"></progress>'+
    metric('Este mes',money(snapshot.remaining))+'</div>'+
    (entry.id==='alert' ? '<button class="lab-rule" data-op="preview-rule">'+icon('Avisos')+' Probar la regla con otro aviso</button>' : '')+
    primary('open-book','Ver en Mi Excel '+icon('Abrir'));
}
function notice(s) {
  const entry=saved('alert');
  if(entry&&s.previewRule){
    return '<div class="lab-notice">'+icon('Avisos')+'<div><b>Otro aviso de tu banco</b><span>Pagaste S/ 12.00 en Café Luna.</span></div></div>'+
      '<div class="lab-pane"><b>Regla de ejemplo</b><p>Si pagas hasta S/ 18 en Café Luna, usa '+entry.category+'.</p>'+
      metric('Categoría sugerida',entry.category)+metric('Cuenta',accounts[entry.account])+'</div>'+
      '<small>Es una vista previa. El saldo sigue igual.</small>'+primary('close-rule','Volver al gasto');
  }
  if(entry)return done(entry);
  return '<div class="lab-notice">'+icon('Avisos')+'<div><b>Aviso de tu banco</b><span>Pagaste S/ 18.00 en Café Luna.</span></div></div>'+
    '<div class="lab-pane">'+metric('Café Luna','−S/ 18.00')+
    '<small>Cuenta</small>'+choices('account','Cuenta del aviso',accounts,s.account)+
    '<small>Categoría</small>'+choices('category','Categoría del aviso',labels,s.category)+'</div>'+
    primary('register','Confirmar gasto');
}
function receipt(s){
  const entry=saved('receipt');
  if(entry)return done(entry);
  if(!s.scanned)return '<div class="lab-camera"><div class="lab-paper"><b>MERCADO LOS PINOS</b><small>Boleta de venta</small>'+
    items.map(i=>metric(i.name,sum(i.price))).join('')+metric('TOTAL',sum(ticketTotal(s.units)))+'</div></div>'+
    primary('scan',icon('Reparto')+' Leer boleta de ejemplo');
  const total=ticketTotal(s.units);
  return '<strong>Mercado Los Pinos</strong><div class="lab-pane">'+items.map(({name,price},i)=>
    '<div class="lab-item"><span>'+name+'<small>'+sum(s.units[i]*price)+'</small></span>'+
    '<button data-op="less" data-index="'+i+'" aria-label="Quitar '+name+'" '+(s.units[i]===0?'disabled':'')+'>−</button><b>'+s.units[i]+'</b>'+
    '<button data-op="more" data-index="'+i+'" aria-label="Añadir '+name+'" '+(s.units[i]===9?'disabled':'')+'>+</button></div>').join('')+
    metric('Total',sum(total))+'</div>'+primary('purchase','Guardar gasto', !total);
}
function payment(s) {
  const price=amounts[s.amount], parts=counts[s.parts];
  const full=timeline(price,1), plan=timeline(price,parts);
  const y=value=>Math.round(108-value/1500);
  const path=data=>data.map((n,i)=>(i?'H'+(i*3)+'V':'M0 ')+y(n)).join(' ');
  const lines=[full,plan].map((data,i)=>'<path class="line'+i+'" d="'+path(data)+'"/><circle class="dot'+i+'" r="4" cx="'+s.day*3+'" cy="'+y(data[s.day])+'"/>').join('');
  return choices('amount','Importe de la compra',amounts.map(n=>'S/ '+n/100),s.amount)+
    '<div class="lab-projection"><span>Saldo inicial de S/ 1,500</span>'+
    '<div class="lab-values"><div>Al contado<b>'+money(full[s.day])+'</b></div><div>En '+parts+' cuotas<b>'+money(plan[s.day])+'</b></div></div>'+
    '<div class="lab-graph"><svg viewBox="-6 0 282 118" aria-hidden="true"><path d="M0 108H270M0 58H270" class="grid"/>'+lines+
    '<path d="M'+s.day*3+' 0v108" class="cursor"/><circle cx="'+s.day*3+'" cy="108" r="6" class="handle"/></svg>'+
    '<input aria-label="Día de la proyección" type="range" min="0" max="90" value="'+s.day+'"></div>'+
    '<div class="lab-scale"><span>Hoy</span><span>30 d</span><span>60 d</span><span>90 d</span></div>'+
    '<output>'+(s.day?'Día '+s.day:'Hoy')+' · '+(plan[s.day]===full[s.day]?'Mismo saldo':money(plan[s.day]-full[s.day])+' más de saldo con cuotas')+'</output></div>'+
    choices('parts','Cuotas sin interés',counts.map(n=>n+' × '+money(price/n)),s.parts)+
    '<small>Sin intereses · Un pago cada 30 días</small>';
}
// El libro tiene su propio color. Cambiar el aspecto del teléfono no lo sobrescribe.
const workbookColors=[
  ['#00715B','#113D38','#436EAC','#935BAC'],
  ['#155CAB','#102D54','#725AAC','#AA4B78'],
  ['#6B42B7','#352357','#3369A4','#B74972'],
  ['#A62956','#51182F','#4268AC','#875BB0'],
  ['#485569','#212C3D','#3872BA','#905DAA']
];
function workbook(s){
  const data=balances(book.entries),rows=[...book.entries].reverse().concat(initialEntries);
  const taxi=Boolean(saved('taxi'));
  const [accent,header,market,coffee]=workbookColors[s.bookColor];
  const sectors={Transporte:accent,Mercado:market,Comida:'#BD5835','Café':coffee};
  const palette='<div class="book-colors" role="group" aria-label="Color del Excel">'+
    styles.map(([name],i)=>'<button type="button" data-op="bookColor" data-index="'+i+'" aria-pressed="'+(i===s.bookColor)+'" aria-label="'+name+'" title="'+name+'" style="--dot:'+workbookColors[i][0]+'">'+(i===s.bookColor?icon('OK'):'')+'</button>').join('')+'</div>';
  const cell=(label,value,changed)=>'<div class="'+(changed&&taxi?'lab-delta':'')+'"><span>'+label+'</span><strong>'+money(value)+'</strong></div>';
  const grid=(...cells)=>'<div class="lab-cells">'+cells.join('')+'</div>';
  let at=0;
  const top=Object.entries(data.byCategory).sort((a,b)=>b[1]-a[1]);
  const stops=top.map(([name,value])=>{
    const start=at;
    at+=100*value/data.expenses;
    return sectors[name]+' '+start+'% '+at+'%';
  });
  const month=grid(cell('Ingresos',data.income),cell('Gastos',data.expenses,true),cell('Balance',data.income-data.expenses,true))+
    '<h4>Gastos por categoría</h4><div class="lab-breakdown"><div class="lab-ring" aria-hidden="true" style="background:conic-gradient('+stops.join(',')+')"></div>'+
    '<div>'+top.map(([name,value])=>'<div style="--sector:'+sectors[name]+'" class="'+(name==='Transporte'&&taxi?'lab-delta':'')+'">'+metric(name,money(value))+'</div>').join('')+'</div></div>';
  const budget=grid(cell('Presupuesto',monthBudget),cell('Disponible',data.remaining,true),cell('Por día',data.daily,true))+
    '<h4>Uso del presupuesto</h4><div class="lab-limit">'+metric('Gastado',money(data.expenses))+
    '<progress value="'+Math.min(data.expenses,monthBudget)+'" max="'+monthBudget+'" aria-label="Presupuesto utilizado"></progress>'+
    metric(data.remaining<0?'Por encima del límite':'Por utilizar',money(Math.abs(data.remaining)))+'</div>';
  // Los nombres libres de la demo no se insertan en el HTML.
  const journal='<h4>Diario · '+rows.length+' movimientos</h4><div class="lab-lines" tabindex="0" aria-label="Movimientos del diario">'+rows.map(entry=>
    metric(entry.id ? entry.note : entry.category||entry.type,(entry.type==='Gasto'?'−':entry.type==='Transferencia'?'↔ ':'')+money(entry.cents))).join('')+'</div>';
  return '<div class="lab-book"><div>'+icon('Excel')+' Mi Excel<button data-op="full-book" aria-label="Ampliar la captura de ejemplo en Jade"><img src="assets/libro/inicio.webp" alt="Ejemplo del panel de Excel de Avoir">'+icon('Abrir')+'</button></div>'+
    '<div class="lab-sheet" style="--book-ink:'+accent+';--book-head:'+header+'">'+choices('sheet','Vistas de la simulación',['Panel','Diario','Presupuesto'],s.sheet)+
    [month,journal,budget][s.sheet]+'</div>'+palette+'</div>'+primary('taxi',taxi?'Deshacer viaje':'Añadir viaje · S/ 12.00');
}

const skinPath=s=>'assets/plus/inicio-'+styles[s.style][1]+(s.night?'':'-claro')+'.png?v=213';
const skinTitle=s=>'Inicio con '+styles[s.style][0]+' en modo '+(s.night?'oscuro':'claro');
function appearance(s){
  return '<button class="lab-shot" data-op="expand" aria-label="Ampliar '+skinTitle(s)+'"><img src="'+skinPath(s)+'" alt="'+skinTitle(s)+'"></button>'+
    '<div class="lab-palette"><b>'+styles[s.style][0]+'</b><div role="group" aria-label="Estilos de Avoir">'+
    styles.map(([title,key],i)=>'<button data-op="style" aria-label="'+title+'" data-index="'+i+'" aria-pressed="'+(s.style===i)+'"><img src="assets/plus/'+key+'.svg" alt=""></button>').join('')+'</div></div>'+
    choices('night','Modo de la vista previa',['Claro','Oscuro'],s.night);
}

export function start(tour){
  const find=key=>tour.querySelector(key);
  const scene=find('.lab-preview'), info=find('.lab-info'), choices=find('.plan-choices');
  const templates=[notice,receipt,payment,workbook,appearance];
  const announce=message=>find('[role=status]').textContent=message;
  let page=0, state=fresh();
  let request=0;
  async function swapStyle(op,i){
    const frame=find('.lab-shot');
    if(state[op]===i&&!frame.hasAttribute('aria-busy'))return;
    const token=++request;
    state[op]=i;
    const image=new Image();
    image.alt=skinTitle(state);
    image.src=skinPath(state);
    frame.setAttribute('aria-busy','true');
    function sync(){
      for(const choice of scene.querySelectorAll('[data-op=style],[data-op=night]'))
        choice.setAttribute('aria-pressed',String(Number(choice.dataset.index)===state[choice.dataset.op]));
    }
    sync();
    try { await image.decode(); }
    catch {
      if(token!==request)return;
      state.style=Number(frame.dataset.style);
      state.night=Number(frame.dataset.night);
      sync();
      frame.removeAttribute('aria-busy');
      announce('No se pudo cargar ese estilo. Vuelve a intentarlo.');
      return;
    }
    if(token!==request)return;
    // Siempre queda una imagen opaca debajo. Una pulsación más reciente gana incluso con red lenta.
    frame.dataset.style=state.style;
    frame.dataset.night=state.night;
    find('.lab-palette b').textContent=styles[state.style][0];
    frame.setAttribute('aria-label','Ampliar '+image.alt);
    frame.removeAttribute('aria-busy');
    const previous=frame.lastElementChild;
    previous.getAnimations().forEach(a=>a.finish());
    frame.replaceChildren(previous,image);
    previous.alt='';
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches && image.animate) {
      const origin=op==='night' ? (i?'74% 94%':'26% 94%') : (12+19*i)+'% 90%';
      await image.animate([
        {clipPath:'circle(0% at '+origin+')'},
        {clipPath:'circle(150% at '+origin+')'}
      ],{duration:540,easing:'cubic-bezier(.4,0,.18,1)'}).finished;
    }
    previous.remove();
  }
  function paint(){
    request++;
    const showLink=book.entries.length>0&&[0,1,3].includes(page);
    find('.lab-links').hidden=!showLink;
    scene.dataset.mode=String(page);
    scene.innerHTML=templates[page](state);
    if(page===4){
      const frame=find('.lab-shot');
      frame.dataset.style=state.style;
      frame.dataset.night=state.night;
    }
    if(page===2)find('.lab-graph input').setAttribute('aria-valuetext',find('output').textContent);
  }
  function select(index){
    if(page===index&&scene.childElementCount)return;
    page=index;
    if(page===4&&state.night==null)state.night=Number(document.documentElement.classList.contains('dark'));
    [...choices.children].forEach((tab,i)=>tab.setAttribute('aria-pressed',String(i===page)));
    const [,,heading,tip,free,plus]=plans[page];
    info.innerHTML='<h3>'+heading+'</h3><p>'+tip+'</p><dl><dt>Gratis</dt><dd>'+free+'</dd><dt>Plus</dt><dd>'+plus+'</dd></dl>';
    paint();
  }
  plans.forEach(([name,symbol],i)=>{
    const tab=document.createElement('button');
    tab.innerHTML=icon(symbol)+name;
    tab.onclick=()=>select(i);
    choices.append(tab);
  });
  scene.addEventListener('input',e=>{
    if(!e.target.matches('[type=range]'))return;
    state.day=Number(e.target.value);
    // Se mantienen el puntero y el foco durante todo el arrastre.
    const sample=document.createElement('div');
    sample.innerHTML=payment(state);
    for(const selector of ['.lab-values','.lab-graph svg','output']){
      find(selector).replaceWith(sample.querySelector(selector));
    }
    e.target.setAttribute('aria-valuetext',find('output').textContent);
  });
  scene.addEventListener('click',e=>{
    const button=e.target.closest('[data-op]');
    if(!button)return;
    const op=button.dataset.op, i=Number(button.dataset.index);
    const keyboard=e.detail===0;
    let next;
    switch(op){
      case 'preview-rule':state.previewRule=true;next='[data-op=close-rule]';break;
      case 'close-rule':state.previewRule=false;next='[data-op=preview-rule]';break;
      case 'register': book.record(expenses(1800,labels[state.category],'Café Luna',state.account,'alert'));break;
      case 'scan':state.scanned=true;next='[data-op=more]';break;
      case 'purchase':{
        const amount=ticketTotal(state.units);
        if(!amount)return;
        book.record(expenses(amount,'Mercado','Mercado Los Pinos',0,'receipt'));next='[data-op=open-book]';break;
      }
      case 'more': case 'less':
        state.units[i]=Math.max(0,Math.min(9,state.units[i]+(op==='more'?1:-1)));
        announce(items[i].name+' × '+state.units[i]+'. Total '+money(ticketTotal(state.units)));
        break;
      case 'open-book':state.sheet=1;select(3);next='[data-op=sheet][aria-pressed=true]';break;
      case 'taxi':
        if(saved('taxi')) book.remove('taxi');
        else book.record(expenses(1200,'Transporte','Taxi',0,'taxi'));
        break;
      case 'style':case 'night':swapStyle(op,i);return;
      case 'full-book':case 'expand':{
        const photo=op==='expand'?button.lastElementChild:button.querySelector('img');
        if(viewer?.showModal)openMedia(photo.src,photo.alt,op==='full-book'?'sheet':undefined);
        else location.href=photo.src;
        return;
      }
      case 'account':case 'category':case 'amount':case 'parts':case 'bookColor':case 'sheet':
        state[op]=i;break;
      default:return;
    }
    if(!['register','purchase','taxi','open-book'].includes(op))paint();
    if(op==='bookColor' && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      scene.querySelector('.lab-sheet')?.animate?.([{opacity:.45},{opacity:1}],{duration:340,easing:'ease-out'});
    if(op==='sheet' && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      scene.querySelector('.lab-book')?.animate?.([{transform:'translateY(8px)',opacity:.5},{transform:'none',opacity:1}],{duration:320,easing:'ease-out'});
    if(keyboard) {
      const sameOp='[data-op="'+op+'"]'+(Number.isInteger(i)?'[data-index="'+i+'"]':'');
      (find(next||sameOp+':not(:disabled)')||find('.lab-preview button:not(:disabled)'))?.focus({preventScroll:true});
    }
  });
  book.subscribe(reason=>{
    if(!saved('alert'))state.previewRule=false;
    if(reason==='reset') {state={...fresh(),night:state.night};announce('Demo reiniciada');}
    else announce('Saldo actualizado a '+money(balances(book.entries).total));
    paint();
  });
  find('[data-reset-lab]').onclick=()=>book.reset();
  find('.lab-links a').onclick=()=>{
    document.querySelector('[data-demo] [data-go="Inicio"]')?.click();
  };
  tour.hidden=false;
  select(0);
}
