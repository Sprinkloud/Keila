/* La suscripción a la app en la web (app.html, 27-dic-2026).
   · El pago lo hace Paddle en su propia ventana (Paddle.js v2, «overlay»): la tarjeta nunca pasa por esta página.
   · Antes de abrirla se inventa un código al azar (acceso) y va a Paddle como customData, junto con el «pase» que trae quien
     llega desde el bosque (#pase=…: su cuenta y lo jugado en el celular, guardados 6 horas en el sistema; la clave nunca sale
     del sistema). Paddle avisa a Vercel (api/paddle.js), Vercel al sistema, y el sistema guarda la huella del código.
   · Al terminar el pago, la página pregunta al sistema con el código (webEntrar) cada 3 s hasta tener la clave y abre el bosque.
   · Mientras PADDLE.token esté vacío (antes de que la dueña tenga la cuenta), los botones llevan a WhatsApp, como antes. */
(function () {
  'use strict';
  // Lo de Paddle (públicos: el token de cliente y los precios se pueden ver en cualquier página). Lo secreto vive en Vercel.
  var PADDLE = {
    entorno: 'sandbox',          // 'sandbox' para probar; 'production' con la cuenta de verdad
    token: '',                   // token de cliente: test_… (sandbox) o live_…
    precios: { mensual: '', anual: '' },   // pri_… de cada plan
    portal: ''                   // el enlace del portal del cliente de Paddle (Checkout → Customer portal)
  };
  var VALOR = { mensual: 5.99, anual: 49.99 };
  var SISTEMA = 'https://script.google.com/macros/s/AKfycbyyS3H2cdaXUz9zj1oilSdmsrF6ANcy0zPkGD4NuZZNUMj7QdO8A29pioM-jYNlf7YL/exec';
  var BOSQUE = 'https://sprinkloud.github.io/sprinkloud/';
  var WA = 'https://wa.me/593987999154?text=';
  var listo = !!(PADDLE.token && PADDLE.precios.mensual && PADDLE.precios.anual);
  var $ = function (id) { return document.getElementById(id); };

  // el pase que trae el bosque: se guarda en la pestaña y se quita de la barra de direcciones
  var pase = '';
  try {
    var m = /(?:^|[#&])pase=([0-9a-f]{32})/.exec(location.hash);
    if (m) { pase = m[1]; sessionStorage.setItem('sk-pase', pase); history.replaceState(null, '', location.pathname + location.search); }
    else pase = sessionStorage.getItem('sk-pase') || '';
  } catch (e) { }

  if (PADDLE.portal) { var p = $('portal'); if (p) p.href = PADDLE.portal; }

  function codigoAlAzar() {
    var b = new Uint8Array(32); crypto.getRandomValues(b);
    return Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function error(msj) { var e = $('pago-error'); e.textContent = msj; e.hidden = !msj; }

  /* ---------- Paddle.js: se baja al tocar un plan (o antes, si la persona se acerca a los planes) ---------- */
  var cargando = null, plan = '', acceso = '';
  function cargarPaddle() {
    if (cargando) return cargando;
    cargando = new Promise(function (ok, mal) {
      var s = document.createElement('script');
      s.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
      s.onload = function () {
        try {
          if (PADDLE.entorno === 'sandbox') window.Paddle.Environment.set('sandbox');
          window.Paddle.Initialize({ token: PADDLE.token, eventCallback: alAvisar });
          ok(window.Paddle);
        } catch (e) { mal(e); }
      };
      s.onerror = function () { cargando = null; mal(new Error('sin Paddle')); };
      document.head.appendChild(s);
    });
    return cargando;
  }
  function alAvisar(ev) {
    if (!ev || ev.name !== 'checkout.completed') return;
    if (window.fbq) fbq('track', 'Purchase', { content_name: 'App ' + plan, value: VALOR[plan], currency: 'USD' });
    setTimeout(function () { try { window.Paddle.Checkout.close(); } catch (e) { } esperarCuenta(); }, 1800);
  }
  function suscribir(cual, boton) {
    error('');
    if (!listo) {   // todavía sin Paddle: como antes, por WhatsApp
      window.open(WA + encodeURIComponent('Hola, quiero la app El bosque de Sprinkloud, plan ' + cual), '_blank', 'noopener');
      return;
    }
    plan = cual; acceso = codigoAlAzar();
    try { sessionStorage.setItem('sk-acceso', acceso); } catch (e) { }
    if (window.fbq) fbq('track', 'InitiateCheckout', { content_name: 'App ' + cual, value: VALOR[cual], currency: 'USD' });
    boton.setAttribute('aria-busy', 'true');
    cargarPaddle().then(function (P) {
      P.Checkout.open({
        items: [{ priceId: PADDLE.precios[cual], quantity: 1 }],
        customData: pase ? { acceso: acceso, pase: pase } : { acceso: acceso },
        settings: { displayMode: 'overlay', theme: 'light', locale: 'es', showAddDiscounts: false }
      });
    }).catch(function () {
      error('No se pudo abrir el pago. Revisa tu conexión e intenta otra vez.');
    }).then(function () { boton.removeAttribute('aria-busy'); });
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-plan]'), function (b) {
    b.addEventListener('click', function () { suscribir(b.getAttribute('data-plan'), b); });
  });
  // bajar Paddle.js mientras la persona lee los planes, para que la ventana abra al instante
  if (listo && 'IntersectionObserver' in window) {
    var obs = new IntersectionObserver(function (e) { if (e.some(function (x) { return x.isIntersecting; })) { obs.disconnect(); cargarPaddle().catch(function () { }); } }, { rootMargin: '300px' });
    obs.observe($('planes-app'));
  }

  /* ---------- después de pagar: esperar a que el sistema tenga la cuenta y abrir el bosque ---------- */
  function esperarCuenta() {
    var caja = $('listo'), intentos = 0;
    caja.hidden = false; caja.focus({ preventScroll: true }); caja.scrollIntoView({ behavior: 'smooth', block: 'center' });
    function abrir(clave) {
      try { sessionStorage.removeItem('sk-acceso'); sessionStorage.removeItem('sk-pase'); } catch (e) { }
      var url = BOSQUE + '?k=' + encodeURIComponent(clave);
      var a = $('listo-entrar'); a.href = url; a.hidden = false;
      $('listo-titulo').textContent = '¡Tu bosque está listo! 🌲';
      $('listo-texto').textContent = 'Te mandamos también tu enlace personal al correo. Guárdalo para entrar desde otros dispositivos.';
      setTimeout(function () { location.href = url; }, 1200);
    }
    function preguntar() {
      intentos++;
      fetch(SISTEMA, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'webEntrar', acceso: acceso }) })
        .then(function (r) { return r.json(); })
        .then(function (d) { if (d && d.clave) abrir(d.clave); else seguir(); })
        .catch(seguir);
    }
    function seguir() {
      if (intentos < 40) { setTimeout(preguntar, 3000); return; }
      $('listo-titulo').textContent = 'Tu pago está hecho. Tu enlace va a tu correo.';
      $('listo-texto').textContent = 'Está tardando más de lo normal. En unos minutos te llega el correo con tu enlace al bosque (revisa también la carpeta de spam). Si no llega, pídelo abajo en «¿Ya te suscribiste?».';
    }
    preguntar();
  }

  /* ---------- «¿Ya te suscribiste?»: el enlace otra vez al correo ---------- */
  var form = $('form-recuperar');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var campo = $('correo-recuperar'), correo = campo.value.trim(), err = $('recuperar-error'), boton = $('recuperar-boton');
    err.hidden = true; campo.removeAttribute('aria-invalid');
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(correo)) {
      err.textContent = 'Escribe tu correo completo, por ejemplo nombre@gmail.com.'; err.hidden = false; campo.setAttribute('aria-invalid', 'true'); campo.focus(); return;
    }
    boton.disabled = true;
    // se muestra enseguida: la respuesta es la misma exista o no la cuenta
    $('recuperar-listo').hidden = false;
    fetch(SISTEMA, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ accion: 'webRecuperar', correo: correo }) })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (d && d.error) { $('recuperar-listo').hidden = true; err.textContent = d.error; err.hidden = false; } })
      .catch(function () { $('recuperar-listo').hidden = true; err.textContent = 'No se pudo mandar. Revisa tu conexión e intenta otra vez.'; err.hidden = false; })
      .then(function () { setTimeout(function () { boton.disabled = false; }, 4000); });
  });
})();
