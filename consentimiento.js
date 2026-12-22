/* Yildiz: analítica con consentimiento.
   Hoy la web no usa cookies ni analítica, así que este archivo no muestra nada.

   Para activarla, cambia null por la dirección del script de la herramienta:
     const ANALITICA = { src: 'https://…', datos: { nombre: 'valor' } };
   "datos" es opcional y se copia como atributos data-* del script.
   Añade también esa dirección a script-src y connect-src en la etiqueta
   Content-Security-Policy de cada página .html, y nombra la herramienta en privacidad.html.

   Con eso aparece el aviso, y nada se carga hasta que la persona acepta. */
(() => {
  const ANALITICA = null;
  const CLAVE = 'yildiz-cookies';
  if (!ANALITICA) return;

  const leer = () => { try { return localStorage.getItem(CLAVE); } catch { return null; } };
  const guardar = (v) => { try { localStorage.setItem(CLAVE, v); } catch { /* modo privado */ } };

  function cargar() {
    const s = document.createElement('script');
    s.src = ANALITICA.src;
    s.async = true;
    Object.assign(s.dataset, ANALITICA.datos);
    document.head.append(s);
  }

  function borrarCookies() {
    const rutas = ['/', location.pathname.replace(/[^/]*$/, '')];
    document.cookie.split(';').map((c) => c.split('=')[0].trim()).filter(Boolean).forEach((nombre) => {
      rutas.forEach((r) => { document.cookie = `${nombre}=; Max-Age=0; path=${r}`; });
    });
  }

  function preguntar() {
    if (document.querySelector('.aviso-cookies')) return;
    const aviso = document.createElement('section');
    aviso.className = 'aviso-cookies';
    aviso.setAttribute('aria-label', 'Cookies');
    aviso.innerHTML = `<p>¿Nos dejas usar cookies para saber cuántas personas visitan la web? Si no quieres, todo funciona igual. <a href="privacidad.html#cookies">Más información</a></p>
      <div class="aviso-cookies__botones">
        <button type="button" class="boton boton--tinta" data-respuesta="no">Rechazar</button>
        <button type="button" class="boton boton--tinta" data-respuesta="si">Aceptar</button>
      </div>`;
    aviso.addEventListener('click', (e) => {
      const respuesta = e.target.closest('[data-respuesta]')?.dataset.respuesta;
      if (!respuesta) return;
      const antes = leer();
      guardar(respuesta);
      aviso.remove();
      if (respuesta === 'si' && antes !== 'si') cargar();
      if (respuesta === 'no' && antes === 'si') { borrarCookies(); location.reload(); }
    });
    document.body.append(aviso);
  }

  // En el pie queda un botón para cambiar de opinión
  const boton = document.querySelector('[data-cookies]');
  if (boton) { boton.hidden = false; boton.addEventListener('click', preguntar); }

  const decision = leer();
  if (decision === 'si') cargar();
  else if (decision !== 'no') preguntar();
})();
