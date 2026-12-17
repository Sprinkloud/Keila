// Uso: con `node servidor-local.js` corriendo, `node pruebas/piano_teclado.js [carpeta-de-capturas] [prefijo]`.
// Mide el teclado de practica/piano en 8 tamaños (17-dic-2026, «añade unas teclas más al piano»): cuántas teclas blancas,
// de qué tecla a qué tecla, ancho × alto y proporción, si queda centrado, si hay scroll de lado o algo se sale, y si las
// negras caen entre sus blancas. Después prueba el juego, los acordes, los intervalos, las escalas de lección y el
// recordatorio de octava con el rango que toque. Sin carpeta no guarda capturas.
const path = require('path');
const { chromium } = require(path.join(__dirname, '../../Libro_Sprinkloud/node_modules/playwright-core'));
const SITIO = process.env.SITIO || 'http://localhost:8010', PAGINA = process.env.PAGINA || '/practica/piano';
const OUT = process.argv[2], PREFIJO = process.argv[3] || 'piano';
if (OUT) require('fs').mkdirSync(OUT, { recursive: true });
const TAM = [[320, 568, true], [360, 740, true], [390, 844, true], [768, 1024, true], [1024, 600, false], [1280, 720, false], [1366, 768, false], [1920, 1080, false]];

const medir = () => {
  const W = document.documentElement.clientWidth, c = document.getElementById('teclado-piano'), cb = c.getBoundingClientRect();
  const blancas = [...c.querySelectorAll('.tecla.blanca')], negras = [...c.querySelectorAll('.tecla.negra')];
  const b0 = blancas[0].getBoundingClientRect(), u = blancas[blancas.length - 1].getBoundingClientRect();
  // cada negra tiene que quedar centrada en la unión de dos blancas
  const juntas = blancas.map(b => b.getBoundingClientRect().right);
  const negrasMal = negras.filter(n => { const r = n.getBoundingClientRect(), m = (r.left + r.right) / 2; return !juntas.some(x => Math.abs(x - m) < 1.5); }).length;
  const fuera = [...document.querySelectorAll('body *')].filter(el => { const r = el.getBoundingClientRect(); return r.width > 0 && r.right > W + 1 && getComputedStyle(el).position !== 'fixed'; }).length;
  const pc = document.querySelector('.piano-container').getBoundingClientRect();
  return {
    blancas: blancas.length, negras: negras.length, desde: blancas[0].textContent, hasta: blancas[blancas.length - 1].textContent,
    ancho: +(b0.width).toFixed(1), alto: Math.round(b0.height), proporcion: +(b0.height / b0.width).toFixed(2),
    flechas: !document.getElementById('nav-piano').hidden, scrollX: document.documentElement.scrollWidth > W + 1, fuera,
    centrado: Math.abs((pc.left) - (W - pc.right)) < 2, llena: Math.abs(u.right - cb.right) < 1.5 && Math.abs(b0.left - cb.left) < 1.5,
    negrasMal, octavas: [...document.querySelectorAll('.etiqueta-octava')].map(e => e.textContent || '·').join(' | ')
  };
};

