// Violín virtual en laptop (15-dic-2026): el mástil sin caja, grande, sin chocar con nada.
// Uso: node pruebas/violin_laptop.js [carpeta-capturas]   (con servidor-local.js en 8010; SITIO=<url> para otra dirección)
const path = require('path');
const { CHROME } = require('D:/Proyectos_Claude/Libro_Sprinkloud/herramientas/comun.js');
const { chromium } = require('D:/Proyectos_Claude/Libro_Sprinkloud/node_modules/playwright-core');

const SITIO = process.env.SITIO || 'http://localhost:8010';
const CAPTURAS = process.argv[2] || null;
const TAMANOS = [[1920, 1080], [1440, 900], [1366, 768], [1280, 720], [1024, 600], [1024, 768], [768, 1024], [390, 844], [320, 640]];
const RUTAS = ['/practica/violin', '/practica/violin?etapa=2&leccion=3'];

(async () => {
  const br = await chromium.launch({ executablePath: CHROME, headless: true });
  let fallas = 0;
  for (const ruta of RUTAS) for (const [w, h] of TAMANOS) {
    const pg = await br.newPage({ viewport: { width: w, height: h } });
    const errores = [];
    pg.on('pageerror', e => errores.push(e.message));
    pg.on('console', m => { if (m.type() === 'error') errores.push(m.text()); });
    await pg.goto(SITIO + ruta, { waitUntil: 'load' });
    await pg.waitForTimeout(500);
    // en modo lección se cierra la tarjeta «¿Qué hago?» para ver la app
    await pg.evaluate(() => { const d = document.querySelector('dialog.lc[open]'); if (d) d.close(); });
    const m = await pg.evaluate(() => {
      const caja = el => { if (!el) return null; const r = el.getBoundingClientRect(); return r.width && r.height ? r : null; };
      const svg = caja(document.querySelector('#violin .lv'));
      const arriba = ['.contenedor-pentagrama-bloque', '.panel-juego', '.ver-notas'].map(s => caja(document.querySelector(s))).filter(Boolean);
      const flotan = ['.spk-camara', '.lc-boton, .lc-abrir, [class*="lc"][class*="boton"]'].map(s => caja(document.querySelector(s))).filter(Boolean);
      const choca = (a, b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1;
      return {
        laptop: matchMedia('(min-width: 900px) and (orientation: landscape)').matches,
        svg: svg && { w: Math.round(svg.width), h: Math.round(svg.height), top: Math.round(svg.top), bottom: Math.round(svg.bottom) },
        scrollX: document.documentElement.scrollWidth > innerWidth + 1,
        scrollY: document.documentElement.scrollHeight - innerHeight,
        chocaArriba: svg ? arriba.some(b => choca(svg, b)) : false,
        chocaFlotante: svg ? flotan.some(b => choca(svg, b)) : false,
        caja: getComputedStyle(document.querySelector('.interactor-container')).display,
      };
    });
    // tocar una nota (la del medio) y ver que se active
    const toco = await pg.evaluate(() => {
      const g = document.querySelector('#violin .lv-n[data-pos="la-3"]'); if (!g) return false;
      g.scrollIntoView({ block: 'center' });
      const r = g.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    });
    let activa = false;
    if (toco) { await pg.mouse.click(toco.x, toco.y); await pg.waitForTimeout(150); activa = await pg.evaluate(() => !!document.querySelector('#violin .lv-n.activa[data-pos="la-3"]')); }
    const problemas = [];
    if (!m.svg) problemas.push('sin violín');
    if (m.scrollX) problemas.push('scroll horizontal');
    if (m.chocaArriba) problemas.push('el violín pisa la fila de arriba');
    // en columna (celular, tableta parada) la página baja con scroll y la camarita flota encima, como siempre
    if (m.laptop && m.chocaFlotante) problemas.push('la camarita o «¿Qué hago?» tapa el violín');
    if (!activa) problemas.push('tocar Do (cuerda La) no la activa');
    if (m.laptop && m.svg && m.svg.bottom > h) problemas.push('el violín baja de la pantalla');
    if (m.laptop && m.caja !== 'contents') problemas.push('sigue la caja');
    if (errores.length) problemas.push('errores: ' + errores.join(' | '));
    if (problemas.length) fallas++;
    console.log(`${ruta.padEnd(36)} ${String(w + '×' + h).padEnd(10)} ${m.laptop ? 'laptop ' : 'columna'} violín ${m.svg ? m.svg.w + '×' + m.svg.h : '—'}  ${problemas.length ? 'MAL: ' + problemas.join('; ') : 'bien'}`);
    if (CAPTURAS && ruta === RUTAS[0]) await pg.screenshot({ path: path.join(CAPTURAS, `violin-${w}x${h}.jpg`), quality: 80, type: 'jpeg' });
    await pg.close();
  }
  await br.close();
  console.log(fallas ? `${fallas} con problemas` : 'Todo bien');
  process.exit(fallas ? 1 : 0);
})();
