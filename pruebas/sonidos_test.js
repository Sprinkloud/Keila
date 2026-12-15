/* Lo nuevo apaga lo anterior (15-dic-2026, la dueña: «a veces suena algo y cuando se vuelve a poner play o cuando empieza a
   sonar otra cosa, lo anterior sigue sonando y se mezcla todo»).
   En cada app de práctica: toca algo, después algo nuevo (o lo mismo otra vez) y comprueba con pruebas/contar_sonidos.js que
   de lo anterior no queda nada sonando ni programado, y que lo nuevo sí suena.
   Necesita node servidor-local.js (8010). Abre su propio Chrome sin ventana (no toca el navegador de la dueña).
   Uso: node pruebas/sonidos_test.js */
const path = require('path');
const { CHROME } = require('D:/Proyectos_Claude/Libro_Sprinkloud/herramientas/comun.js');
const { chromium } = require('D:/Proyectos_Claude/Libro_Sprinkloud/node_modules/playwright-core');
const B = process.env.SITIO || 'http://localhost:8010';
const INSTRUMENTO = path.join(__dirname, 'contar_sonidos.js');
const fallas = [];
let pasadas = 0;
const espera = ms => new Promise(r => setTimeout(r, ms));

(async () => {
  const br = await chromium.launch({ executablePath: CHROME, headless: true,
    args: ['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream'] });
  const ctx = await br.newContext({ viewport: { width: 390, height: 844 }, permissions: ['microphone'] });
  await ctx.addInitScript({ path: INSTRUMENTO });
  // sin la tarjeta del modo lección ni la camarita
  await ctx.addInitScript(() => { try { localStorage.setItem('sprinkloud-alumno', 'Prueba'); } catch (e) { } });
  const page = await ctx.newPage();
  const errores = [];
  page.on('pageerror', e => errores.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });

  const S = expr => page.evaluate('window.__sonido.' + expr);
  /* accion1, luego (tras «antes» ms) la marca y accion2; tras «despues» ms no puede quedar nada de lo anterior */
  async function caso(nombre, accion1, accion2, o = {}) {
    try {
      await accion1();
      await espera(o.antes || 350);
      const habia = await S('pendientes()');
      await S('marca()');
      await accion2();
      await espera(o.despues || 200);
      const viejos = await S('viejos()'), nuevos = await S('nuevos()');
      const bien = habia > 0 && viejos === 0 && (o.silencio ? nuevos === 0 : nuevos > 0);
      if (bien) pasadas++;
      else fallas.push(`${nombre}: antes sonaban ${habia}, quedan ${viejos} de lo anterior y ${nuevos} nuevos`);
      console.log((bien ? 'ok   ' : 'MAL  ') + nombre + ` (antes ${habia} · quedan ${viejos} · nuevos ${nuevos})`);
    } catch (e) { fallas.push(nombre + ': ' + e.message.split('\n')[0]); console.log('MAL  ' + nombre + ': ' + e.message.split('\n')[0]); }
  }
  const ir = async ruta => { await page.goto(B + ruta); await page.waitForLoadState('load'); await espera(300); };
  const clic = sel => () => page.click(sel);
  const ev = js => () => page.evaluate(js);

  // Entrenador de oído: escuchar dos veces, y «Siguiente» mientras suena
  await ir('/practica/oido/segundas-y-terceras');
  await caso('oído: escuchar dos veces', clic('#escuchar'), clic('#escuchar'));
  await caso('oído: siguiente mientras suena', clic('#escuchar'), clic('#siguiente'));
  await ir('/practica/oido/progresiones');
  await caso('oído (progresiones): escuchar dos veces', clic('#escuchar'), clic('#escuchar'));

  // Acordes e inversiones; y «Acompaña con I, IV y V» (melodía con acordes)
  await ir('/practica/acordes');
  await caso('acordes: escuchar dos veces', clic('#escuchar'), clic('#escuchar'));
  await caso('acordes: siguiente mientras suena', clic('#escuchar'), clic('#siguiente'));
  await ir('/practica/acordes?modo=componer');
  await caso('acordes (componer): escuchar dos veces', clic('#escuchar'), clic('#escuchar'), { antes: 900 });

  // Modos griegos: la escala dos veces; una tecla del piano mientras suena la escala
  await ir('/practica/modos?modo=oido');
  await caso('modos: escuchar dos veces', clic('#escuchar'), clic('#escuchar'));
  await ir('/practica/modos?modo=explorar');
  await caso('modos: formar desde otra tecla mientras suena', ev("document.querySelectorAll('#teclado-modos button, #teclado-modos .tecla')[0].dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}))"),
    ev("document.querySelectorAll('#teclado-modos button, #teclado-modos .tecla')[2].dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}))"));

  // Piano virtual: una tecla apaga a la anterior; un acorde (dos teclas casi a la vez) suena junto
  await ir('/practica/piano');
  await caso('piano: otra tecla', ev("emitirSonidoPiano(261.6)"), ev("emitirSonidoPiano(329.6)"));
  try {
    await page.evaluate("window.__sonido.marca(); emitirSonidoPiano(261.6); emitirSonidoPiano(329.6); emitirSonidoPiano(392)");
    await espera(150);
    const n = await S('nuevos()');
    if (n === 3) { pasadas++; console.log('ok   piano: acorde de 3 teclas suena junto (3)'); } else { fallas.push('piano: el acorde suena con ' + n + ' notas'); console.log('MAL  piano: acorde ' + n); }
  } catch (e) { fallas.push('piano acorde: ' + e.message); }
  await caso('piano: lectura hablada, ■ Parar apaga los clics', ev("SprinkloudLectura.abrir({ clave: 'treble', notas: ['c/4','d/4','e/4','f/4','g/4'] }); document.querySelector('.lh-empezar').click()"),
    ev("document.querySelector('.lh-empezar').click()"), { silencio: true, despues: 250 });
  await page.evaluate("document.querySelector('dialog.lh') && document.querySelector('dialog.lh').close()");

  // Violín virtual
  await ir('/practica/violin');
  await caso('violín: otra nota', ev("emitirSonido(440)"), ev("emitirSonido(493.9)"));

  // Ritmo: tarjeta y play; play y tarjeta; play dos veces; el dictado otra vez
  await ir('/practica/ritmo');
  await page.evaluate("state.comp = ['pan','luna','pan','pan']; renderScore()").catch(() => { });
  await caso('ritmo: una tarjeta y después ▶', ev("previewCell(byId('luna'))"), clic('#btn-play'), { antes: 150 });
  await caso('ritmo: ▶ y una tarjeta', async () => { }, ev("previewCell(byId('pan'))"), { antes: 700 });
  await caso('ritmo: ▶ dos veces (para y vuelve a empezar)', clic('#btn-play'), clic('#btn-play'), { antes: 300, silencio: true });
  await caso('ritmo: dictado, escuchar otra vez', ev("openQuiz()"), clic('#quiz-again'), { antes: 900 });
  await page.evaluate("closeQuiz()");

  // Hoja de práctica: el 🔊 de «Lee la melodía» dos veces (la lección 13 la trae)
  await ir('/practica/hojas/piano/etapa-2-leccion-7');
  const melodia = "(document.querySelector('button[aria-label=\"Escuchar\"]') || {click(){ throw new Error('sin 🔊'); }}).click()";
  await caso('hoja: 🔊 de la melodía dos veces', ev(melodia), ev(melodia));

  // Partituras: ■ Parar apaga con fundido; tocar otra vez
  await ir('/practica/partituras');
  await caso('partituras: ■ Parar', clic('#escuchar'), clic('#escuchar'), { silencio: true });

  // Afinador: la nota de referencia dos veces
  await ir('/practica/afinador');
  await page.evaluate("(document.querySelector('#cuerdas button') || {click(){}}).click()");
  await espera(300);
  await caso('afinador: escuchar la nota dos veces', clic('#escuchar'), clic('#escuchar'));

  const errs = errores.filter(e => !/getUserMedia|NotAllowed|NotFound|Permission|micr[oó]fono/i.test(e));
  if (errs.length) fallas.push('errores de consola: ' + [...new Set(errs)].slice(0, 5).join(' | '));
  await br.close();
  console.log(`\n${pasadas} casos bien, ${fallas.length} fallas`);
  fallas.forEach(f => console.log(' - ' + f));
  process.exit(fallas.length ? 1 : 0);
})();
