// Libro local de la demostración. Todos los importes se expresan en céntimos.
export const accounts = ['Mi sueldo', 'Efectivo'];
export const types = ['Gasto', 'Transferencia', 'Ingreso'];
export const categories = {
  Gasto: ['Café', 'Transporte', 'Mercado', 'Comida'],
  Ingreso: ['Sueldo', 'Ventas', 'Regalo', 'Trabajo'],
};
export const monthBudget = 210000;
export const remainingDays = 6;
export const initialEntries = [
  ['Café',1450,1], ['Transporte',1890,0], ['Trabajo',135000,0],
  ['Mercado',24055,0], ['Sueldo',142500,0], ['Comida',18800,1],
  ['Transporte',15500,0], ['Mercado',58905,0],
].map(([category,cents,account]) => ({
  category, cents, account, type: categories.Ingreso.includes(category) ? 'Ingreso' : 'Gasto',
}));

export function parseAmount(raw) {
  if (!/^\d{1,6}([.,]\d{0,2})?$/.test(raw)) return 0;
  const [unit, fraction = ''] = raw.split(/[.,]/);
  return Number(unit) * 100 + Number(fraction.padEnd(2, '0'));
}

export function balances(additions = []) {
  const funds = [1257699, 80950];
  let income = 0, expenses = 0;
  const byCategory = Object.fromEntries(categories.Gasto.map(name => [name,0]));
  for (const {type, cents, category, account} of [...initialEntries, ...additions]) {
    if (!Number.isSafeInteger(cents) || cents <= 0 || cents > 99999999 ||
        ![0,1].includes(account) || !types.includes(type) ||
        (type !== 'Transferencia' && !categories[type].includes(category))) {
      throw new RangeError('Movimiento inválido');
    }
    if (type === 'Ingreso') {
      funds[account] += cents;
      income += cents;
    } else {
      funds[account] -= cents;
      if (type === 'Transferencia') funds[1 - account] += cents;
      else {
        byCategory[category] += cents;
        expenses += cents;
      }
    }
  }
  const remaining = monthBudget - expenses;
  return { funds, total: funds[0] + funds[1], income, expenses, byCategory,
    remaining, daily: Math.max(0, Math.floor(remaining / remainingDays)) };
}
