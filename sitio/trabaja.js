/* «Trabaja con nosotros» (19-dic-2026): el formulario para postular. Manda los datos a la web app de maestros
   (Registro_Sprinkloud/maestros, acción «postular», CertPostulantes.js) y muestra el enlace personal de la certificación.
   POST text/plain para no disparar el permiso CORS; la CSP ya deja conectarse a script.google.com. */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbyyS3H2cdaXUz9zj1oilSdmsrF6ANcy0zPkGD4NuZZNUMj7QdO8A29pioM-jYNlf7YL/exec';
  var PREFIJOS = { 'Guatemala': '502', 'El Salvador': '503', 'Honduras': '504', 'Nicaragua': '505', 'Costa Rica': '506', 'Panamá': '507',
    'México': '52', 'Colombia': '57', 'Venezuela': '58', 'Ecuador': '593', 'Perú': '51', 'Bolivia': '591', 'Chile': '56',
    'Argentina': '54', 'Paraguay': '595', 'Uruguay': '598', 'República Dominicana': '1', 'Puerto Rico': '1', 'Cuba': '53',
    'Estados Unidos': '1', 'España': '34', 'Otro': '' };
  var form = document.getElementById('form-postular');
  if (!form) return;
  var error = document.getElementById('form-error'), boton = form.querySelector('.enviar'), prefijo = document.getElementById('prefijo');
  var listo = document.getElementById('form-listo');

  /* el código del WhatsApp: se pone solo con el país, pero se puede cambiar (alguien de Guatemala que vive en México).
     La lista muestra «Guatemala +502»; el cuadro, solo «+502». Con «Otro», la persona escribe el número completo. */
  var codigo = form.codigo;
  Object.keys(PREFIJOS).forEach(function (p) {
    var o = document.createElement('option');
    o.value = p; o.textContent = PREFIJOS[p] ? p + ' +' + PREFIJOS[p] : 'Otro: escríbelo en el número';
    codigo.appendChild(o);
  });
  function verCodigo() {
    var c = PREFIJOS[codigo.value];
    prefijo.textContent = c ? '+' + c : '+';
    form.whatsapp.placeholder = c ? '' : 'Con el código de tu país';
  }
  form.pais.addEventListener('change', function () { codigo.value = form.pais.value; verCodigo(); });
  codigo.addEventListener('change', verCodigo);
  codigo.value = form.pais.value;
  verCodigo();

  function mostrarError(msj, campo) {
    error.textContent = msj; error.hidden = false;
    if (campo) { campo.setAttribute('aria-invalid', 'true'); campo.focus(); }
  }
  form.addEventListener('input', function (e) { if (e.target.removeAttribute) e.target.removeAttribute('aria-invalid'); error.hidden = true; });

  /* lo mismo que revisa el servidor, para avisar al instante sin viajar */
  function revisar(d) {
    var letras = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' .-]{2,40}$/;
    if (!letras.test(d.nombre)) return ['Escribe tu nombre (solo letras).', form.nombre];
    if (!letras.test(d.apellido)) return ['Escribe tu apellido (solo letras).', form.apellido];
    var edad = Number(d.edad);
    if (!(edad >= 18 && edad <= 80)) return ['Escribe tu edad (desde 18 años).', form.edad];
    var dig = d.whatsapp.replace(/\D/g, '');
    if (dig.length < 7) return [d.codigo ? 'Revisa tu número de WhatsApp.' : 'Escribe tu WhatsApp completo, con el código de tu país.', form.whatsapp];
    if (!/^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(d.correo)) return ['Revisa tu correo.', form.correo];
    if (!d.instrumento) return ['Elige qué enseñas.', form.querySelector('[name=instrumento]')];
    if (!d.estudios) return ['Elige dónde estudiaste música.', form.estudios];
    if (!d.experiencia) return ['Elige cuánto has enseñado.', form.experiencia];
    if (!d.acepta) return ['Para seguir, acepta el uso de tus datos.', form.acepta];
    return null;
  }

  function terminar(r) {
    form.hidden = true; listo.hidden = false;
    var enlace = document.getElementById('listo-enlace');
    var valido = /^https:\/\/sprinkloud\.vercel\.app\/certificacion\?m=[a-f0-9]+$/.test(r.enlace || '');
    if (r.ya) {
      document.getElementById('listo-titulo').textContent = 'Ya tenemos tu postulación';
      document.getElementById('listo-texto').textContent = 'Te volvimos a mandar tu enlace personal a tu correo.';
    } else {
      document.getElementById('listo-titulo').textContent = '¡Listo, ' + r.nombre + '!';
      if (valido) enlace.href = r.enlace;
      else document.getElementById('listo-texto').textContent = 'Te mandamos tu enlace personal a tu correo. Ábrelo desde ahí.';
    }
    // sin enlace válido, el botón no se muestra (nunca lleva a /certificacion sin clave)
    enlace.style.display = (!r.ya && valido) ? '' : 'none';
    listo.focus();
    listo.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    if (window.fbq && !r.ya) fbq('track', 'Lead');
  }

  var enviando = false;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (enviando) return;
    var marcado = form.querySelector('[name=instrumento]:checked');
    var d = { accion: 'postular', nombre: form.nombre.value.trim(), apellido: form.apellido.value.trim(), edad: form.edad.value.trim(),
      pais: form.pais.value, codigo: PREFIJOS[codigo.value] || '', whatsapp: form.whatsapp.value.trim(), correo: form.correo.value.trim(), instrumento: marcado ? marcado.value : '',
      estudios: form.estudios.value, experiencia: form.experiencia.value, acepta: form.acepta.checked, web: form.web.value };
    var malo = revisar(d);
    if (malo) return mostrarError(malo[0], malo[1]);
    enviando = true; boton.disabled = true; boton.querySelector('span').textContent = 'Enviando…'; error.hidden = true;
    var ctl = window.AbortController ? new AbortController() : null, reloj = ctl && setTimeout(function () { ctl.abort(); }, 40000);
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(d), signal: ctl ? ctl.signal : undefined })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (r && r.ok) return terminar(r);
        mostrarError((r && r.error) || 'No se pudo enviar. Intenta otra vez.');
      })
      .catch(function () { mostrarError('No se pudo enviar. Revisa tu conexión e intenta otra vez.'); })
      .then(function () { clearTimeout(reloj); enviando = false; boton.disabled = false; boton.querySelector('span').textContent = 'Enviar y empezar'; });
  });
})();
