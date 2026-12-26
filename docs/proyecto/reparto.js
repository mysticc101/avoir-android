import { splitBill, reviewNotice } from './calculo.js';

const items = [...document.querySelectorAll('.items button')];
const decisions = [...document.querySelectorAll('.decisions button')];
const reset = document.querySelector('#reset');
const original = items.map(button => button.dataset.share);
const money = cents => 'S/ ' + (cents / 100).toFixed(2);
const labels = ['nada', 'la mitad', 'todo'];
let action = 'link';

function render() {
  const bill = splitBill(items.map(({ dataset }) => ({
    cents: Number(dataset.cents), share: Number(dataset.share),
  })));
  const notice = reviewNotice(bill, action);
  for (const button of items) {
    const { share, cents } = button.dataset;
    const name = button.querySelector('.name').textContent;
    button.querySelector('.choice').textContent = ['Nada', 'Mitad', 'Todo'][share];
    button.setAttribute('aria-label', name + ', ' + money(Number(cents)) + '. Mi parte, ' + labels[share] + '. Cambiar');
  }
  reset.disabled = items.every((item, index) => item.dataset.share === original[index]);
  document.querySelector('#mine').textContent = money(bill.mine);
  document.querySelector('#others').textContent = money(bill.others);
  document.querySelector('#portion').setAttribute('stroke-dasharray', bill.mine + ' ' + bill.total);
  document.querySelector('#count').textContent = notice.count === 1 ? '1 movimiento' : '2 movimientos';
  document.querySelector('#debited').textContent = money(notice.debited);
  document.querySelector('#spent').textContent = money(notice.spent);
  decisions.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.action === action)));
}

for (const button of items) {
  button.disabled = false;
  button.addEventListener('click', () => {
    button.dataset.share = String((Number(button.dataset.share) + 2) % 3);
    render();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches && button.animate) {
      button.querySelector('.food').animate(
        [{ transform:'scale(.94)' }, { transform:'scale(1)' }],
        { duration:200, easing:'cubic-bezier(0.23,1,0.32,1)' }
      );
    }
  });
}
reset.addEventListener('click', () => {
  items.forEach((item, index) => { item.dataset.share = original[index]; });
  render();
  items[0].focus({ preventScroll: true });
});
for (const button of decisions) {
  button.disabled = false;
  button.addEventListener('click', () => {
    action = button.dataset.action;
    render();
  });
}
render();
