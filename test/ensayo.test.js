import test from 'node:test';
import assert from 'node:assert/strict';
import {ticketTotal, timeline, journal} from '../docs/ensayo.js';
import {balances} from '../docs/saldo.js';

test('La boleta conserva los céntimos al cambiar cantidades',()=>{
  assert.equal(ticketTotal([1,1,1]),1840);
  assert.equal(ticketTotal([2,1,1]),2390);
  assert.equal(ticketTotal([0,0,0]),0);
  for(const invalid of [[1,1],[-1,1,0],[1,0.2,1],[1,1,10]])
    assert.throws(()=>ticketTotal(invalid),RangeError);
});

test('La comparación descuenta solo los pagos vencidos en cada día',()=>{
  const plan=timeline(90000,3);
  assert.equal(plan.length,91);
  assert.deepEqual([0,29,30,59,60,90].map(i=>plan[i]),[120000,120000,90000,90000,60000,60000]);
  assert.equal(timeline(90000,1)[0],60000);
  assert.equal(timeline(90000,6)[90],90000);
  assert.equal(timeline(10001,3)[90],139999);
  assert.throws(()=>timeline(-2,3),RangeError);
});

test('Inicio y Plus comparten saldo, sin duplicar compras ni confundir transferencias con gastos',()=>{
  const book=journal(),before=balances(), events=[];
  book.subscribe(reason=>events.push(reason));
  const entry={type:'Gasto',cents:1800,category:'Café',account:1,id:'alert'};
  assert.equal(book.record(entry),true);
  assert.equal(book.record(entry),false);
  assert.throws(()=>book.record({...entry,id:'fake',cents:-10}),RangeError);
  book.record({type:'Transferencia',cents:2000,account:0});
  book.record({...entry,id:'taxi',category:'Transporte',cents:1200});
  const after=balances(book.entries);
  assert.equal(after.total,before.total-3000);
  assert.equal(after.expenses,before.expenses+3000);
  assert.equal(after.byCategory['Café'],before.byCategory['Café']+1800);
  book.remove('taxi');
  assert.equal(book.entries.length,2);
  book.undo();
  assert.deepEqual(balances(book.entries), balances([entry]));
  book.reset();
  assert.deepEqual(balances(book.entries),before);
  assert.deepEqual(events,['record','record','record','undo','undo','reset']);
});
