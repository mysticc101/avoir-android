import {balances} from './saldo.js';
import {planDePago} from './proyecciones.js';

// Todas las operaciones del recorrido son locales y usan céntimos.
export const items=[
  {name:'Pan integral', price:550}, {name:'Leche fresca', price:450}, {name:'Manzanas', price:840}
];
export function ticketTotal(units) {
  if(units.length!==items.length||units.some(n=>!Number.isInteger(n)||n<0||n>9)) throw new RangeError('Cantidad');
  return units.reduce((total,n,i)=>total+n*items[i].price,0);
}

// El ejemplo empieza con S/ 1,500. Los pagos se hacen a intervalos de 30 días.
export function timeline(amount, count) {
  const charges=planDePago(amount,count);
  let funds=150000;
  return Array.from({length:91},(_,day)=>{
    if(day%30===0) funds-=charges[day/30]||0;
    return funds;
  });
}

export function journal() {
  const entries=[], observers=new Set();
  const publish=reason=>observers.forEach(notify=>notify(reason));
  return {
    entries,
    subscribe:notify=>observers.add(notify),
    record(entry) {
      if(entry.id && entries.some(old=>old.id===entry.id)) return false;
      balances([entry]);
      entries.push({...entry});
      publish('record');
      return true;
    },
    undo() { entries.pop(); publish('undo'); },
    remove(id) {
      const index=entries.findIndex(entry=>entry.id===id);
      if(index!==-1) {entries.splice(index,1);publish('undo');}
    },
    reset() { entries.length=0; publish('reset'); }
  };
}
export const exampleBook=journal();
