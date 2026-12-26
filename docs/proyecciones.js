// Ejemplos sin intereses. El importe completo siempre se conserva en céntimos.
export function planDePago(importe, cuotas) {
  if (!Number.isSafeInteger(importe) || importe < 1 ||
      !Number.isInteger(cuotas) || cuotas < 1 || cuotas > 12 || cuotas > importe) {
    throw new RangeError('Importe o plazo fuera de rango');
  }
  const base = Math.floor(importe / cuotas);
  const resto = importe % cuotas;
  return Array.from({length: cuotas}, (_, i) => base + (i < resto ? 1 : 0));
}

export function mesesDeAhorro(pendiente, aporte) {
  if (!Number.isSafeInteger(pendiente) || pendiente < 0 ||
      !Number.isSafeInteger(aporte) || aporte < 1) {
    throw new RangeError('Importe de ahorro fuera de rango');
  }
  return Math.ceil(pendiente / aporte);
}
