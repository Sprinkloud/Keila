/* Lo nuevo apaga lo anterior (15-dic-2026, la dueña: «a veces suena algo y cuando se vuelve a poner play o cuando empieza a
   sonar otra cosa, lo anterior sigue sonando y se mezcla todo»).

   Cada app de práctica tiene su propio AudioContext. Lo que suena (notas, ejemplos, melodías, clics programados) ya no va
   directo a los parlantes sino a una «salida» de este módulo. callarTodo() apaga esa salida con un fundido de 40 ms (sin
   clic), cancela los temporizadores de las secuencias (luego), la voz del navegador, los <audio> y lo que cada app haya
   registrado con alCallar. Lo que suene después va por una salida nueva.

   - SprinkloudSonido.salida(ctx)          el nodo al que se conecta lo que suena (en vez de ctx.destination)
   - SprinkloudSonido.callarTodo()         apaga todo lo que suena o está programado
   - SprinkloudSonido.luego(ms, fn)        como setTimeout, pero callarTodo lo cancela (las notas de una secuencia)
   - SprinkloudSonido.nota(ctx, t, linea)  nodo para una nota de una melodía: la nota anterior de esa línea se apaga cuando
                                           empieza esta. Las que empiezan casi juntas (menos de 50 ms) son un acorde.
   - SprinkloudSonido.tecla(ctx)           nodo para una tecla que toca el alumno: calla el ejemplo o la nota anterior,
                                           salvo que sea otra tecla del mismo acorde (dos dedos casi a la vez)
   - SprinkloudSonido.alCallar(fn)         algo propio de la app que callarTodo también tiene que apagar
   Los efectos cortos (acierto, error, estrella) pueden seguir yendo a ctx.destination: no se cortan.
   Prueba: node pruebas/sonidos_test.js (cuenta lo que de verdad llega a los parlantes). */
window.SprinkloudSonido = (function () {
  'use strict';
  var FUNDIDO = 0.04, ACORDE = 0.05;
  var salidas = [], timers = [], propios = [], turno = 0;
  function datos(ctx) {
    for (var i = 0; i < salidas.length; i++) if (salidas[i].ctx === ctx) return salidas[i];
    var d = { ctx: ctx, bus: null, lineas: {}, tecla: null };
    salidas.push(d); return d;
  }
  function salida(ctx) {
    var d = datos(ctx);
    if (!d.bus) { d.bus = ctx.createGain(); d.bus.connect(ctx.destination); d.lineas = {}; d.tecla = null; }
    return d.bus;
  }
  /* la nota se apaga en t con un fundido corto y después se suelta (ya no llega a los parlantes) */
  function apagar(nodo, t, ctx) {
    try { nodo.gain.setValueAtTime(1, t); nodo.gain.linearRampToValueAtTime(0, t + FUNDIDO); } catch (e) { }
    setTimeout(function () { try { nodo.disconnect(); } catch (e) { } }, Math.max(0, t - ctx.currentTime + FUNDIDO) * 1000 + 40);
  }
  function callarTodo() {
    turno++;
    timers.forEach(clearTimeout); timers = [];
    salidas.forEach(function (d) {
      if (!d.bus) return;
      var viejo = d.bus, t = d.ctx.currentTime;
      try { viejo.gain.cancelScheduledValues(t); viejo.gain.setValueAtTime(viejo.gain.value, t); viejo.gain.linearRampToValueAtTime(0, t + FUNDIDO); } catch (e) { }
      setTimeout(function () { try { viejo.disconnect(); } catch (e) { } }, FUNDIDO * 1000 + 60);
      d.bus = null; d.lineas = {}; d.tecla = null;
    });
    propios.forEach(function (f) { try { f(); } catch (e) { } });
    try { if (window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending)) speechSynthesis.cancel(); } catch (e) { }
    document.querySelectorAll('audio, video').forEach(function (a) { if (!a.paused) a.pause(); });
  }
  function luego(ms, fn) {
    var mio = turno, id = setTimeout(function () { timers = timers.filter(function (x) { return x !== id; }); if (mio === turno) fn(); }, ms);
    timers.push(id); return id;
  }
  function nota(ctx, t, linea) {
    var bus = salida(ctx), d = datos(ctx), k = linea || 'melodia', antes = d.lineas[k];
    t = Math.max(t == null ? ctx.currentTime : t, ctx.currentTime);
    var n = ctx.createGain(); n.connect(bus);
    if (antes && Math.abs(t - antes.t) < ACORDE) { antes.nodos.push(n); return n; }
    if (antes) antes.nodos.forEach(function (v) { apagar(v, t, ctx); });
    d.lineas[k] = { t: t, nodos: [n] };
    return n;
  }
  function tecla(ctx) {
    var d = datos(ctx), t = ctx.currentTime;
    if (d.tecla && d.bus && t - d.tecla.t < ACORDE) { var n = ctx.createGain(); n.connect(d.bus); d.tecla.nodos.push(n); return n; }
    callarTodo();
    var m = ctx.createGain(); m.connect(salida(ctx));
    d.tecla = { t: t, nodos: [m] };
    return m;
  }
  return {
    salida: salida, callarTodo: callarTodo, luego: luego, nota: nota, tecla: tecla,
    alCallar: function (f) { if (propios.indexOf(f) < 0) propios.push(f); }
  };
})();