(async () => {
  const nav = await chromium.launch({ channel: 'chrome' });
  const fallas = [];
  for (const [w, h, movil] of TAM) {
    const ctx = await nav.newContext({ viewport: { width: w, height: h }, isMobile: movil, hasTouch: movil, deviceScaleFactor: movil ? 2 : 1 });
    const p = await ctx.newPage();
    const errores = [];
    p.on('pageerror', e => errores.push(e.message));
    p.on('console', m => { if (m.type() === 'error' && !/live\.js|8400|fonts/.test(m.text())) errores.push(m.text()); });
    await p.goto(SITIO + PAGINA, { waitUntil: 'load' });
    await p.waitForTimeout(800);
    const r = await p.evaluate(medir);
    const tag = `${w}×${h}`;
    console.log(tag.padEnd(10), `${r.blancas} blancas (${r.desde}–${r.hasta}), ${r.ancho} × ${r.alto} px, proporción ${r.proporcion}${r.flechas ? ', con flechas' : ''} · octavas: ${r.octavas}`);
    if (r.scrollX) fallas.push(tag + ': scroll horizontal');
    if (r.fuera) fallas.push(tag + ': ' + r.fuera + ' elementos se salen');
    if (!r.centrado) fallas.push(tag + ': el teclado no está centrado');
    if (!r.llena) fallas.push(tag + ': las teclas no llenan el teclado');
    if (r.negrasMal) fallas.push(tag + ': ' + r.negrasMal + ' negras fuera de lugar');
    // 3,9 (a 320 px el piso de 96 px de alto la sube a 3,97); en pantallas anchas, entre 3,6 y 3,9 (tope de 280 de alto)
    if (r.proporcion < 3.6 || r.proporcion > 4.0) fallas.push(tag + ': proporción ' + r.proporcion);
    if (OUT) {
      await p.screenshot({ path: path.join(OUT, `${PREFIJO}-${w}x${h}.png`), fullPage: false });
      await p.locator('.piano-container').screenshot({ path: path.join(OUT, `${PREFIJO}-${w}x${h}-teclado.png`) });
    }

    // funciones: acordes (de la última tecla, con 7), juego, recordatorio de octava, intervalos, insignia de estrellas
    const f = await p.evaluate(async () => {
      const out = {};
      const espera = ms => new Promise(r => setTimeout(r, ms));
      // acorde de 7 en Do5: con Sib5 en el teclado suena en su lugar; si no, una octava abajo
      seleccionarTipoAcorde('7', document.querySelectorAll('.btn-acorde')[3]);
      const c5 = notasPiano.findIndex(n => n.label === 'C5');
      out.acordeDo5 = obtenerNotasAcorde(c5, '7').map(n => n.label).join(' ');
      const ultima = TECLADO_HASTA;
      out.acordeUltima = notasPiano[ultima].label + ': ' + obtenerNotasAcorde(ultima, 'M').map(n => n.label).join(' ');
      out.acordeValido = [...Array(TECLADO_HASTA - TECLADO_DESDE + 1).keys()].every(k => Object.keys(formulasAcordes).every(t => obtenerNotasAcorde(TECLADO_DESDE + k, t).every(n => n && enTeclado(notasPiano.indexOf(n)))));
      manejarAccionTecla(c5);
      out.acordeIluminadas = document.querySelectorAll('.tecla.activa').length;
      seleccionarTipoAcorde('OFF', document.querySelectorAll('.btn-acorde')[0]);
      // juego de notas: acierto en otra octava → recordatorio
      seleccionarModo('sol-adicionales');
      toggleJuego();
      notaObjetivo = { vfKey: 'c/6', clef: 'treble', alt: 'n', label: 'C6' };
      const c4 = notasPiano.findIndex(n => n.label === 'C4');
      manejarAccionTecla(c4);
      out.recordatorio = document.getElementById('recordatorio-octava').textContent;
      out.feedback = document.getElementById('feedback-juego').textContent;
      await espera(1800);
      out.siguiente = notaObjetivo && notaObjetivo.vfKey;
      out.teclasTrasModo = document.querySelectorAll('#teclado-piano .tecla.blanca').length;
      toggleJuego();
      // intervalos: 40 intervalos al azar, la tecla de partida y la de llegada están en el teclado y a la vista
      intervalosJuego = TODOS_INTERVALOS; seleccionarModo('intervalos'); toggleJuego();
      let malos = 0;
      for (let i = 0; i < 40; i++) {
        generarIntervalo();
        const fin = intervalo.desde + intervalo.st;
        if (!enTeclado(intervalo.desde) || !enTeclado(fin) || !document.querySelector(`.tecla[data-index="${intervalo.desde}"]`)) malos++;
      }
      out.intervalosMalos = malos;
      const fin = intervalo.desde + intervalo.st;
      const visibleFin = !!document.querySelector(`.tecla[data-index="${fin}"]`);
      manejarAccionTecla(fin);
      out.intervaloAcierto = document.getElementById('feedback-juego').textContent.slice(0, 40) + (visibleFin ? '' : ' (llegada fuera de la ventana)');
      estrellasGanadas = 5; pintarEstrellas(false);
      const e = document.getElementById('estrellas-juego').getBoundingClientRect(), s = document.querySelector('#pentagrama svg').getBoundingClientRect();
      out.estrellasDentro = e.right <= document.documentElement.clientWidth && e.left >= 0;
      toggleJuego();
      intervalosJuego = null; seleccionarModo('ambas');
      return out;
    });
    console.log(' '.repeat(10), JSON.stringify(f));
    if (!f.acordeValido) fallas.push(tag + ': algún acorde usa una tecla que no está');
    if (!/Correcto|estrella/.test(f.feedback)) fallas.push(tag + ': el juego no aceptó el nombre de la nota');
    if (!/2 octavas más arriba/.test(f.recordatorio)) fallas.push(tag + ': recordatorio «' + f.recordatorio + '»');
    if (f.intervalosMalos) fallas.push(tag + ': ' + f.intervalosMalos + ' intervalos fuera del teclado');
    if (!/Correcto|estrella/i.test(f.intervaloAcierto)) fallas.push(tag + ': intervalo «' + f.intervaloAcierto + '»');
    errores.slice(0, 3).forEach(x => fallas.push(tag + ': error ' + x.slice(0, 120)));

    // modo lección: lectura de notas (etapa 2, lección 3), intervalos (semana 28) y escala pentatónica (semana 44)
    if (PAGINA === '/practica/piano') for (const ruta of ['/practica/piano?etapa=2&leccion=3', '/practica/piano?semana=28', '/practica/piano?semana=44']) {
      const q = await ctx.newPage();
      const err = [];
      q.on('pageerror', e => err.push(e.message));
      await q.goto(SITIO + ruta, { waitUntil: 'load' });
      await q.waitForTimeout(1200);
      await q.evaluate(() => { const d = document.querySelector('dialog.lc'); if (d && d.open) d.querySelector('button').click(); });
      await q.waitForTimeout(400);
      const l = await q.evaluate(() => ({ juego: juegoActivo, leccion: juegoLeccion && juegoLeccion.tipo, modo: modoJuego, blancas: document.querySelectorAll('#teclado-piano .tecla.blanca').length, fb: document.getElementById('feedback-juego').textContent.slice(0, 50) }));
      console.log(' '.repeat(10), ruta.split('?')[1], JSON.stringify(l));
      if (!l.juego) fallas.push(tag + ' ' + ruta + ': la lección no empezó el juego');
      err.slice(0, 2).forEach(x => fallas.push(tag + ' ' + ruta + ': error ' + x.slice(0, 120)));
      await q.close();
    }
    await ctx.close();
  }
  await nav.close();
  console.log('\nFALLAS:\n' + (fallas.length ? fallas.join('\n') : 'ninguna'));
  process.exitCode = fallas.length ? 1 : 0;
})();
