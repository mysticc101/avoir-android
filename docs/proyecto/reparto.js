const items = Array.from(document.querySelectorAll('.items button'));
const original = items.map(button => Number(button.dataset.share));
const reset = document.querySelector('#reset');
const soles = cents => 'S/ ' + (cents / 100).toFixed(2);

function update() {
  let total = 0;
  let mine = 0;
  for (const button of items) {
    const price = Number(button.dataset.cents);
    const share = Number(button.dataset.share);
    total += price;
    mine += Math.round(price * share / 2);
    const choice = button.querySelector('.choice');
    choice.textContent = ['', '½', '✓'][share];
    choice.setAttribute('aria-hidden', 'true');
    const name = button.querySelector('span').textContent;
    const label = ['nada', 'la mitad', 'todo'][share];
    button.setAttribute('aria-label', name + ', ' + soles(price) + '. Mi parte, ' + label + '. Cambiar reparto');
  }
  document.querySelector('#mine').textContent = soles(mine);
  document.querySelector('#others').textContent = soles(total - mine);
  reset.hidden = items.every((button, index) => Number(button.dataset.share) === original[index]);
}

document.querySelector('#hint').textContent = 'Toca cada producto para elegir todo, mitad o nada.';
for (const item of items) {
  item.disabled = false;
  item.addEventListener('click', () => {
    item.dataset.share = (Number(item.dataset.share) + 2) % 3;
    update();
  });
}
reset.addEventListener('click', () => {
  items.forEach((item, index) => { item.dataset.share = original[index]; });
  update();
  items[0].focus({ preventScroll: true });
});
update();

const dialog = document.querySelector('dialog');
const video = dialog.querySelector('video');
const watch = document.querySelector('#watch');
if (typeof dialog.showModal === 'function') {
  watch.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    dialog.showModal();
    video.src = watch.href;
    video.play().catch(() => { /* El navegador puede pedir un toque en el control de reproducción. */ });
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
}
