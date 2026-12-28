import {exampleBook} from './ensayo.js';
import { mesesDeAhorro } from './proyecciones.js';
import { accounts, types, categories, initialEntries, balances, parseAmount, monthBudget } from './saldo.js';
import { icon } from './simbolos.js';

const money = value => (value < 0 ? '−' : '') + 'S/ ' + (Math.abs(value)/100).toLocaleString('en-US',{minimumFractionDigits:2});
const tabNames = ['Inicio','Movimientos','Análisis','Planes'];
const accountIcon = i => icon(i ? 'Efectivo' : 'Cuenta');
const badge = name => '<span class="glyph" data-cat="' + name + '">' + icon(name) + '</span>';
const filters = ['Todos', ...types];
const reduced = matchMedia('(prefers-reduced-motion:reduce)');
const escapeText = value => {
  const span = document.createElement('span');
  span.textContent = value;
  return span.innerHTML;
};

function start(root) {
  const find = selector => root.querySelector(selector);
  const firstPage = 'Inicio';
  const empty = () => ({type:'Gasto',raw:'14.50', account:0, category:'Café', note:'', replace:true});
  const additions = exampleBook.entries;
  let draft = empty(), page = firstPage, filter = 'Todos', hidden = false;
  let book = balances(), activeAccount = 0, selected = 'Mercado', contribution = 425;
  const show = cents => hidden ? '••••' : money(cents);
  root.innerHTML = `
    <div class="stage">
      <div class="light" aria-hidden="true"></div>
      <div class="device"><div class="app-shell"><div class="glass"></div></div></div>
      <div class="side left"></div><div class="side right"></div>
    </div>
    <div class="under"><span>Datos de ejemplo</span><button data-do="reset">${icon('Reiniciar')}Reiniciar</button></div>
    <span class="sr" role="status"></span>`;
  const glass = find('.glass');
  const announce = msg => {find('[role=status]').textContent = msg};
  function nav() {
    return `<div class="dock"><div>${tabNames.map(t=>`<button data-go="${t}" aria-pressed="${page===t}">${icon(t)}${t}</button>`).join('')}</div>
      <button data-go="Nuevo movimiento" aria-label="Nuevo movimiento">${icon('Ingreso')}</button></div>`;
  }
  function row({category,type,cents,account,note}) {
    const transfer = type==='Transferencia';
    return `<div class="entry">${badge(transfer ? type : category)}
      <div><b>${escapeText(note || category || type)}</b><small>${accounts[account]}${transfer ? ' → '+ accounts[1-account] : ''}</small></div>
      <strong class="${type==='Ingreso'?'positive':''}">${hidden || transfer ? '' : type==='Gasto' ? '−' : '+'}${show(cents)}</strong></div>`;
  }
  const entries = () => [...additions].reverse().concat(initialEntries);
  function budget() {
    const left = book.remaining;
    return `<div class="estimate"><div><b>Presupuesto</b><span>${hidden ? '' : Math.round(book.expenses/monthBudget*100)+'% usado'}</span></div>
      <div><div><small>${left>=0?'Disponible':'Exceso'}</small><strong>${show(Math.abs(left))}</strong></div>
      <div><small>Por día</small><strong>${show(book.daily)}</strong></div></div>
      <progress aria-label="Parte del presupuesto usada" value="${hidden?0:Math.min(book.expenses,monthBudget)}" max="${monthBudget}"></progress></div>`;
  }
  function chart() {
    const points = [0];
    for (const item of [...initialEntries].reverse()) {
      points.push(points.at(-1)+(item.type==='Ingreso'?1:-1)*item.cents/100);
    }
    let last = points.at(-1);
    for (const item of additions) {
      last += (item.type==='Ingreso'?1:item.type==='Gasto'?-1:0)*item.cents/100;
      points.push(last);
    }
    const data = points.slice(-21), min = Math.min(...data), range = Math.max(1,Math.max(...data)-min);
    let prev = 82-(data[0]-min)*67/range;
    let path = 'M4 '+prev;
    data.slice(1).forEach((amount,i)=>{
      const y = 82-(amount-min)*67/range, x = 4+320*(i+1)/(data.length-1);
      path += ' C'+(x-8)+' '+prev+' '+(x-8)+' '+y+' '+x+' '+y;
      prev = y;
    });
    return `<svg class="trend" viewBox="0 0 332 96" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="fade" x2="0" y2="1"><stop stop-color="#49b992" stop-opacity=".3"/><stop offset="1" stop-color="#49b992" stop-opacity="0"/></linearGradient></defs>
      <path d="${path} L324 96 H4Z" fill="url(#fade)" stroke="none"/><path d="${path}"/>
      <circle cx="324" cy="${prev}" r="6" fill="currentColor" opacity=".2"/><circle cx="324" cy="${prev}" r="2" fill="currentColor"/></svg>`;
  }
  function home() {
    return `<div class="app-top"><b>Avoir<span>.</span></b><small>Diciembre 2026</small></div>
      <button class="balance" data-do="privacy" aria-label="${hidden?'Mostrar':'Ocultar'} importes">Saldo total ${icon(hidden?'Ocultar':'Ver')}</button>
      <strong class="total">${show(book.total)}</strong>
      ${chart()}
      <div class="pair">${accounts.map((a,i)=>`<button data-bank="${i}" aria-pressed="${i===activeAccount}"><small>${accountIcon(i)}${a}</small><strong>${show(book.funds[i])}</strong></button>`).join('')}</div>
      <button class="daily" data-go="Análisis">${budget()}</button>
      <button class="recent" data-go="Movimientos"><b>Movimientos</b>${icon('Abrir')}</button>
      ${row(entries()[0])}
      ${additions.length ? `<button class="undo" data-do="undo">${icon('Reiniciar')} Deshacer último</button>` : ''}`;
  }
  function history() {
    const records = entries().filter(item => filter==='Todos' || filter===item.type);
    return `<h3>Movimientos</h3>
      <div class="filters" role="group" aria-label="Filtrar movimientos">${filters.map((name,i)=>`<button data-filter="${name}" aria-pressed="${filter===name}">${['Todos','Gastos','Transfer.','Ingresos'][i]}</button>`).join('')}</div>
      <div class="ledger" tabindex="0" aria-label="Movimientos de ejemplo">${records.map(row).join('')||'<p>Sin transferencias</p><button data-do="transfer">Hacer una transferencia</button>'}</div>`;
  }
  function analysis() {
    const amounts=book.byCategory, colors=['#db986b','#61b6c1','#60bc92','#ac98e3'];
    let angle=0;
    const stops=Object.values(amounts).map((v,i)=>{
      const start=angle;
      angle+=360*v/book.expenses;
      return colors[i]+' '+start+'deg '+angle+'deg';
    });
    return `<h3>Análisis</h3><small class="period">Gastos de diciembre</small>
      <strong class="total">${show(book.expenses)}</strong>
      <div class="donut" style="background:conic-gradient(${stops})"><div><small>${selected}</small><b>${show(amounts[selected])}</b></div></div>
      <div class="distribution">${Object.keys(amounts).map((name,i)=>`<button data-part="${name}" aria-pressed="${name===selected}"><i style="background:${colors[i]}"></i>${name}<b>${Math.round(amounts[name]*100/book.expenses)}%</b></button>`).join('')}</div>
      ${budget()}`;
  }
  function plans() {
    return `<h3>Planes</h3><div class="plan">
      <div class="parasol" role="img" aria-label="Fondo de emergencia"></div>
      <small>Fondo de emergencia</small><strong>${show(290000)}</strong>
      <small>de ${show(800000)}</small>
      <progress aria-label="Avance del fondo" value="2900" max="8000"></progress></div>
      <label class="forecast">¿Cuánto ahorrarías al mes?
      <strong id="monthly"></strong>
      <input type="range" min="100" max="1000" step="25" value="${contribution}" aria-label="Ahorro mensual en soles">
      </label><div class="months-left"><span>Llegarías en</span><b></b></div>`;
  }
  function adjustPlan() {
    const months = mesesDeAhorro(510000,contribution*100);
    find('#monthly').textContent=show(100*contribution);
    find('.months-left b').textContent=months+' meses';
    find('input').setAttribute('aria-valuetext',contribution+' soles al mes');
    find('.side.right b').textContent=months+' meses';
  }
  const editing = () => page === 'Nuevo movimiento';
  function editor() {
    const transfer = draft.type==='Transferencia';
    const bank = i => accountIcon(i) + accounts[i];
    return `<div class="edit-head"><button data-do="close" aria-label="Cerrar movimiento">${icon('Cerrar')}</button>Nuevo movimiento</div>
      <div class="modes" role="group" aria-label="Tipo de movimiento">
      ${types.map(type=>`<button data-type="${type}" aria-pressed="${type===draft.type}">${icon(type)}${type}</button>`).join('')}</div>
      <label class="number"><span>S/</span><input type="text" inputmode="decimal" autocomplete="off" maxlength="9" aria-label="Monto en soles" value="${draft.raw}"></label>
      <label class="memo">${icon('Nota')}<input aria-label="Nota" maxlength="32" autocomplete="off" placeholder="Añadir nota"></label>
      ${transfer ? `<button class="swap" data-do="account" aria-label="Intercambiar cuentas"><span><small>Desde</small>${bank(draft.account)}</span>${icon('Transferencia')}<span><small>Hacia</small>${bank(1-draft.account)}</span></button>` :
      `<div class="cats" role="group" aria-label="Categoría">${categories[draft.type].map(name=>`<button aria-label="${name}" title="${name}" data-catpick="${name}" aria-pressed="${draft.category===name}">${badge(name)}</button>`).join('')}</div>
      <button class="bank-select" data-do="account"><span>Cuenta</span>${bank(draft.account)}${icon('Transferencia')}</button>`}
      <div class="keys">${[1,2,3,4,5,6,7,8,9,'.',0,'Borrar'].map(k=>`<button data-digit="${k}"${k==='Borrar'?' aria-label="Borrar cifra"':''}>${k==='Borrar'?icon(k):k}</button>`).join('')}</div>
      <button class="record" data-do="save">${icon('OK')}Guardar ${draft.type.toLowerCase()}</button>`;
  }

  function callouts() {
    const {funds,daily,expenses,income}=book;
    const pct = Math.round(expenses/monthBudget*100);
    const label = (name,amount) => `<span class="bubble"><small>${name}</small><b>${amount}</b></span>`;
    const wallet = `<button class="stack" data-do="cycle" aria-label="Cambiar cuenta de ejemplo">
      <span class="plastic" data-cash="${activeAccount}"><span class="card-top">Avoir ${accountIcon(activeAccount)}</span>
      <span>${accounts[activeAccount]}</span><b>${show(funds[activeAccount])}</b></span></button>`;
    const ring = `<button class="bubble quota" data-go="Análisis" aria-label="Ver el presupuesto en Análisis">
        <span class="meter" style="--fill:${hidden?0:Math.min(100,pct)}%"><span>${hidden?'':pct+'%'}</span></span>
        <span><small>Para hoy</small><b>${show(daily)}</b></span></button>`;
    const {type,category,account,raw}=draft;
    let left = wallet, right = ring, ltitle = 'Cambia de cuenta', rtitle = 'Explora tu presupuesto';
    if (editing()) {
      const transfer = type==='Transferencia';
      left = `<span class="bubble preview">${badge(category||type)}<b>${category||type}</b></span>`;
      ltitle = transfer ? 'Entre tus cuentas' : 'Elige una categoría';
      const cents = parseAmount(raw);
      right = label(transfer ? 'Hacia '+accounts[1-account] : type==='Gasto'?'Para hoy':accounts[account],
        show(transfer ? funds[1-account]+cents : type==='Gasto'?balances([...additions,...(cents?[{...draft,cents}]:[])]).daily:funds[account]+cents));
      rtitle = 'Después de guardar';
    } else if (page==='Movimientos') {
      left = label('Ingresos',show(income)); right = label('Gastos',show(expenses));
      ltitle = 'Entradas del mes'; rtitle = 'Salidas del mes';
    } else if (page==='Análisis') {
      left = label(selected,show(book.byCategory[selected]));
      ltitle = 'Gasto por categoría'; right=label('Por día',show(daily)); rtitle='Para los próximos 6 días';
    } else if (page==='Planes') {
      left = label('Por ahorrar',show(510000)); right=label('Tiempo estimado','');
      ltitle = 'Fondo de emergencia'; rtitle = 'Con tu aporte mensual';
    }
    find('.side.left').innerHTML = left+'<p>'+ltitle+'</p>';
    find('.side.right').innerHTML = right+'<p>'+rtitle+'</p>';
  }

  const amount = () => find('.number input');
  function validate() {
    const cents = parseAmount(draft.raw);
    const over = draft.type!=='Ingreso' && cents>book.funds[draft.account];
    const save = find('.record');
    save.disabled = !cents || over;
    const msg = over ? 'Saldo insuficiente' : !cents ? 'Escribe un monto' : 'Guardar '+draft.type.toLowerCase();
    save.innerHTML = (save.disabled?'':icon('OK'))+msg;
    amount().setAttribute('aria-invalid',String(over));
    amount().style.width = Math.max(1,draft.raw.length * .66)+ 'em';
    find('.number').classList.toggle('long',draft.raw.length>6);
  }
  function setAmount(next) {
    if (/^\d{0,6}([.]\d{0,2})?$/.test(next)) {
      draft.raw = next.startsWith('.')?'0'+next:next;
      draft.replace = false;
    }
    amount().value = draft.raw;
    validate();
    callouts();
  }
  function render({focus,transition=false}={}) {
    root.dataset.page=page;
    find('.under span').textContent=editing()||additions.length ? 'Datos de ejemplo' : 'Toca + para registrar un movimiento';
    find('.under [data-do="reset"]').hidden=additions.length===0 || editing();
    const screen = {'Inicio':home,'Movimientos':history,'Análisis':analysis,'Planes':plans,'Nuevo movimiento':editor};
    glass.innerHTML = '<div class="view">'+screen[page]()+'</div>'+(editing()?'':nav());
    callouts();
    if (editing()) {
      find('.memo input').value=draft.note;
      validate();
    }
    if (page==='Planes') adjustPlan();
    if (transition && !reduced.matches) {
      find('.view').animate([{opacity:.2,transform:editing()?'translateY(13%)':'translateY(8px)'},{opacity:1,transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.8,.2,1)'});
      for (const el of root.querySelectorAll('.side')) el.animate([{opacity:0,scale:'.94'},{opacity:1,scale:'1'}],{duration:420,easing:'ease-out'});
    }
    if (focus) find(focus)?.focus({preventScroll:true});
  }
  let previous = 'Inicio';
  function go(where,keyboard=false) {
    if (where===page) return;
    if (where==='Nuevo movimiento') {
      previous=page;
      draft={...empty(),account:activeAccount};
      hidden=false;
    }
    page=where;
    if (page==='Movimientos') filter='Todos';
    render({transition:true,focus:keyboard ? (editing()?'.number input':'.dock [aria-pressed=true]') : null});
    announce(page);
  }
  function record(keyboard) {
    if (find('.record').disabled) return;
    exampleBook.record({...draft,cents:parseAmount(draft.raw),note:draft.note.trim()});
    activeAccount=draft.account;
    if(draft.type==='Gasto') selected=draft.category;
    go('Inicio',keyboard);
    announce(draft.type+' de ejemplo guardado. Saldo '+money(book.total));
  }
  function changeType(type,focus) {
    draft.type=type;
    draft.category=categories[type]?.[0]||'';
    render({focus});
  }
  root.addEventListener('input',({target})=>{
    if(target.matches('.number input')) setAmount(target.value.replace(',','.'));
    if(target.matches('.memo input')) draft.note=target.value;
    if(target.type==='range') {contribution=Number(target.value);adjustPlan();}
  });
  root.addEventListener('focusin',({target})=>{
    if(target.matches('.number input') && draft.replace) target.select();
  });
  root.addEventListener('keydown',event=>{
    if(!editing())return;
    if(event.key==='Escape') go(previous,true);
    if(event.key==='Enter' && event.target.matches('input')) {event.preventDefault();record(true);}
  });
  root.addEventListener('click',event=>{
    const button=event.target.closest('button');
    if(!button) return;
    const {go:where,do:action,digit,bank,type,catpick,filter:choice,part}=button.dataset;
    const keyboard=event.detail===0;
    const focus=keyboard?'[data-'+Object.keys(button.dataset)[0]+'="'+Object.values(button.dataset)[0]+'"]':null;
    if(where) return go(where,keyboard);
    if(digit) {
      const value = draft.replace?'':draft.raw;
      return setAmount(digit==='Borrar'?draft.raw.slice(0,-1):(value==='0' && digit!=='.'?'':value)+digit);
    }
    if(type) return changeType(type,focus);
    if(catpick) {draft.category=catpick;announce(catpick);}
    if(choice) filter=choice;
    if(part) selected=part;
    if(bank!==undefined) {activeAccount=Number(bank);announce('Cuenta seleccionada, '+accounts[activeAccount]);}
    switch(action) {
      case 'transfer': go('Nuevo movimiento');return changeType('Transferencia',keyboard?'.number input':null);
      case 'close': return go(previous,keyboard);
      case 'save': return record(keyboard);
      case 'account': draft.account=1-draft.account;break;
      case 'cycle': activeAccount=1-activeAccount;break;
      case 'privacy': hidden=!hidden;break;
      case 'undo':
        exampleBook.undo();announce('Último movimiento deshecho');
        return render({transition:true,focus:keyboard?'.recent':null});
      case 'reset':
        previous='Inicio'; exampleBook.reset();announce('Demo reiniciada');return;
    }
    render({focus});
  });

  exampleBook.subscribe(reason=>{
    book=balances(additions);
    if (reason==='reset') {
      activeAccount=0; hidden=false; page=firstPage; draft=empty(); filter='Todos';selected='Mercado';contribution=425;
    }
    // Una actualización de Plus nunca descarta el borrador del teclado.
    if (!editing() || reason==='reset') render();
  });
  render({transition:true});
}
document.querySelectorAll('[data-demo]').forEach(start);
