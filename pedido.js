/* Yildiz: pedido por WhatsApp. Sin librerías. */
(() => {
  const WHATSAPP = '595987895853';
  const CLAVE = 'yildiz-pedido';
  const NOMBRES_CAJA = { cafe: 'Café', durazno: 'Durazno', coral: 'Coral', turquesa: 'Turquesa' };
  const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const EASE_IN_OUT = 'cubic-bezier(0.77, 0, 0.175, 1)';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const menosMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  const guaranies = (n) => '₲ ' + n.toLocaleString('es-PY');

  /* ---------- Catálogo: se lee del HTML ---------- */
  const joyas = {};
  $$('.pieza').forEach((el) => {
    const { id, nombre } = el.dataset;
    const precio = Number(el.dataset.precio) || null;   // en guaraníes, sin puntos
    joyas[id] ??= { nombre, precio, foto: $('.pieza__foto', el).getAttribute('src') };
    if (joyas[id].precio) $('.precio', el).textContent = guaranies(joyas[id].precio);
  });

  /* ---------- Estado ---------- */
  let pedido = { lineas: {}, caja: 'cafe', nota: '' };
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE));
    if (g && typeof g === 'object') {
      for (const [id, n] of Object.entries(g.lineas ?? {})) {
        if (joyas[id] && Number.isInteger(n) && n > 0) pedido.lineas[id] = Math.min(n, 99);
      }
      if (NOMBRES_CAJA[g.caja]) pedido.caja = g.caja;
      if (typeof g.nota === 'string') pedido.nota = g.nota.slice(0, 300);
    }
  } catch { /* pedido nuevo */ }

  const dialogo = $('.pedido');
  const lista = $('.lineas');
  const contador = $('[data-contador]');
  const nota = $('.nota textarea');
  nota.value = pedido.nota;

  const guardar = () => {
    try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch { /* modo privado */ }
  };
  const decir = (t) => { $('[data-estado]').textContent = t; };

  function crearLinea(id) {
    const li = document.createElement('li');
    li.dataset.id = id;
    li.innerHTML = `<img alt="" width="72" height="72"><div><h3></h3><p></p></div>
      <div class="cantidad"><button type="button" data-paso="-1">−</button><output></output><button type="button" data-paso="1">+</button></div>`;
    const j = joyas[id];
    $('img', li).src = j.foto;
    $('h3', li).textContent = j.nombre;
    $('p', li).textContent = j.precio ? guaranies(j.precio) : 'Precio a confirmar';
    $('[data-paso="1"]', li).setAttribute('aria-label', `Agregar otra unidad: ${j.nombre}`);
    $('[data-paso="-1"]', li).setAttribute('aria-label', `Quitar una unidad: ${j.nombre}`);
    return li;
  }

  function pintar() {
    const ids = Object.keys(pedido.lineas);
    const piezas = ids.reduce((s, id) => s + pedido.lineas[id], 0);
    contador.textContent = piezas;
    contador.classList.toggle('contador--lleno', piezas > 0);
    $('.abrir-pedido').setAttribute('aria-label', `Tu pedido, ${piezas} ${piezas === 1 ? 'pieza' : 'piezas'}`);

    $$('li', lista).forEach((li) => { if (!pedido.lineas[li.dataset.id]) li.remove(); });
    ids.forEach((id) => {
      const li = $(`li[data-id="${id}"]`, lista) ?? lista.appendChild(crearLinea(id));
      $('output', li).textContent = pedido.lineas[id];
    });

    $('.pedido__vacio').hidden = piezas > 0;
    $('.pedido__lleno').hidden = piezas === 0;

    const todosConPrecio = ids.every((id) => joyas[id].precio);
    const total = todosConPrecio ? guaranies(ids.reduce((s, id) => s + joyas[id].precio * pedido.lineas[id], 0)) : null;
    $('[data-total]').textContent = total ?? 'A confirmar';

    dialogo.dataset.caja = pedido.caja;
    $$('input[type=radio]').forEach((r) => { r.checked = r.value === pedido.caja; });
    $$('.cajas__fotos img').forEach((f) => f.classList.toggle('visible', f.dataset.caja === pedido.caja));

    const texto = ['Hola Yildiz, quiero hacer este pedido:', '',
      ...ids.map((id) => `• ${pedido.lineas[id]} × ${joyas[id].nombre}`), '',
      `Color de la caja: ${NOMBRES_CAJA[pedido.caja]}`,
      ...(pedido.nota.trim() ? [`Nota: ${pedido.nota.trim()}`] : []),
      ...(total ? [`Total: ${total}`] : [])].join('\n');
    $('.enviar').href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;
    guardar();
  }

  /* ---------- Agregar: la joya sale de la bandeja y va al pedido ---------- */
  function volar(foto) {
    const a = foto.getBoundingClientRect();
    const b = contador.getBoundingClientRect();
    const capa = document.createElement('div');
    const copia = foto.cloneNode();
    capa.className = 'vuelo';
    copia.removeAttribute('loading');
    Object.assign(capa.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
    capa.append(copia);
    document.body.append(capa);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    // Curvas distintas por eje: la trayectoria sale en arco
    capa.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${dx}px)` }],
      { duration: 620, easing: EASE_IN_OUT, fill: 'forwards' });
    copia.animate({ scale: [1, .08] }, { duration: 620, easing: 'cubic-bezier(0.6, 0, 0.4, 1)', fill: 'forwards' });
    copia.animate({ translate: ['0 0', `0 ${dy}px`] }, { duration: 620, easing: 'cubic-bezier(0.25, 0.6, 0.35, 1)', fill: 'forwards' })
      .finished.finally(() => { capa.remove(); latir(); });
    foto.animate([{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }],
      { duration: 280, delay: 240, easing: EASE_OUT, fill: 'backwards' });
  }
  const latir = () => contador.animate([{ transform: 'scale(1.35)' }, { transform: 'scale(1)' }], { duration: 260, easing: EASE_OUT });

  document.addEventListener('click', (e) => {
    const boton = e.target.closest('.agregar');
    if (!boton) return;
    const pieza = boton.closest('.pieza');
    const { id } = pieza.dataset;
    pedido.lineas[id] = Math.min((pedido.lineas[id] ?? 0) + 1, 99);
    pintar();
    decir(`${joyas[id].nombre} agregado al pedido`);

    // Con teclado (detail 0) o movimiento reducido no hay vuelo
    if (e.detail !== 0 && !menosMovimiento.matches) volar($('.pieza__foto', pieza));

    const texto = $('.agregar__texto', boton);
    clearTimeout(boton._t);
    boton.classList.add('agregar--listo');
    texto.textContent = 'Agregado';
    boton._t = setTimeout(() => { boton.classList.remove('agregar--listo'); texto.textContent = 'Agregar'; }, 1400);
  });

  /* ---------- Panel del pedido ---------- */
  const abrir = () => { dialogo.style.transform = ''; dialogo.showModal(); $('#pedido-titulo').focus({ preventScroll: true }); };
  const cerrar = () => dialogo.close();
  $('.abrir-pedido').addEventListener('click', abrir);
  $('.cerrar').addEventListener('click', cerrar);
  $('[data-cerrar]').addEventListener('click', () => { cerrar(); $('#joyas').scrollIntoView(); });
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) cerrar(); });

  lista.addEventListener('click', (e) => {
    const b = e.target.closest('[data-paso]');
    if (!b) return;
    const li = b.closest('li');
    const { id } = li.dataset;
    const n = Math.min((pedido.lineas[id] ?? 0) + Number(b.dataset.paso), 99);
    if (n > 0) pedido.lineas[id] = n; else delete pedido.lineas[id];
    pintar();
    if (n <= 0) { decir(`${joyas[id].nombre} quitado del pedido`); $('#pedido-titulo').focus({ preventScroll: true }); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('input[type=radio]')) { pedido.caja = e.target.value; pintar(); }
  });
  nota.addEventListener('input', () => { pedido.nota = nota.value; pintar(); });

  /* En el teléfono el panel es una hoja: se cierra arrastrando la tapa hacia abajo */
  const tapa = $('.pedido__tapa');
  const esHoja = matchMedia('(max-width: 640px)');
  let gesto = null;
  tapa.addEventListener('pointerdown', (e) => {
    if (gesto || !esHoja.matches || e.target.closest('button')) return;
    gesto = { id: e.pointerId, y: e.clientY, t: performance.now(), d: 0 };
    tapa.setPointerCapture(e.pointerId);
    dialogo.classList.add('arrastrando');
  });
  tapa.addEventListener('pointermove', (e) => {
    if (gesto?.id !== e.pointerId) return;
    const d = e.clientY - gesto.y;
    gesto.d = d > 0 ? d : -Math.sqrt(-d);       // resistencia hacia arriba
    dialogo.style.transform = `translateY(${gesto.d}px)`;
  });
  const soltar = (e) => {
    if (gesto?.id !== e.pointerId) return;
    const { d, t } = gesto;
    gesto = null;
    dialogo.classList.remove('arrastrando');
    const velocidad = d / (performance.now() - t);
    if (e.type === 'pointerup' && (d > dialogo.offsetHeight * .3 || (d > 12 && velocidad > .4))) cerrar();
    else dialogo.style.transform = '';
  };
  tapa.addEventListener('pointerup', soltar);
  tapa.addEventListener('pointercancel', soltar);

  /* ---------- Abierto ahora (hora de Paraguay) ---------- */
  const partes = Object.fromEntries(new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Asuncion', weekday: 'short', hour: 'numeric', hourCycle: 'h23',
  }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  const hora = Number(partes.hour);
  const abre = partes.weekday === 'Sun' ? 10 : 9;
  const aviso = $('[data-abierto]');
  if (hora >= abre && hora < 21) aviso.textContent = 'Abierto ahora, hasta las 21:00';
  else if (hora < abre) aviso.textContent = `Cerrado ahora. Hoy abre a las ${abre}:00`;
  else aviso.textContent = `Cerrado ahora. Mañana abre a las ${partes.weekday === 'Sat' ? 10 : 9}:00`;
  aviso.hidden = false;

  document.documentElement.classList.add('js');
  pintar();
})();
