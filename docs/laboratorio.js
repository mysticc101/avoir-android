import {openMedia,viewer} from './interfaz.js?v=184';
import {icon} from './simbolos.js';
import {balances,initialEntries,accounts,monthBudget} from './saldo.js';
import {exampleBook as book,timeline,ticketTotal,items} from './ensayo.js';

const plans=[
 ['Avisos','Avisos','Del aviso al movimiento','Elige la cuenta y categoría. Guarda el aviso y mira cómo cambia tu saldo.','15 avisos al mes y 3 reglas activas.','Avisos y reglas sin límite mensual.'],
 ['Boletas','Reparto','De la foto al gasto','Lee la boleta de ejemplo, corrige las cantidades y comprueba el total antes de guardar.','5 boletas al mes.','Lecturas sin límite mensual.'],
 ['Pagos','Cuenta','¿Al contado o en cuotas?','Elige una compra y recorre los próximos 90 días. Fíjate en el dinero que queda tras cada pago.','1 comparación al mes.','Compara todas las compras que quieras.'],
 ['Excel','Excel','Un solo archivo, siempre al día','Prueba a registrar un viaje. El resumen y el diario se actualizan con los movimientos de la demo.','Tu primer libro completo.','Actualización automática del mismo Excel.'],
 ['Estilos','Inicio','Tu inicio, a tu manera','Toca un icono para ver la pantalla real de Avoir con ese estilo. Toca la pantalla para ampliarla.','Jade y los modos claro y oscuro.','Cinco estilos con sus iconos y los once widgets.']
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
const fresh=()=>({account:0,category:0,scanned:false,units:[1,1,1],amount:1,parts:0,day:0,sheet:0,style:1});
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
function workbook(s){
  const data=balances(book.entries),rows=[...book.entries].reverse().concat(initialEntries);
  const top=Object.entries(data.byCategory).sort((a,b)=>b[1]-a[1]);
  const summary=metric('Ingresos',money(data.income))+metric('Gastos',money(data.expenses))+metric('Balance',money(data.income-data.expenses))+
    '<div class="lab-hist">'+top.map(([name,value])=>'<div><span>'+name+'</span><i style="width:'+100*value/top[0][1]+'%"></i><span>'+sum(value)+'</span></div>').join('')+'</div>';
  // El diario muestra categorías fijas. Las notas personales nunca pasan al HTML.
  const journal='<div class="lab-lines" tabindex="0" aria-label="Movimientos del diario">'+rows.map(entry=>
    metric(entry.id ? entry.note : entry.category||entry.type,(entry.type==='Gasto'?'−':'')+money(entry.cents))).join('')+'</div>';
  return '<div class="lab-book"><div>'+icon('Excel')+' Mi Excel <small>'+rows.length+' mov.</small></div>'+
    choices('sheet','Hoja del libro',['Resumen','Diario'],s.sheet)+(s.sheet?journal:summary)+'</div>'+
    primary('taxi',saved('taxi')?'Deshacer viaje':'Añadir viaje · S/ 12.00');
}
function appearance(s){
  const [name,file]=styles[s.style];
  return '<button class="lab-shot" data-op="expand" aria-label="Ampliar Inicio en '+name+'"><img src="assets/plus/inicio-'+file+'.png" alt="Inicio con '+name+'"></button>'+
    '<div class="lab-palette"><b>'+name+'</b><div role="group" aria-label="Estilos de Avoir">'+
    styles.map(([title,key],i)=>'<button data-op="style" aria-label="'+title+'" data-index="'+i+'" aria-pressed="'+(s.style===i)+'"><img src="assets/plus/'+key+'.svg" alt=""></button>').join('')+'</div></div>';
}

export function start(tour){
  const find=key=>tour.querySelector(key);
  const scene=find('.lab-preview'), info=find('.lab-info'), choices=find('.plan-choices');
  const templates=[notice,receipt,payment,workbook,appearance];
  const announce=message=>find('[role=status]').textContent=message;
  let page=0, state=fresh();
  function paint(){
    const showLink=book.entries.length>0&&[0,1,3].includes(page);
    find('.lab-links').hidden=!showLink;
    scene.dataset.mode=String(page);
    scene.innerHTML=templates[page](state);
    if(page===2)find('.lab-graph input').setAttribute('aria-valuetext',find('output').textContent);
  }
  function select(index){
    page=index;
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
      case 'expand':{
        const photo=button.querySelector('img');
        if(viewer?.showModal)openMedia(photo.src,photo.alt);
        else location.href=photo.src;
        return;
      }
      case 'account':case 'category':case 'style':case 'amount':case 'parts':case 'sheet':
        state[op]=i;break;
      default:return;
    }
    if(!['register','purchase','taxi','open-book'].includes(op))paint();
    if(keyboard) {
      const sameOp='[data-op="'+op+'"]'+(Number.isInteger(i)?'[data-index="'+i+'"]':'');
      (find(next||sameOp+':not(:disabled)')||find('.lab-preview button:not(:disabled)'))?.focus({preventScroll:true});
    }
  });
  book.subscribe(reason=>{
    if(!saved('alert'))state.previewRule=false;
    if(reason==='reset') {state=fresh();announce('Demo reiniciada');}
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
