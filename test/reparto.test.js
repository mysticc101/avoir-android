import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { splitBill, reviewNotice } from '../docs/proyecto/calculo.js';

const page = readFileSync(new URL('../docs/proyecto/index.html', import.meta.url), 'utf8');
const items = [...page.matchAll(/data-cents="(\d+)" data-share="(\d+)"/g)]
  .map(([, price, share]) => ({ cents: Number(price), share: Number(share) }));

test('la cena empieza con S/ 36 de gasto y S/ 38 por recuperar', () => {
  assert.equal(items.length, 4);
  assert.deepEqual(splitBill(items), { total:7400, mine:3600, others:3800 });
});

test('las 81 combinaciones conservan el total y vincular un aviso no añade un gasto', () => {
  for (let n=0; n<81; n++) {
    const parts = items.map((item, i) => ({...item, share: Math.floor(n / 3 ** i) % 3}));
    const bill = splitBill(parts);
    assert.equal(bill.total, 7400);
    assert.equal(bill.mine + bill.others, 7400);
    assert.equal(bill.mine, parts.reduce((sum,x) => sum + x.share * (x.cents/2),0));
    assert.deepEqual(reviewNotice(bill,'link'),{count:1, debited:7400, spent:bill.mine});
    assert.deepEqual(reviewNotice(bill,'add'),{count:2, debited:14800, spent:bill.mine+7400});
  }
});

test('cambiar de decisión no acumula movimientos', () => {
  const bill = Object.freeze(splitBill(items));
  for (const option of ['add','add','link','add','link']) {
    assert.equal(reviewNotice(bill,option).spent,option==='add'?11000:3600);
  }
});

test('al dividir un precio impar no se pierde el céntimo restante', () => {
  assert.deepEqual(splitBill([{cents:101,share:1}]),{total:101,mine:51,others:50});
});

test('se rechazan importes, porciones y decisiones fuera de rango', () => {
  for (const cents of [-1,1.5,NaN,Infinity]) assert.throws(()=>splitBill([{cents,share:1}]),RangeError);
  assert.throws(()=>splitBill([{cents:100,share:3}]),RangeError);
  assert.throws(()=>reviewNotice(splitBill(items),'other'),RangeError);
  assert.throws(()=>reviewNotice(splitBill([{cents:Number.MAX_SAFE_INTEGER,share:2}]),'add'),RangeError);
});
