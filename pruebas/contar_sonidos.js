/* Instrumento para las pruebas de sonido (15-dic-2026): se inyecta antes de que cargue la página (addInitScript) y lleva la
   cuenta de lo que DE VERDAD llega a los parlantes. Cada fuente (oscilador o buffer) cuenta como «sonando» si ya empezó,
   no terminó ni se detuvo, y todavía tiene un camino de conexiones hasta ctx.destination (lo que se apaga con fundido se
   desconecta al terminar el fundido, así que deja de contar).
   window.__sonido.marca()        recuerda «ahora» (llámalo justo antes de la acción nueva)
   window.__sonido.viejos()       cuántas fuentes creadas ANTES de la marca siguen sonando (lo anterior que no se apagó)
   window.__sonido.nuevos()       cuántas fuentes creadas después de la marca están sonando o programadas
   window.__sonido.sonando()      cuántas fuentes suenan ahora (todas)
   window.__sonido.pendientes()   cuántas suenan o están programadas para sonar
   window.__sonido.creadasDesde() cuántas fuentes se crearon después de la marca (para ver si algo sigue programando) */
(function () {
  if (window.__sonido || !window.AudioNode) return;
  var aristas = new Map(), fuentes = [], marca = 0;
  var conectar = AudioNode.prototype.connect, desconectar = AudioNode.prototype.disconnect;
  AudioNode.prototype.connect = function (dest) {
    if (dest instanceof AudioNode) { var s = aristas.get(this) || new Set(); s.add(dest); aristas.set(this, s); }
    return conectar.apply(this, arguments);
  };
  AudioNode.prototype.disconnect = function (dest) {
    if (dest instanceof AudioNode) { var s = aristas.get(this); if (s) s.delete(dest); }
    else if (dest === undefined) aristas.delete(this);
    return desconectar.apply(this, arguments);
  };
  var creadas = 0, creadasDesde = 0;
  // AudioBufferSourceNode define su propio start/stop (con offset y duración): se envuelve cada prototipo que los tenga.
  [AudioScheduledSourceNode, window.AudioBufferSourceNode, window.OscillatorNode, window.ConstantSourceNode].forEach(function (C) {
    if (!C || !C.prototype.hasOwnProperty('start')) return;
    var empezar = C.prototype.start, parar = C.prototype.stop;
    C.prototype.start = function (cuando) {
      if (!this.__contada) {
        this.__contada = true; creadas++;
        var f = { nodo: this, ctx: this.context, desde: Math.max(cuando || 0, this.context.currentTime), hasta: Infinity, termino: false, creada: performance.now() };
        fuentes.push(f);
        this.addEventListener('ended', function () { f.termino = true; });
      }
      return empezar.apply(this, arguments);
    };
    if (C.prototype.hasOwnProperty('stop')) C.prototype.stop = function (cuando) {
      var self = this; fuentes.forEach(function (f) { if (f.nodo === self) f.hasta = Math.min(f.hasta, Math.max(cuando || 0, self.context.currentTime)); });
      return parar.apply(this, arguments);
    };
  });
  function llega(nodo, destino) {
    var vistos = new Set(), pila = [nodo];
    while (pila.length) {
      var n = pila.pop(); if (n === destino) return true;
      if (vistos.has(n)) continue; vistos.add(n);
      var s = aristas.get(n); if (s) s.forEach(function (x) { pila.push(x); });
    }
    return false;
  }
  function vivas(programadas) {
    fuentes = fuentes.filter(function (f) { return !f.termino && f.ctx.currentTime < f.hasta + .05; });
    return fuentes.filter(function (f) {
      var t = f.ctx.currentTime;
      return (programadas || f.desde <= t + .01) && t < f.hasta && f.ctx.state !== 'closed' && llega(f.nodo, f.ctx.destination);
    });
  }
  window.__sonido = {
    marca: function () { marca = performance.now(); creadasDesde = creadas; },
    viejos: function () { return vivas(true).filter(function (f) { return f.creada < marca; }).length; },
    nuevos: function () { return vivas(true).filter(function (f) { return f.creada >= marca; }).length; },
    sonando: function () { return vivas(false).length; },
    pendientes: function () { return vivas(true).length; },
    creadasDesde: function () { return creadas - creadasDesde; }
  };
})();
