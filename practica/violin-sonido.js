/* Un violín de verdad para las apps del sitio (16-dic-2026). La dueña: «el violín suena como piano»; y después, del
   entrenador de oído abierto desde el libro de violín: «haz que suene a violín».
   Son grabaciones de un violín solo, con arco y vibrato (VSCO 2 Community Edition, CC0; ver sonidos/violin/LEEME.md), una
   cada 2 a 5 semitonos. Las notas de en medio salen de la más cercana cambiando la velocidad (playbackRate). Se bajan al
   cargar la página (11 × 22 KB) y se decodifican con el primer toque. Mientras no estén (o si una nota queda lejos de todas
   las grabaciones), suena un arco sintetizado: dos sierras apenas desafinadas, filtro y un vibrato que entra tarde.
   Uso: SprinkloudViolin.tocar(ctx, t, midi, dur, volumen, destino)
     - midi: la nota (69 = La4); dur: cuánto suena, en segundos; volumen: 0 a 1; destino: el nodo de salida.
   Lo usan practica/violin.html y practica/oido.html (con ?i=violin). */
(function () {
  'use strict';
  var MUESTRAS = { G3: 55, C4: 60, E4: 64, G4: 67, A4: 69, C5: 72, E5: 76, G5: 79, A5: 81, C6: 84, E6: 88 };
  var LEJOS = 5;   // más de 5 semitonos de la grabación más cercana: arco sintetizado (cambiar tanto la velocidad suena raro)
  var crudo = {}, buf = {};
  Object.keys(MUESTRAS).forEach(function (n) {
    crudo[n] = fetch('/practica/sonidos/violin/violin-' + n + '.mp3')
      .then(function (r) { return r.ok ? r.arrayBuffer() : null; }).catch(function () { return null; });
  });
  function preparar(ctx) {
    Object.keys(MUESTRAS).forEach(function (n) {
      if (buf[n] !== undefined) return;
      buf[n] = null;
      crudo[n].then(function (ab) {
        if (!ab) return;
        var listo = function (b) {
          // el MP3 trae unos milisegundos de silencio al principio: se salta, para que la nota salga al instante
          var d = b.getChannelData(0), i = 0; while (i < d.length && Math.abs(d[i]) < 0.01) i++;
          buf[n] = { b: b, desde: Math.max(0, i - 32) / b.sampleRate };
        };
        var p = ctx.decodeAudioData(ab, listo, function () {});
        if (p && p.catch) p.catch(function () {});
      });
    });
  }
  function envolvente(g, t, dur, vol, ataque) {
    var suelta = Math.min(0.5, Math.max(0.08, dur * 0.3));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + ataque);
    g.gain.setValueAtTime(vol, t + Math.max(ataque, dur - suelta));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  }
  function arco(ctx, t, midi, dur, vol, destino) {
    var f = 440 * Math.pow(2, (midi - 69) / 12);
    var g = ctx.createGain(), filtro = ctx.createBiquadFilter();
    filtro.type = 'lowpass'; filtro.frequency.value = Math.min(5000, f * 6); filtro.Q.value = 0.7;
    var vib = ctx.createOscillator(), vibG = ctx.createGain();
    vib.frequency.value = 5.5;
    vibG.gain.setValueAtTime(0, t);
    vibG.gain.linearRampToValueAtTime(f * 0.006, t + Math.min(0.35, dur * 0.5));
    vib.connect(vibG);
    [-4, 4].forEach(function (cents) {
      var o = ctx.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = cents;
      vibG.connect(o.frequency);
      o.connect(filtro); o.start(t); o.stop(t + dur + 0.05);
    });
    envolvente(g, t, dur, vol * 0.16, 0.03);
    filtro.connect(g); g.connect(destino);
    vib.start(t); vib.stop(t + dur + 0.05);
  }
  function tocar(ctx, t, midi, dur, vol, destino) {
    preparar(ctx);
    var cerca = null, dist = 99;
    Object.keys(MUESTRAS).forEach(function (n) {
      var d = Math.abs(midi - MUESTRAS[n]);
      if (buf[n] && d < dist) { dist = d; cerca = n; }
    });
    if (!cerca || dist > LEJOS) return arco(ctx, t, midi, dur, vol, destino);
    var m = buf[cerca], src = ctx.createBufferSource(), g = ctx.createGain();
    src.buffer = m.b;
    src.playbackRate.value = Math.pow(2, (midi - MUESTRAS[cerca]) / 12);
    envolvente(g, t, dur, vol, 0.008);
    src.connect(g); g.connect(destino);
    src.start(t, m.desde);
    src.stop(t + dur + 0.02);
  }
  window.SprinkloudViolin = { tocar: tocar, preparar: preparar, MUESTRAS: MUESTRAS };
})();
