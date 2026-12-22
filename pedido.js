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
  // Sin prototipo: un id como "constructor" en un pedido manipulado no existe aquí
  const joyas = Object.create(null);
  const leerPrecio = (texto) => {
    const t = (texto ?? '').trim();
    if (!t) return null;
    if (/^(\d+|\d{1,3}(\.\d{3})+)$/.test(t)) return Number(t.replaceAll('.', '')) || null;
    console.warn(`Precio no válido, se muestra "a confirmar": ${t}`);
    return null;
  };
  $$('.pieza').forEach((el) => {
    const { id, nombre } = el.dataset;
    const precio = leerPrecio(el.dataset.precio);   // en guaraníes
    joyas[id] ??= { nombre, precio, foto: $('.pieza__foto', el).getAttribute('src'), conTalla: 'talla' in el.dataset };
  });
  // Mientras ninguna joya tenga precio, se avisa una sola vez en el encabezado del catálogo
  const hayPrecios = Object.values(joyas).some((j) => j.precio);
  const ponerPrecio = (p, precio) => {
    p.hidden = !hayPrecios;
    p.textContent = precio ? guaranies(precio) : 'Precio a confirmar';
  };
  $$('.pieza').forEach((el) => ponerPrecio($('.precio', el), joyas[el.dataset.id].precio));
  $('[data-aviso-precio]').hidden = Object.values(joyas).every((j) => j.precio);

  /* Una línea es "id" o, en los anillos, "id|talla". Talla = contorno en mm menos 40. */
  const TALLA_MIN = 8, TALLA_MAX = 28, SIN_TALLA = 'ns';
  const partir = (clave) => { const [id, talla] = clave.split('|'); return { ...joyas[id], id, talla }; };
  const claveDe = (id, talla) => (joyas[id].conTalla ? `${id}|${talla}` : id);
  const textoTalla = (t) => (t === SIN_TALLA ? 'Talla por confirmar' : `Talla ${t}`);
  const tallaValida = (t) => t === SIN_TALLA || (/^\d+$/.test(t) && +t >= TALLA_MIN && +t <= TALLA_MAX);

  /* Toda cantidad pasa por aquí: entero entre 0 y CANTIDAD_MAX. 0 = fuera del pedido. */
  const CANTIDAD_MAX = 99, NOTA_MAX = 300;
  const cantidad = (n) => (Number.isInteger(n) ? Math.min(Math.max(n, 0), CANTIDAD_MAX) : 0);

  /* ---------- Estado ---------- */
  let pedido = { lineas: {}, caja: 'cafe', nota: '' };
  try {
    const g = JSON.parse(localStorage.getItem(CLAVE));
    if (g && typeof g === 'object') {
      for (const [guardada, n] of Object.entries(g.lineas ?? {})) {
        const [id, talla] = guardada.split('|');
        if (!joyas[id] || !cantidad(n)) continue;
        const clave = claveDe(id, tallaValida(talla ?? '') ? talla : SIN_TALLA);
        pedido.lineas[clave] = cantidad((pedido.lineas[clave] ?? 0) + n);
      }
      if (Object.hasOwn(NOMBRES_CAJA, g.caja)) pedido.caja = g.caja;
      if (typeof g.nota === 'string') pedido.nota = g.nota.slice(0, NOTA_MAX);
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

  function crearLinea(clave) {
    const li = document.createElement('li');
    li.dataset.clave = clave;
    li.innerHTML = `<img alt="" width="72" height="72"><div><h3></h3><p></p></div>
      <div class="cantidad"><button type="button" data-paso="-1">−</button><output></output><button type="button" data-paso="1">+</button></div>`;
    const j = partir(clave);
    const nombre = j.conTalla ? `${j.nombre}, ${textoTalla(j.talla).toLowerCase()}` : j.nombre;
    $('img', li).src = j.foto;
    $('h3', li).textContent = j.nombre;
    ponerPrecio($('p', li), j.precio);
    if (j.conTalla) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'cambiar-talla';
      b.textContent = textoTalla(j.talla);
      b.setAttribute('aria-label', `${nombre}. Cambiar talla`);
      $('h3', li).after(b);
    }
    $('[data-paso="1"]', li).setAttribute('aria-label', `Agregar otra unidad: ${nombre}`);
    $('[data-paso="-1"]', li).setAttribute('aria-label', `Quitar una unidad: ${nombre}`);
    return li;
  }

  function pintar() {
    const ids = Object.keys(pedido.lineas);
    const piezas = ids.reduce((s, id) => s + pedido.lineas[id], 0);
    contador.textContent = piezas;
    contador.classList.toggle('contador--lleno', piezas > 0);
    $('.abrir-pedido').setAttribute('aria-label', `Tu pedido, ${piezas} ${piezas === 1 ? 'pieza' : 'piezas'}`);

    $$('li', lista).forEach((li) => { if (!pedido.lineas[li.dataset.clave]) li.remove(); });
    ids.forEach((id) => {
      const li = $(`li[data-clave="${id}"]`, lista) ?? lista.appendChild(crearLinea(id));
      $('output', li).textContent = pedido.lineas[id];
    });

    $('.pedido__vacio').hidden = piezas > 0;
    $('.pedido__lleno').hidden = piezas === 0;

    const todosConPrecio = ids.every((id) => partir(id).precio);
    const total = todosConPrecio ? guaranies(ids.reduce((s, id) => s + partir(id).precio * pedido.lineas[id], 0)) : null;
    $('[data-total]').textContent = total ?? 'A confirmar';

    dialogo.dataset.caja = pedido.caja;
    $$('.color input').forEach((r) => { r.checked = r.value === pedido.caja; });
    $$('.cajas__fotos img').forEach((f) => f.classList.toggle('visible', f.dataset.caja === pedido.caja));

    const texto = ['Hola Yildiz, quiero hacer este pedido:', '',
      ...ids.map((clave) => {
        const j = partir(clave);
        const talla = !j.conTalla ? '' : j.talla === SIN_TALLA ? ' (talla por confirmar)' : ` (talla ${j.talla}, contorno ${+j.talla + 40} mm)`;
        return `• ${pedido.lineas[clave]} × ${j.nombre}${talla}`;
      }), '',
      `Color de la caja: ${NOMBRES_CAJA[pedido.caja]}`,
      ...(pedido.nota.trim() ? [`Nota: ${pedido.nota.trim().replace(/\s+/g, ' ')}`] : []),
      // El cliente puede editar este mensaje: el total que vale es el que confirma la tienda
      ...(total ? [`Total según la web, a confirmar por la tienda: ${total}`] : [])].join('\n');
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
    copia.alt = '';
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

  function agregar(boton, clave, conVuelo) {
    const j = partir(clave);
    pedido.lineas[clave] = cantidad((pedido.lineas[clave] ?? 0) + 1);
    pintar();
    decir(`${j.nombre}${j.conTalla ? `, ${textoTalla(j.talla).toLowerCase()},` : ''} agregado al pedido`);

    // Con teclado (detail 0) o movimiento reducido no hay vuelo
    if (conVuelo && !menosMovimiento.matches) volar($('.pieza__foto', boton.closest('.pieza')));

    const texto = $('.agregar__texto', boton);
    clearTimeout(boton._t);
    boton.classList.add('agregar--listo');
    texto.textContent = 'Agregado';
    boton._t = setTimeout(() => { boton.classList.remove('agregar--listo'); texto.textContent = 'Agregar'; }, 1400);
  }

  document.addEventListener('click', (e) => {
    const boton = e.target.closest('.agregar');
    if (!boton) return;
    const { id } = boton.closest('.pieza').dataset;
    if (joyas[id].conTalla) abrirTallas({ id, conTalla: 'Agregar con talla', sinTalla: 'Agregar sin talla', alConfirmar: (talla, vuelo) => agregar(boton, claveDe(id, talla), vuelo) });
    else agregar(boton, id, e.detail !== 0);
  });

  /* ---------- Tallas de anillo ---------- */
  const tallas = $('.tallas');
  const guia = $('.guia');
  const confirmar = $('[data-confirmar]');
  const resultado = $('#guia-resultado');
  const medidas = $$('[data-medida]');
  let tarea = null;       // { id, conTalla, sinTalla, alConfirmar }; null = solo consultar la guía
  let ultimaTalla = null; // se recuerda durante la visita para el siguiente anillo

  const tallaElegida = () => $('input[name=talla]:checked')?.value ?? null;

  function pintarTallas() {
    const t = tallaElegida();
    confirmar.disabled = Boolean(tarea) && !t;
    if (!tarea) confirmar.textContent = 'Listo';
    else if (!t) confirmar.textContent = 'Elige una talla';
    else confirmar.textContent = t === SIN_TALLA ? tarea.sinTalla : `${tarea.conTalla} ${t}`;
  }

  function abrirTallas(nueva, actual = ultimaTalla) {
    tarea = nueva;
    $('[data-anillo]').textContent = tarea ? joyas[tarea.id].nombre : 'La talla es el contorno del dedo en milímetros menos 40.';
    $('#tallas-titulo').textContent = tarea ? 'Elige la talla' : 'Cómo saber tu talla';
    $$('input[name=talla]').forEach((r) => { r.checked = r.value === actual; });
    $('.talla--duda').hidden = !tarea;
    medidas.forEach((m) => { m.value = ''; avisar(m); });
    resultado.textContent = '';
    guia.open = !tarea;
    pintarTallas();
    tallas.showModal();
    $('.tallas__cuerpo').scrollTop = 0;
    $('#tallas-titulo').focus({ preventScroll: true });
  }

  const avisar = (campo, texto = '') => {
    const p = $(`#error-${campo.dataset.medida}`);
    p.textContent = texto;
    p.hidden = !texto;
    campo.setAttribute('aria-invalid', String(Boolean(texto)));
  };

  // terminado: ya salió del campo, así que una sola cifra también se revisa
  function medir(campo, terminado = false) {
    medidas.forEach((m) => { if (m !== campo) m.value = ''; avisar(m); });
    let mm = parseFloat(campo.value.replace(',', '.'));
    const esContorno = campo.dataset.medida === 'contorno';
    $$('input[name=talla]').forEach((r) => { r.checked = false; });
    resultado.textContent = '';
    const cifras = campo.value.replace(/\D/g, '').length;
    if (mm > 0 && cifras > 1) {              // con una sola cifra todavía está escribiendo
      if (mm < 10) mm *= 10;                    // escrito en centímetros
      // Con papel se redondea hacia arriba: mejor holgado que apretado
      const contorno = esContorno ? Math.ceil(mm - .25) : Math.round(mm * Math.PI);
      const t = contorno - 40;
      const radio = $(`input[name=talla][value="${t}"]`);
      if (radio) {
        radio.checked = true;
        ultimaTalla = String(t);
        resultado.textContent = `Tu talla es la ${t}`;
      } else {
        avisar(campo, `Revisa la medida: ${esContorno ? 'suele estar entre 48 y 68 mm' : 'suele estar entre 15 y 22 mm'}.`);
      }
    } else if (campo.value.trim() && (terminado || !cifras || mm <= 0)) {
      avisar(campo, `Escribe solo el número en milímetros, por ejemplo ${campo.placeholder}.`);
    }
    pintarTallas();
  }

  medidas.forEach((m) => {
    m.addEventListener('input', () => medir(m));
    m.addEventListener('change', () => medir(m, true));
  });
  $('.tallas__lista').addEventListener('change', () => {
    const t = tallaElegida();
    if (t !== SIN_TALLA) ultimaTalla = t;
    resultado.textContent = '';
    medidas.forEach((m) => avisar(m));
    pintarTallas();
  });
  $('.tallas__forma').addEventListener('submit', (e) => {
    e.preventDefault();
    const t = tallaElegida();
    if (tarea && !t) return;
    const hecha = tarea;
    const conPuntero = confirmar._puntero === true;
    tallas.close();
    hecha?.alConfirmar(t, conPuntero);
  });
  confirmar.addEventListener('click', (e) => { confirmar._puntero = e.detail !== 0; });
  $('.cerrar', tallas).addEventListener('click', () => tallas.close());
  tallas.addEventListener('click', (e) => { if (e.target === tallas) tallas.close(); });
  $('.abrir-guia').addEventListener('click', () => abrirTallas(null));

  /* ---------- Panel del pedido ---------- */
  const abrir = () => { dialogo.style.transform = ''; dialogo.showModal(); $('#pedido-titulo').focus({ preventScroll: true }); };
  const cerrar = () => dialogo.close();
  $('.abrir-pedido').addEventListener('click', abrir);
  $('.cerrar', dialogo).addEventListener('click', cerrar);
  $('[data-cerrar]').addEventListener('click', () => { cerrar(); $('#joyas').scrollIntoView(); });
  dialogo.addEventListener('click', (e) => { if (e.target === dialogo) cerrar(); });

  lista.addEventListener('click', (e) => {
    const cambio = e.target.closest('.cambiar-talla');
    if (cambio) {
      const vieja = cambio.closest('li').dataset.clave;
      const { id, talla } = partir(vieja);
      abrirTallas({ id, conTalla: 'Cambiar a talla', sinTalla: 'Dejar sin talla', alConfirmar: (nueva) => {
        const clave = claveDe(id, nueva);
        if (clave !== vieja) {
          // Conserva el lugar de la línea; si esa talla ya estaba, se suman
          pedido.lineas = Object.entries(pedido.lineas).reduce((o, [c, v]) => {
            const k = c === vieja ? clave : c;
            o[k] = cantidad((o[k] ?? 0) + v);
            return o;
          }, {});
          $(`li[data-clave="${vieja}"]`, lista).replaceWith($(`li[data-clave="${clave}"]`, lista) ?? crearLinea(clave));
          pintar();
          decir(`${joyas[id].nombre}: ${textoTalla(nueva).toLowerCase()}`);
        }
        $(`li[data-clave="${clave}"] .cambiar-talla`, lista)?.focus({ preventScroll: true });
      } }, talla);
      return;
    }
    const b = e.target.closest('[data-paso]');
    if (!b) return;
    const li = b.closest('li');
    const id = li.dataset.clave;
    const n = cantidad((pedido.lineas[id] ?? 0) + Number(b.dataset.paso));
    if (n > 0) pedido.lineas[id] = n; else delete pedido.lineas[id];
    pintar();
    if (n <= 0) { decir(`${partir(id).nombre} quitado del pedido`); $('#pedido-titulo').focus({ preventScroll: true }); }
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('.color input') && Object.hasOwn(NOMBRES_CAJA, e.target.value)) { pedido.caja = e.target.value; pintar(); }
  });
  nota.addEventListener('input', () => {
    pedido.nota = nota.value.slice(0, NOTA_MAX);
    $('#nota-limite').hidden = pedido.nota.length < NOTA_MAX;
    pintar();
  });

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
