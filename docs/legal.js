'use strict';

const topics = document.querySelector('.topics');
if (topics) {
  const links = [...document.querySelectorAll('#indice a')];
  const sections = links.map(link => document.querySelector(link.hash));
  const mobile = matchMedia('(max-width: 860px)');
  const expand = value => topics.setAttribute('aria-expanded', String(value));
  topics.hidden = false;
  topics.onclick = () => expand(topics.getAttribute('aria-expanded') !== 'true');
  topics.parentElement.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches) {
      expand(false);
      topics.focus();
    }
  });
  for (const link of links) link.addEventListener('click', () => expand(false));

  let current = -1;
  function followReading() {
    let index = 0;
    while (index + 1 < sections.length && sections[index + 1].getBoundingClientRect().top <= 136) index++;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    if (atEnd) {
      const target = links.findIndex(link => link.hash === location.hash);
      index = target >= index ? target : sections.length - 1;
    }
    if (index === current) return;
    links[current]?.removeAttribute('aria-current');
    current = index;
    links[current].setAttribute('aria-current', 'location');
  }
  followReading();
  window.addEventListener('scroll', followReading, {passive:true});
  window.addEventListener('resize', followReading);
  window.addEventListener('hashchange', followReading);
}

const copy = document.getElementById('copy');
if (copy && navigator.clipboard?.writeText) {
  const contact = document.getElementById('contact');
  const message = document.getElementById('status');
  let timer;
  copy.hidden = false;
  copy.onclick = async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(contact.textContent);
      message.textContent = 'Correo copiado';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(contact);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      message.textContent = 'Copia la dirección seleccionada';
    }
    timer = setTimeout(() => { message.textContent = ''; }, 3000);
  };
}

// Mantén los enlaces directos de la versión anterior.
function openTopic() {
  const topic = document.getElementById(location.hash.slice(1));
  if (topic?.matches('details')) {
    topic.open = true;
    topic.scrollIntoView();
  }
}
window.addEventListener('hashchange', openTopic);
openTopic();
