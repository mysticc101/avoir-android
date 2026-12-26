import { splitBill, reviewNotice } from './calculo.js';

const target = document.querySelector('[data-bill]');
target.innerHTML = `<div class="experiment bound">
  <div class="account">
    <div class="plastic">
     <div class="card-top"><span>Avoir</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 10q2 2 0 4m4-7q4 5 0 10m4-13q6 8 0 16m4-19q8 11 0 22"/></svg></div>
     <span>Salió de tu cuenta</span><b>−S/ 74.00</b>
    </div>
  </div>
  <div class="paper">
   <div class="bill">
    <div class="bill-title"><h2>La boleta</h2>
    <button type="button" id="reset" title="Volver al reparto inicial" aria-label="Volver al reparto inicial" disabled><svg viewBox="0 0 24 24"><path d="M4 5v6h6M4 11a8 8 0 1 1 2 7"/></svg></button></div>
    <div class="items" role="group" aria-label="Repartir los productos" aria-describedby="hint">
<button type="button" data-cents="2400" data-share="2" disabled>
<span class="food"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10C3 2 21 2 21 10Z" fill="#ffc467"/><path d="M3 14l4-1.5 5 2 5-2 4 1.5M3 17h18a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3ZM9 7h.15M14 7h.15"/></svg></span><span class="name">Hamburguesa</span><span class="price">24.00</span><span class="choice">Todo</span>
</button>
<button type="button" data-cents="3200" data-share="0" disabled>
<span class="food"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21 3 6q9-6 18 0Z" fill="#ffbd76"/><path d="M5 9q7-5 14 0"/><circle cx="11.5" cy="11.5" r="1.3"/><path d="m14 14 .2-.2"/></svg></span><span class="name">Pizza artesanal</span><span class="price">32.00</span><span class="choice">Nada</span>
</button>
<button type="button" data-cents="600" data-share="2" disabled>
<span class="food"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 8h12l-1.5 13h-9Z" fill="#ade4b4"/><path d="M5 8h14M6.8 13c4 2 5-2 10.4 0M13 10l2-7 5-1"/></svg></span><span class="name">Limonada</span><span class="price">6.00</span><span class="choice">Todo</span>
</button>
<button type="button" data-cents="1200" data-share="1" disabled>
<span class="food"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 10 2 11h10l2-11q-7 4-14 0Z" fill="#d1b5fc"/><path d="M7 10 6 4l3-.5 1 6m1 1V2h3v8m1 1 2-7 3 1-2 5"/></svg></span><span class="name">Papas nativas</span><span class="price">12.00</span><span class="choice">Mitad</span>
</button>
    </div>
    <div class="paid">Total pagado <strong>S/ 74.00</strong></div>
   </div>
  </div>
  <div class="breakdown" aria-live="polite" aria-atomic="true">
   <div class="share-ring">
    <svg viewBox="0 0 120 120" aria-hidden="true"><circle r="54" cx="60" cy="60"/><circle id="portion" r="54" cx="60" cy="60" pathLength="7400" stroke-dasharray="3600 7400"/></svg>
    <span>Tu gasto</span><strong id="mine">S/ 36.00</strong>
   </div>
   <div class="recover"><span>Por recuperar</span><b id="others">S/ 38.00</b></div>
  </div>
 </div>
`;

const items = [...document.querySelectorAll('.items button')];
const decisions = [...document.querySelectorAll('.decisions [data-action]')];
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
  if (!decisions.length) return;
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

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) {
      target.classList.add('scanning');
      observer.disconnect();
    }
  },{threshold:.25});
  observer.observe(target);
}
