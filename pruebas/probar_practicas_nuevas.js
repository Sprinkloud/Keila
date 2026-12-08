/* Prueba en vivo de las prácticas del 8-dic-2026 (lecciones 47, 49 y 52, y el 🔊 de «Lee la melodía»).
   Necesita node servidor-local.js (8010). Abre su propia ventana de Chrome (no toca otras pestañas), a 320, 390 y 1280 px.
   Uso: node pruebas/probar_practicas_nuevas.js */
const { CHROME } = require('D:/Proyectos_Claude/Libro_Sprinkloud/herramientas/comun.js');
const { chromium } = require('D:/Proyectos_Claude/Libro_Sprinkloud/node_modules/playwright-core');
const B = 'http://localhost:8010';
const fallas = [], log = m => console.log(m);
(async () => {
  const br = await chromium.launch({ executablePath: CHROME, headless: false, slowMo: 60, args: ['--autoplay-policy=no-user-gesture-required'] });
  for (const [w, h] of [[320, 640], [390, 844], [1280, 800]]) {
    const ctx = await br.newContext({ viewport: { width: w, height: h } });
    const page = await ctx.newPage();
    const errores = [];
    page.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    page.on('pageerror', e => errores.push(e.message));
    const desborda = async donde => {
      const x = await page.evaluate(() => { const W = document.documentElement.clientWidth; return [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.right > W + 1 || r.left < -1); }).map(e => e.tagName + '.' + e.className).slice(0, 3); });
      if (x.length) fallas.push(w + ' ' + donde + ': se sale ' + x.join(', '));
    };
    // 47 y 49: entrenador de oído
    for (const [ruta, leccion, ops] of [['oido/dinamicas', 1, ['p → f', 'f → p', 'Crescendo', 'Diminuendo', 'Legato', 'Staccato']], ['oido/forma', 3, ['AB', 'ABA', 'AAB']]]) {
      await page.goto(`${B}/practica/${ruta}?etapa=6&leccion=${leccion}`);
      const meta = await page.textContent('.lc-meta'); log(`${w} ${ruta}: ${meta}`);
      await page.click('.lc button[type=submit]');
      const vistos = new Set();
      for (let k = 0; k < 8; k++) {
        await page.click('#escuchar');
        const botones = await page.$$eval('.resp', b => b.map(x => x.textContent));
        botones.forEach(b => vistos.add(b));
        if (!botones.every(b => ops.includes(b))) fallas.push(`${ruta}: opción rara ${botones}`);
        await page.click('.resp >> nth=0');
        const v = await page.textContent('#veredicto'); if (!/Muy bien|Era:/.test(v)) fallas.push(`${ruta}: veredicto «${v}»`);
        await page.click('#siguiente');
      }
      log(`   opciones vistas: ${[...vistos].join(' | ')}`);
      await desborda(ruta);
    }
    // 52: acompañar con I, IV y V
    await page.goto(`${B}/practica/acordes?etapa=6&leccion=6`);
    log(`${w} acordes 52: ${await page.textContent('.lc-meta')} · pasos: ${(await page.$$eval('.lc li', l => l.map(x => x.textContent))).join(' / ')}`);
    await page.click('.lc button[type=submit]');
    log(`   modos visibles: ${(await page.$$eval('.modo', b => b.map(x => x.textContent))).join(', ')} · pregunta: ${await page.textContent('#pregunta')}`);
    for (let ronda = 0; ronda < 6; ronda++) {
      // la respuesta, calculada desde el dibujo: la blanca (primera nota) de cada compás
      const label = await page.getAttribute('#pentagrama', 'aria-label');
      const largas = label.split('; ').map(c => c.split(', ')[1].split(' ')[0]);
      const esperado = largas.map((n, i) => i === 3 ? (n === 'Do' ? 'I' : '?') : ({ Mi: 'I', Fa: 'IV', La: 'IV', Re: 'V', Si: 'V' })[n] || '?');
      if (esperado.includes('?')) fallas.push('52: blanca ambigua ' + label);
      if (await page.isEnabled('.revisar')) fallas.push('52: Revisar habilitado sin elegir');
      // primera vuelta: el compás 1 a propósito mal
      const cols = await page.$$('.compas-elegir');
      for (let i = 0; i < 4; i++) { const g = i === 0 ? ['I', 'IV', 'V'].find(x => x !== esperado[0]) : esperado[i]; await cols[i].$(`button[data-g="${g}"]`).then(b => b.click()); }
      await page.click('.revisar');
      const marcas = await page.$$eval('.compas-elegir', c => c.map(x => x.classList.contains('bien') ? 'bien' : x.classList.contains('mal') ? 'mal' : '-'));
      if (marcas.join() !== 'mal,bien,bien,bien') fallas.push('52: marcas ' + marcas + ' esperado ' + esperado + ' ' + label);
      if (await page.$('.era')) fallas.push('52: muestra la respuesta en la primera revisión');
      const v1 = await page.textContent('#veredicto');
      await page.click('#escuchar');
      await cols[0].$(`button[data-g="${esperado[0]}"]`).then(b => b.click());
      await page.click('.revisar');
      const v2 = await page.textContent('#veredicto'), regla = await page.textContent('#regla');
      if (!/Sí/.test(v2)) fallas.push('52: no acepta la corrección ' + v2);
      if (ronda === 0) log(`   ${label}\n   1ª revisión: «${v1}» · 2ª: «${v2}» · regla: ${regla} · marcador ${await page.textContent('.marcador')}`);
      await desborda('acordes 52');
      await page.click('#siguiente');
    }
    // hoja con melodía: el 🔊
    await page.goto(`${B}/practica/hojas/piano/semana-13`);
    const n = await page.$$eval('.ejercicio h3 .escuchar', b => b.length);
    if (!n) fallas.push('hoja 13: sin botón 🔊'); else {
      await page.click('.ejercicio h3 .escuchar');
      const suena = await page.$eval('.ejercicio h3 .escuchar', b => b.classList.contains('sonando'));
      if (!suena) fallas.push('hoja 13: el botón no marca que suena');
      log(`${w} hoja 13: ${n} botón 🔊, sonando: ${suena}`);
    }
    await desborda('hoja 13');
    if (errores.length) fallas.push(w + ' errores de consola: ' + errores.join(' | '));
    await ctx.close();
  }
  await br.close();
  console.log(fallas.length ? 'FALLAS:\n' + fallas.join('\n') : 'TODO OK');
})();
