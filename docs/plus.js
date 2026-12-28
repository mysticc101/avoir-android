import {icon} from './simbolos.js';

// Zonas de la captura real del libro, en píxeles de origen.
const zones = [
  [0, 0, 2020, 'Vista con datos de ejemplo'],
  [0, 0, 714, 'En diciembre quedaron S/ 1,350.50 después de gastos.'],
  [0, 348, 746, 'Transporte representó el 22,67 % del gasto del mes.'],
  [1274, 348, 746, 'En septiembre los gastos superaron a los ingresos.']
];
for (const control of document.querySelectorAll('.book-control')) {
  const sheet = control.nextElementSibling;
  const image = sheet.querySelector('img');
  const caption = sheet.nextElementSibling.querySelector('span');
  function showZone(index) {
    const [left,top,width,description] = zones[index];
    image.style.transform = 'scale(' + (2020/width) + ') translate(' + (-100*left/2020) + '%, ' + (-100*top/940) + '%)';
    caption.textContent = description;
    control.querySelectorAll('[aria-pressed]').forEach((b,i)=>b.setAttribute('aria-pressed', String(index===i)));
  }
  [...control.children].forEach((button,i)=>button.onclick=()=>showZone(i));
  const expand = document.createElement('button');
  expand.setAttribute('aria-label','Ampliar el libro completo');
  expand.className='book-open';
  expand.innerHTML=sheet.querySelector('span').innerHTML;
  expand.onclick=()=>sheet.click();
  control.append(expand);
  control.hidden = false;
  showZone(matchMedia('(max-width:600px)').matches ? 1 : 0);
}

const examples = [
  ['Avisos','Avisos','Del banco a tu presupuesto','15 avisos al mes y 3 reglas activas.','Clasifica tus pagos sin límite de avisos ni de reglas.',
    '<div class="plan-slip"><span>'+icon('Avisos')+' Aviso de tu banco</span><b>Café Luna <strong>−S/ 18</strong></b><span data-result>Compra con tarjeta</span></div>',
    'Aplicar regla', icon('Comida')+' Alimentación · Gasto clasificado'],
  ['Boletas','Reparto','Una foto, dos productos','5 boletas al mes.','Lee todas tus boletas sin límite mensual.',
    '<div class="plan-ticket"><b>Café Luna</b><span>Desayuno <strong>S/ 12</strong></span><span>Postre <strong>S/ 6</strong></span><span data-result>Por leer</span></div>',
    'Leer ejemplo', 'Total detectado <strong>S/ 18</strong>'],
  ['Pagos','Cuenta','¿Al contado o en cuotas?','1 comparación al mes.','Compara compras sin límite y proyecta los próximos 90 días.',
    '<div class="plan-payment"><span>Saldo inicial de S/ 500</span><div data-result><b>S/ 260</b>tras pagar S/ 240 al contado<meter max="500" value="260"></meter></div></div>',
    'Probar 3 cuotas sin interés', '<b>S/ 420</b>tras la primera cuota de S/ 80<meter max="500" value="420"></meter>'],
  ['Excel','Excel','Un Excel que sigue al día','Crea tu primer archivo y consérvalo.','Actualiza el mismo libro de forma automática al guardar movimientos.',
    '<div class="plan-slip"><span>'+icon('Excel')+' Mi Excel · Diciembre</span><div data-result><b>Gastos <strong>S/ 1,424.50</strong></b><b>Saldo <strong>S/ 1,350.50</strong></b></div></div>',
    'Añadir un gasto de S/ 18', '<b>Gastos <strong>S/ 1,442.50</strong></b><b>Saldo <strong>S/ 1,332.50</strong></b>'],
  ['Estilos','Inicio','Tu propio inicio','Jade, modo claro y oscuro.','Elige entre cinco estilos con sus iconos y los once widgets.',
    '<div class="plan-skin"><b>Avoir<span>.</span></b><span data-result>Jade</span><svg viewBox="0 0 200 50" aria-hidden="true"><path d="M2 41C23 41 28 19 52 28S91 37 102 23 127 7 146 17 184 22 196 5"/></svg></div>']
];

const tour = document.querySelector('[data-tour]');
if (tour) {
  const choices = tour.querySelector('.plan-choices');
  const scene = tour.querySelector('.plan-scene');
  const info = tour.querySelector('.plan-info');
  function choose(index) {
    const [,,title,free,plus,template,action,result] = examples[index];
    [...choices.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    info.innerHTML = '<h3>'+title+'</h3><dl><dt>Gratis</dt><dd>'+free+'</dd><dt>Plus</dt><dd>'+plus+'</dd></dl>';
    scene.innerHTML = template;
    const output = scene.querySelector('[data-result]');
    output.setAttribute('aria-live','polite');
    if (action) {
      const start = output.innerHTML;
      const button = document.createElement('button');
      button.textContent = action;
      button.onclick = () => {
        const changed = button.textContent===action;
        output.innerHTML = changed ? result : start;
        button.textContent = changed ? 'Repetir ejemplo' : action;
      };
      scene.append(button);
    } else {
      const colors = document.createElement('div');
      colors.className='plan-colors';
      const themes = { Jade:'#00765b', 'Océano':'#235eb2', Violeta:'#7340a5', Cereza:'#a02757', Grafito:'#4c5762' };
      for (const [name,color] of Object.entries(themes)) {
        const swatch = document.createElement('button');
        swatch.setAttribute('aria-label',name);
        swatch.style.setProperty('--color',color);
        swatch.onclick=()=>{
          scene.style.setProperty('--color',color);
          output.textContent=name;
          for(const option of colors.children) option.setAttribute('aria-pressed',String(option===swatch));
        };
        colors.append(swatch);
      }
      scene.append(colors);
      colors.firstChild.click();
    }
  }
  examples.forEach(([label,symbol],index)=>{
    const button = document.createElement('button');
    button.innerHTML = icon(symbol)+label;
    button.onclick=()=>choose(index);
    choices.append(button);
  });
  tour.hidden=false;
  choose(0);
}

const counter = document.querySelector('[data-counter]');
if (counter) {
  const part = id => counter.querySelector('[data-'+id+']');
  function draw(second,saved) {
    part('dessert').hidden = !second;
    part('total').textContent = second ? 'S/ 18' : 'S/ 12';
    part('second').hidden = second || saved;
    part('save').hidden = saved;
    part('restart').hidden = !saved;
    part('left').textContent = (saved ? 4 : 5)+' de 5 disponibles';
    counter.classList.toggle('saved',saved);
    part('feedback').textContent = saved
      ? (second ? 'Dos fotos, una sola lectura.' : 'Una foto, una lectura.')
      : (second ? 'La segunda foto añade el postre. El cupo sigue intacto.' : 'Prueba a añadir otra foto antes de guardar.');
  }
  part('second').onclick=()=>{ draw(true,false); part('save').focus({preventScroll:true}); };
  part('save').onclick=()=>{ draw(!part('dessert').hidden,true); part('restart').focus({preventScroll:true}); };
  part('restart').onclick=()=>{ draw(false,false); part('second').focus({preventScroll:true}); };
  counter.hidden=false;
}
