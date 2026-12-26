import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planDePago, mesesDeAhorro } from '../docs/proyecciones.js';

test('la compra mantiene su precio al cambiar el número de cuotas', () => {
  assert.deepEqual(planDePago(90000, 3), [30000, 30000, 30000]);
  assert.equal(planDePago(90000, 12)[0], 7500);
  for (let plazo=1; plazo<=12; plazo++) {
    for (let total=97; total<=180; total++) {
      const plan=planDePago(total,plazo);
      assert.equal(plan.length,plazo);
      assert.equal(plan.reduce((a,b)=>a+b),total);
      assert.ok(Math.max(...plan)-Math.min(...plan)<=1);
    }
  }
});
test('la proyección incluye el último mes aunque quede solo un céntimo', () => {
  assert.equal(mesesDeAhorro(510000,42500),12);
  assert.equal(mesesDeAhorro(510001,42500),13);
  assert.equal(mesesDeAhorro(0,42500),0);
});
test('no se admiten plazos inválidos ni aportes de cero', () => {
  for(const n of [0,13,1.5,NaN]) assert.throws(()=>planDePago(90000,n),RangeError);
  assert.throws(()=>planDePago(2,3),RangeError);
  assert.throws(()=>mesesDeAhorro(50000,0),RangeError);
});
