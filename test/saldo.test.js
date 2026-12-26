import { test } from 'node:test';
import assert from 'node:assert/strict';
import {balances,parseAmount} from '../docs/saldo.js';

test('las cifras de Inicio cuadran con el historial',()=>{
  const b=balances();
  assert.deepEqual(b.funds,[1434849,60700]);
  assert.equal(b.income,277500);
  assert.equal(b.expenses,120600);
  assert.equal(b.daily,14900);
});
test('un gasto cambia el saldo, la categoría y el dinero por día',()=>{
  const b=balances([{type:'Gasto',cents:1450,category:'Café',account:0}]);
  assert.equal(b.total,1494099);
  assert.equal(b.daily,14658);
  assert.equal(b.byCategory['Café'],2900);
});
test('una transferencia interna no afecta al gasto ni al saldo total',()=>{
  const b=balances([{type:'Transferencia',cents:2600,account:1}]);
  assert.deepEqual(b,{...balances(),funds:[1437449,58100]});
});
test('un ingreso no consume presupuesto',()=>{
  const b=balances([{type:'Ingreso',cents:5000,category:'Trabajo',account:0}]);
  assert.equal(b.income,282500);
  assert.equal(b.total,1500549);
  assert.equal(b.daily,14900);
});
test('se admiten decimales con coma o punto, nunca céntimos parciales',()=>{
  assert.equal(parseAmount('7,1'),710);
  assert.equal(parseAmount('0.01'),1);
  assert.equal(parseAmount('9.999'),0);
  assert.equal(parseAmount('-10'),0);
});
