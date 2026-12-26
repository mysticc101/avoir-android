// Ejemplo web de dos comensales. Los precios se expresan en céntimos.
// share representa medias porciones: 0 = nada, 1 = mitad, 2 = todo.
export function splitBill(items) {
  let total = 0;
  let mine = 0;
  for (const { cents, share } of items) {
    if (!Number.isSafeInteger(cents) || cents < 0 || !Number.isSafeInteger(total + cents)) {
      throw new RangeError('Importe fuera de rango');
    }
    if (![0, 1, 2].includes(share)) throw new RangeError('Porción no válida');
    total += cents;
    // Si un producto tiene un céntimo indivisible, se lo asigno a quien pagó.
    mine += share === 1 ? Math.ceil(cents / 2) : share === 2 ? cents : 0;
  }
  return { total, mine, others: total - mine };
}

// En esta actividad, la segunda compra es personal y por el mismo importe.
// Se recalcula desde el reparto para que repetir una elección nunca acumule pagos.
export function reviewNotice(bill, action) {
  if (action !== 'add' && action !== 'link') throw new RangeError('Decisión no válida');
  const extra = action === 'add' ? bill.total : 0;
  if (!Number.isSafeInteger(bill.total + extra)) throw new RangeError('Total fuera de rango');
  return {
    count: action === 'add' ? 2 : 1,
    debited: bill.total + extra,
    spent: bill.mine + extra,
  };
}
