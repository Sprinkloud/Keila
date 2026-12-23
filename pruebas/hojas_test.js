/* Prueba de las hojas de práctica (7-nov-2026): node pruebas/hojas_test.js [semillas por lección, 40 por defecto]
   Arma las 60 lecciones × piano y violín × N semillas con el código de practica/hojas.html (sin navegador: un DOM mínimo
   y VexFlow de mentira) y comprueba:
   - que no falle, que cada ejercicio tenga ítems, que cada ítem tenga algo que responder y que no se repitan ítems;
   - que cada respuesta guardada se acepte (ok(muestra)) y que la de cada lista de opciones esté entre las opciones;
   - que no haya «undefined», «NaN» ni «null» en el texto;
   - y recalcula con teoría las respuestas de los tipos de ejercicio nuevos, con las mismas funciones que comprueban los
     libros (Libro_Sprinkloud/herramientas/comprobar_soluciones.js) o con su propia cuenta (ritmo, pulsos, órdenes).
   Sale con código 1 si algo falla. */
'use strict';
const fs = require('fs'), path = require('path');
const SEMILLAS = Number(process.argv[2]) || 40;

/* ---------- DOM mínimo ---------- */
class Nodo {
  constructor(tag) { this.tagName = String(tag).toUpperCase(); this.attrs = {}; this.children = []; this.parentNode = null; this._text = ''; this.value = ''; this.style = {}; this.className = ''; this.disabled = false;
    const yo = this; this.classList = { add: (...c) => c.forEach(x => { if (!yo.cls().includes(x)) yo.className = (yo.className + ' ' + x).trim(); }), remove: (...c) => { yo.className = yo.cls().filter(x => !c.includes(x)).join(' '); },
      toggle: (c, f) => f ? yo.classList.add(c) : yo.classList.remove(c), contains: c => yo.cls().includes(c) }; }
  cls() { return this.className.split(/\s+/).filter(Boolean); }
  setAttribute(k, v) { this.attrs[k] = String(v); if (k === 'class') this.className = String(v); }
  getAttribute(k) { return this.attrs[k]; }
  append(...hs) { hs.forEach(h => { if (typeof h === 'string') { const t = new Nodo('#text'); t._text = h; h = t; } h.parentNode = this; this.children.push(h); }); }
  prepend(...hs) { const v = this.children; this.children = []; this.append(...hs); this.children.push(...v); }
  appendChild(h) { this.append(h); return h; }
  insertBefore(h, ref) { h.parentNode = this; const i = this.children.indexOf(ref); this.children.splice(i < 0 ? this.children.length : i, 0, h); }
  replaceChildren(...hs) { this.children = []; this.append(...hs); }
  addEventListener() {}
  set textContent(t) { this.children = []; this._text = String(t); }
  get textContent() { return this._text + this.children.map(c => c.textContent).join(' '); }
  todos() { return this.children.flatMap(c => [c].concat(c.todos())); }
  coincide(sel) { const m = sel.match(/^([a-z0-9]*)((?:\.[\w-]+)*)$/i); if (!m) return false;
    return (!m[1] || this.tagName === m[1].toUpperCase()) && m[2].split('.').filter(Boolean).every(c => this.cls().includes(c)); }
  querySelectorAll(sel) { return sel.split(',').map(s => s.trim()).flatMap(s => { const p = s.split(/\s*>\s*|\s+/); let lista = this.todos().filter(n => n.coincide(p[p.length - 1]));
    if (p.length > 1) lista = lista.filter(n => { let a = n.parentNode; while (a && a !== this) { if (a.coincide(p[0])) return true; a = a.parentNode; } return false; }); return lista; }); }
  querySelector(sel) { const r = this.querySelectorAll(sel)[0]; if (r) return r; if (sel === 'svg') { const s = new Nodo('svg'); this.append(s); return s; } return null; }
  closest(sel) { let a = this; while (a) { if (sel.split(',').some(s => a.coincide(s.trim()))) return a; a = a.parentNode; } return null; }
  getBoundingClientRect() { return { top: 0, height: 1 }; }
}
const documento = { createElement: t => new Nodo(t), createElementNS: (_, t) => new Nodo(t), querySelectorAll: () => [] };
/* VexFlow de mentira: todo se puede llamar, construir y sumar */
const VF = new Proxy(function () {}, { get: (t, p) => p === Symbol.toPrimitive ? () => 0 : VF, apply: () => VF, construct: () => VF });

/* ---------- El código de la hoja (como lo copia App_Bosque/herramientas/copiar_motores.py) ---------- */
const html = fs.readFileSync(path.join(__dirname, '..', 'practica', 'hojas.html'), 'utf8').split('\n');
const i0 = html.findIndex(l => l.startsWith('/* ---------- La guía (semana')), i1 = html.findIndex(l => l.startsWith('const tieneHoja'));
/* 21-dic-2026: las hojas de las lecciones propias del violín (PROPIAS_HOJA: el vibrato y la tercera posición) */
/* 22-dic-2026: desde aumentadosDisminuidos(), que la hoja 4-3 comparte con la del libro de piano */
const p0 = html.findIndex(l => l.startsWith('function aumentadosDisminuidos')), p1 = html.findIndex((l, i) => i > p0 && l.startsWith('};'));
const codigo = html.slice(i0, i1 + 1).concat(html.slice(p0, p1 + 1)).join('\n');
const H = new Function('document', 'Vex', codigo + `\nreturn { ejerciciosDe, GUIA, SIN_HOJA, PROPIAS_HOJA, armar(s, ins, sem) { semilla = sem; campos = []; idCampo = 0; LISTA_OCTAVAS = ['grave', 'central', 'agudo']; if (PROPIAS_HOJA[s] && ins === 'piano') { OCTAVAS = false; return { secciones: aumentadosDisminuidos(), campos }; } if (PROPIAS_HOJA[s]) { OCTAVAS = true; if (PROPIAS_HOJA[s].sobreagudo) LISTA_OCTAVAS.push('sobreagudo'); return { secciones: PROPIAS_HOJA[s].ejercicios(), campos }; } return { secciones: [].concat(ejerciciosDe(s, ins)), campos }; } };`)(documento, { Flow: VF });

/* ---------- La teoría de los libros (comprobar_soluciones.js sin su recorrido de los libros) ---------- */
const comp = fs.readFileSync(path.join(__dirname, '..', '..', 'Libro_Sprinkloud', 'herramientas', 'comprobar_soluciones.js'), 'utf8');
const L = new Function('require', '__dirname', comp.slice(0, comp.indexOf('let errores = 0')) + '\nreturn { CHK, comprobar, nota, nombre, pc, arriba, escala, triada, tipoDe, gradoDe, intervalo, MAYOR, MENOR, ARMONICA, MELODICA, MODOS };')(require, __dirname);
const MODO_ID = { 'Jónico': 'jonico', 'Dórico': 'dorico', 'Frigio': 'frigio', 'Lidio': 'lidio', 'Mixolidio': 'mixolidio', 'Eólico': 'eolico', 'Locrio': 'locrio' };
const notas = s => String(s).split(/\s*[-,·]\s*|\s+/).filter(Boolean);
const SIL = { ta: 1, 'ti-ti': 2, sh: 0, 'ta-a': 1, 'ta-a-a': 1, 'ta-a-a-a': 1, 'ta-i ti': 2, 'ta-ka-di-mi': 4, 'ta di-mi': 3, 'ta-ka di': 3, 'ta di di': 3 };
const PUL = { ta: 1, 'ti-ti': 1, sh: 1, 'ta-a': 2, 'ta-a-a': 3, 'ta-a-a-a': 4, 'ta-i ti': 2, 'ta-ka-di-mi': 1, 'ta di-mi': 1, 'ta-ka di': 1, 'ta di di': 2 };
const FIG = { redonda: 4, blanca: 2, negra: 1, corchea: 0.5, semicorchea: 0.25, 'blanca con puntillo': 3, 'negra con puntillo': 1.5 };
const num = s => Number(String(s).replace(',', '.'));

/* Cada verificador recibe (texto del ítem sin el número, soluciones de sus campos en orden) y devuelve true o un mensaje */
/* 21-dic-2026: en violín cada nota dice su octava; se comprueba con la altura (MIDI), no con las palabras */
const OCTAVA_MIDI = m => ['grave', 'central', 'agudo'][Math.floor(m / 12) - 4];
const sinOctava = x => x.replace(/ (grave|central|agudo)$/, '');
const AIRE_V = { Sol: 55, Re: 62, La: 69, Mi: 76 }, PC_V = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 };
const pcV = n => (PC_V[n.replace(/[♯♭]/, '')] + (n.includes('♯') ? 1 : n.includes('♭') ? -1 : 0) + 12) % 12;
const VERIF = {
  /* 22-dic-2026: acorde invertido (notas desde el bajo) → fundamental, m si es menor, /bajo */
  '¿Qué acorde es? Escríbelo con barra': (t, rs) => { const ns = t.replace(' (desde el bajo)', '').split(' · '), pc = ns.map(pcV);
    for (const r of pc) { const iv = pc.map(p => (p - r + 12) % 12).sort((a, b) => a - b).join();
      if (iv === '0,4,7' || iv === '0,3,7') { const nom = ns[pc.indexOf(r)] + (iv === '0,3,7' ? 'm' : '') + '/' + ns[0];
        return nom === rs[0] ? true : 'esperaba ' + nom; } }
    return 'no es triada'; },
  /* cada lugar de la solución, en la cuerda y con el dedo que dice, tiene que dar esa nota en esa octava */
  'Toca en el violín y escribe el dedo': (t, rs, it, suyos) => { const m = suyos[0].solucion.match(/^(\S+) (grave|central|agudo): (.*)$/);
    if (!m || t !== m[1] + ' ' + m[2]) return 'sin octava: ' + suyos[0].solucion;
    return m[3].split(' · ').every(l => { const q = l.match(/^cuerda (\S+?),? (?:al aire \((0)\)|dedo (\d))$/), a = AIRE_V[q[1]], st = (pcV(m[1]) - a % 12 + 12) % 12, d = Number(q[2] || q[3]);
      return OCTAVA_MIDI(a + st) === m[2] && [[0], [1], [1], [2], [2, 3], [3], [3, 4], [4]][st].includes(d); }) || ('lugar equivocado: ' + suyos[0].solucion); },
  /* 22-dic-2026: el arpegio en el violín: las 4 notas del acorde (y la fundamental arriba), cada una en un lugar que da esa
     nota en esa octava, subiendo */
  'Toca el arpegio en el violín': (t, rs, it, suyos) => { const m = t.match(/^(\S+) (mayor|menor|aumentada|disminuida)$/), r = L.nota(m[1]);
    const esperadas = L.triada(r, m[2]).concat([r]).map(L.nombre), pasos = suyos[0].solucion.split(' → ');
    if (pasos.length !== 4) return 'no son 4 notas: ' + suyos[0].solucion;
    let antes = -1;
    return pasos.every((x, j) => { const q = x.match(/^(\S+) (grave|central|agudo) \(cuerda (\S+?)(?: al aire|, dedo (\d))\)$/); if (!q || q[1] !== esperadas[j]) return false;
      const a = AIRE_V[q[3]], st = (pcV(q[1]) - a % 12 + 12) % 12, d = Number(q[4] || 0), midi = a + st;
      const bien = OCTAVA_MIDI(midi) === q[2] && [[0], [1], [1], [2], [2, 3], [3], [3, 4], [4]][st].includes(d) && midi > antes; antes = midi; return bien; }) || ('arpegio equivocado: ' + suyos[0].solucion); },
  /* 22-dic-2026: desde la nota 1 de una escala mayor, todos los intervalos son mayores o justos */
  'Mide desde la nota 1': (t, [r]) => { const m = t.match(/^(\S+)–(\S+) en (\S+) mayor$/), e = L.escala(L.nota(m[3]), L.MAYOR).map(L.nombre);
    const k = m[2] === m[1] ? 7 : e.indexOf(m[2]); return m[1] === m[3] && k > 0 && r === [, '2ª mayor', '3ª mayor', '4ª justa', '5ª justa', '6ª mayor', '7ª mayor', '8ª justa'][k]; },
  '¿Qué nota es?': (t, rs, it, suyos) => { const q = t.match(/^Cuerda (\S+), (?:dedo (\d)|al aire \(0\))$/), a = AIRE_V[q[1]], st = (pcV(rs[0]) - a % 12 + 12) % 12, o = OCTAVA_MIDI(a + st);
    return [[0], [1], [1], [2], [2, 3], [3]][st].includes(Number(q[2] || 0)) && suyos[0].solucion === rs[0] + ' ' + o && (rs[1] ? rs[1] === o : it.textContent.includes(o)); },
  '¿Qué nota viene, subiendo?': (t, rs) => { const v = rs.length > 1, E = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map(n => n + ' central').concat('Do agudo'), m = t.match(/^(Después|Antes) de (.*)$/);
    if (!v) return true; return E[E.indexOf(m[2]) + (m[1] === 'Antes' ? -1 : 1)] === rs.join(' '); },
  'Escribe la nota de arriba': (t, [r]) => { const m = t.match(/^(\S+) \+ (.+)$/); return m[2] === 'octava' || INTERVALOS_LIBRO[m[2]] ? L.CHK.arriba(t, r) : L.intervalo(L.nota(m[1]), L.nota(r)).nombre === m[2]; },
  'Completa la escala menor armónica': (t, rs, item) => L.CHK.escalaArmonica(t.split(' ')[0], escalaDelItem(item, rs).join(', ')),
  'Completa la escala menor melódica': (t, rs, item) => L.CHK.escalaMelodica(t.split(' ')[0], escalaDelItem(item, rs).join(', ')),
  '¿Qué notas suben en la melódica?': (t, [a, b, c, d]) => { const n = L.nota(t.split(' ')[0]); const nat = L.escala(n, L.MENOR).map(L.nombre), mel = L.escala(n, L.MELODICA).map(L.nombre); return nat[5] === a && mel[5] === b && nat[6] === c && mel[6] === d; },
  'Escribe el modo': (t, rs, item) => L.comprobar('modo:' + MODO_ID[mayus(t.split(' ')[1])], 'desde ' + t.split(' ')[0], escalaDelItem(item, rs).join(', ')),
  '¿Qué escala menor es?': (t, [r]) => { const ns = t.split(' · '); const n = L.nota(ns[0]); const tipos = { natural: L.MENOR, 'armónica': L.ARMONICA, 'melódica': L.MELODICA };
    return L.escala(n, tipos[r]).map(L.nombre).slice(0, 7).join(' · ') === ns.slice(0, 7).join(' · ') || ('dice ' + r + ' y es otra: ' + t); },
  '¿Qué modo es?': (t, [r]) => t.includes('De ') ? true : L.CHK.queModo(t, r.toLowerCase()),
  'La relativa mayor': (t, [r]) => L.CHK.relativa(r, t.split(' ')[0] + ' menor'),
  'El acorde V en menor': (t, [ac, ...ns]) => L.CHK.vMenor('en ' + t.replace(/^V de (\S+) menor$/, '$1'), ac.split(' ')[0] + ': ' + ns.join('-')),
  'Tónica y dominante': (t, [a, b]) => L.CHK.tonDom(t.split(' ')[0], a + ' y ' + b),
  '¿Qué acorde acompaña el compás?': (t, [r]) => { const [ns, ton] = [t.replace(/ \(.*$/, ''), t.match(/\((\S+) mayor\)/)[1]];
    const e = L.escala(L.nota(ton), L.MAYOR), tri = k => [e[k], e[(k + 2) % 7], e[(k + 4) % 7]].map(L.nombre);
    const q = { I: 0, IV: 3, V: 4 }; const ok = Object.keys(q).filter(g => notas(ns).every(n => tri(q[g]).includes(n))); return ok.length === 1 && ok[0] === r; },
  'El otro nombre': (t, [r]) => L.CHK.enarm(t.replace(' =', ''), r),
  'Sube un tono o un semitono': (t, [r]) => { const m = t.match(/^(\S+) \+ un (tono|semitono)$/); return (L.pc(L.nota(r.split(' ')[0])) - L.pc(L.nota(m[1])) + 12) % 12 === (m[2] === 'tono' ? 2 : 1); },
  '¿Qué grado es?': (t, [r]) => { const m = t.match(/^(\S+) en (\S+) mayor$/); return L.gradoDe(L.nota(m[2]), ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(r)) === m[1]; },
  '¿Qué nota cambias?': (t, [a, b]) => { const m = t.match(/^Para que (\S+) (mayor|menor) sea \S+ (mayor|menor)$/); return L.triada(L.nota(m[1]), m[2]).map(L.nombre)[1] === a && L.triada(L.nota(m[1]), m[3]).map(L.nombre)[1] === b; },
  'Encuentra la nota mal': (t, [mal, bien]) => { const m = t.match(/^(\S+) (?:mayor|jónico): (.*)$/), e = L.escala(L.nota(m[1]), L.MAYOR).map(L.nombre), x = notas(m[2]);
    const k = x.findIndex((n, j) => n !== e[j]); return x.filter((n, j) => n !== e[j]).length === 1 && x[k] === mal && e[k] === bien; },
  '¿Reposo o tensión?': (t, [r]) => { const m = t.match(/^En (\S+) mayor, la frase termina en (\S+)$/); return (L.gradoDe(L.nota(m[1]), 0) === m[2] ? 'Reposo' : L.gradoDe(L.nota(m[1]), 4) === m[2] ? 'Tensión' : '?') === r; },
  'Pasa a acordes': (t, rs) => { const m = t.match(/^(.*) en (\S+) mayor$/); const R = ['I', 'ii', 'iii', 'IV', 'V', 'vi', 'vii°'];
    return m[1].split(' – ').every((g, j) => L.gradoDe(L.nota(m[2]), R.indexOf(g)) === rs[j].split(' ')[0]); },
  'Pasa a números romanos': (t, rs) => { const m = t.match(/^(.*) \((\S+) mayor\)$/); const R = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
    return m[1].split(' – ').every((a, j) => L.gradoDe(L.nota(m[2]), R.indexOf(rs[j])) === a); },
  '¿Qué nota sube en la armónica?': (t, [a, b]) => { const n = L.nota(t.split(' ')[0]); return L.escala(n, L.MENOR).map(L.nombre)[6] === a && L.escala(n, L.ARMONICA).map(L.nombre)[6] === b; },
  '¿Está en la pentatónica?': (t, [r]) => { const m = t.match(/^(\S+) en la de (\S+) (mayor|menor)$/);
    const e = L.escala(L.nota(m[2]), m[3] === 'menor' ? L.MENOR : L.MAYOR).slice(0, 7).filter((_, k) => m[3] === 'menor' ? k !== 1 && k !== 5 : k !== 3 && k !== 6).map(L.nombre);
    return (e.includes(m[1]) ? 'Sí' : 'No') === r; },
  '¿Qué nota baja?': (t, [a, b]) => { const m = t.match(/^Del (\S+) al (\S+)$/), ea = L.escala(L.nota('Do'), L.MODOS[MODO_ID[mayus(m[1])]]).map(L.nombre), eb = L.escala(L.nota('Do'), L.MODOS[MODO_ID[mayus(m[2])]]).map(L.nombre);
    const k = ea.findIndex((n, j) => n !== eb[j]); return ea.filter((n, j) => n !== eb[j]).length === 1 && ea[k] === a && eb[k] === b && (L.pc(L.nota(a)) - L.pc(L.nota(b)) + 12) % 12 === 1; },
  '¿Mayor o menor?': (t, [r]) => (L.MODOS[MODO_ID[t]][2] === 4 ? 'Mayor' : 'Menor') === r,
  '¿Cuántos sonidos tiene?': (t, [r]) => t.split(' | ').reduce((s, c) => s + SIL[c], 0) === num(r),
  '¿Cuántos sonidos y cuántos pulsos?': (t, [a, b]) => t.split(' | ').reduce((s, c) => s + SIL[c], 0) === num(a) && t.split(' | ').reduce((s, c) => s + PUL[c], 0) === num(b),
  'Escribe lo que falta': (t, [r]) => { const m = t.match(/^(.*) \((\d+) sonidos\)$/); return m[1].split(' | ').reduce((s, c) => s + (c === '___' ? SIL[r] : SIL[c]), 0) === Number(m[2]); },
  '¿En qué escalón termina?': (t, [fin, dir]) => { const m = t.match(/^Empieza en el (\d), (.*)$/); let p = Number(m[1]);
    m[2].split(' y ').forEach(x => { const [v, n] = x.split(' '); p += v === 'sube' ? +n : -n; }); return p === num(fin) && p >= 1 && p <= 8 && (dir === undefined || (p > Number(m[1]) ? 'Más aguda' : 'Más grave') === dir); },
  /* 16-dic-2026: en violín (lección 4 de la guía), la escalera son las 8 notas de la escala de Do */
  '¿En qué nota termina?': (t, [fin, dir]) => { const E = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'].map(n => n + ' central').concat('Do agudo'), m = t.match(/^Empieza en (\S+ \S+), (.*)$/);
    const s = E.indexOf(m[1]); let p = s; if (s < 0) return 'nota desconocida ' + m[1];
    m[2].split(' y ').forEach(x => { const [v, n] = x.split(' '); p += v === 'sube' ? +n : -n; }); return p >= 0 && p <= 7 && E[p] === fin && (dir === undefined || (p > s ? 'Más aguda' : 'Más grave') === dir) || ('esperaba ' + E[p]); },
  /* ¿Sube o baja? del escalón a al b (piano) o entre cuerdas y notas del violín (16-dic-2026), con la altura real de cada
     posición: cuerdas al aire Sol 55, Re 62, La 69, Mi 76; un dedo más en la misma cuerda, nota siguiente de la escala */
  '¿Sube o baja?': (t, [r]) => { if (!t) return true; let m;
    if ((m = t.match(/^Del escalón (\d) al (\d)$/))) return (+m[2] > +m[1] ? 'Sube' : 'Baja') === r;
    const AIRE = { Sol: 55, Re: 62, La: 69, Mi: 76 }, PC = { Do: 0, Re: 2, Mi: 4, Fa: 5, Sol: 7, La: 9, Si: 11 };
    const alt = x => { let q; if ((q = x.match(/^[Cc]uerda (\S+)$/))) return AIRE[q[1]];
      q = x.match(/^(\S+) (\S+) en la cuerda (\S+)$/); const a = AIRE[q[3]], st = (PC[q[1]] - a % 12 + 12) % 12; return st >= 1 && st <= 5 && OCTAVA_MIDI(a + st) === q[2] ? a + st : NaN; };   // dedos 1 a 3 en primera posición
    const [a, b] = t.split(' → ').map(alt); return a !== b && !isNaN(a) && !isNaN(b) && (b > a ? 'Sube' : 'Baja') === r || ('alturas ' + a + ' → ' + b); },
  'El metrónomo': (t, [r]) => { let m;
    if ((m = t.match(/en (\d+), ¿cuántos pulsos suenan en un minuto/))) return +m[1] === num(r);
    if ((m = t.match(/en (\d+), ¿cuántos pulsos suenan en medio minuto/))) return +m[1] / 2 === num(r);
    if ((m = t.match(/en (\d+), ¿cuántos pulsos suenan en un segundo/))) return +m[1] / 60 === num(r);
    if ((m = t.match(/duran (\d+) pulsos con el metrónomo en (\d+)/))) return +m[1] * 60 / +m[2] === num(r);
    if ((m = t.match(/rápido, (\d+) o (\d+)/))) return Math.max(+m[1], +m[2]) === num(r); return 'pregunta desconocida'; },
  '¿El pulso es parejo?': (t, [r]) => { const g = t.split('●').slice(1, -1).map(x => (x.match(/–/g) || []).length); return (g.every(x => x === g[0]) ? 'Parejo' : 'No es parejo') === r; },
  '¿Qué número dices?': (t, [r]) => { const m = t.match(/En (\d)\/4, en el pulso (\d+)/); return (m[2] - 1) % m[1] + 1 === num(r); },
  'La anacrusa': (t, [r]) => { const m = t.match(/Compás de (\d)\/4 que empieza con (\d)/); return m[1] - m[2] === num(r); },
  '¿Qué compás llena?': (t, [r]) => { const P = { negra: 1, blanca: 2, '2 corcheas': 1, '4 corcheas': 2, redonda: 4, 'blanca con puntillo': 3 }; return t.split(' + ').reduce((s, x) => s + P[x], 0) + '/4' === r; },
  'Suma los pulsos': (t, [r]) => t.split(' + ').reduce((s, x) => s + FIG[x], 0) === num(r),
  '¿Cuántas caben?': (t, [r]) => { const m = t.match(/^(.+?)s? en una (.+)$/); return FIG[m[2]] / FIG[m[1].replace(/s$/, '')] === num(r); },
  '¿Cuántas corcheas faltan en 6/8?': (t, [r]) => 6 - t.replace('6/8: ', '').split(' + ').reduce((s, x) => s + 2 * FIG[x], 0) === num(r),
  '¿Llena un compás de 4/4?': (t, [p, sn]) => { const NOM = { negra: 'ta', '2 corcheas': 'ti-ti', 'silencio de negra': 'sh', blanca: 'ta-a', 'blanca con puntillo': 'ta-a-a', redonda: 'ta-a-a-a' };
    const cs = t.includes(',') || NOM[t] ? t.split(', ').map(x => NOM[x]) : t.match(/ta-i ti|ta-a-a-a|ta-a-a|ta-a|ti-ti|ta|sh/g); const s = cs.reduce((a, c) => a + PUL[c], 0); return s === num(p) && (s === 4 ? 'Sí' : 'No') === sn; },
  /* 7-dic-2026 (revisión de los libros con las fuentes): los tres ejercicios nuevos de las lecciones 27, 41 y 45 */
  '¿2ª o 3ª?': (t, [r]) => { const POS = ['línea 1', 'espacio 1', 'línea 2', 'espacio 2', 'línea 3', 'espacio 3', 'línea 4', 'espacio 4', 'línea 5'];
    const [a, b] = t.toLowerCase().split(' → ').map(x => POS.indexOf(x)); return a >= 0 && b >= 0 && (Math.abs(b - a) + 1) + 'ª' === r; },
  /* 15-dic-2026 (libro 5 sin desfase): además de mayor o menor, la tonalidad, como pide el libro */
  '¿Mayor o menor? Di la tonalidad': (t, [r]) => { const ton = t.startsWith('Sin armadura') ? 'Do' : t.startsWith('Fa♯') ? 'Sol' : t.startsWith('Si♭') ? 'Fa' : null;
    const fin = t.match(/termina en (\S+)/)[1], con = (t.match(/con (\S+)$/) || [])[1], may = L.escala(L.nota(ton), L.MAYOR).map(L.nombre), rel = may[5];
    const esperado = fin === may[0] && !con ? may[0] + ' mayor' : fin === rel && con === L.escala(L.nota(rel), L.ARMONICA).map(L.nombre)[6] ? rel + ' menor' : '?'; return esperado === r || ('esperaba ' + esperado); },
  /* 15-dic-2026 (libro 5 sin desfase): los tipos nuevos de las lecciones 41, 42 y 43, con las mismas cuentas del libro */
  'Escribe i – iv – V – i': (t, rs) => L.comprobar('progMenor', t, rs.join(' – ')),
  'De la 6 a la 7 de la armónica': (t, [a, b, st, iv]) => { const e = L.escala(L.nota(t.split(' ')[0]), L.ARMONICA), x = L.intervalo(e[5], e[6]);
    return L.nombre(e[5]) === a && L.nombre(e[6]) === b && x.st === num(st) && x.nombre === iv || ('esperaba ' + L.nombre(e[5]) + ' → ' + L.nombre(e[6]) + ', ' + x.st + ', ' + x.nombre); },
  'Los 6 acordes de la tonalidad': (t, rs) => L.comprobar('seis', t.split(' ')[0], rs.slice(0, 3).join(', ') + '; ' + rs.slice(3).join(', ')),
  'Escribe ii – V – I': (t, rs) => L.comprobar('iiVI', t, rs.join(' – ')),
  '¿Qué nota cambia al pasar a la vecina?': (t, [a, b]) => { const m = t.match(/^De (\S+) mayor a (\S+) mayor$/), ea = L.escala(L.nota(m[1]), L.MAYOR).map(L.nombre), eb = L.escala(L.nota(m[2]), L.MAYOR).map(L.nombre);
    const cambia = ea.filter(n => !eb.includes(n)), nueva = eb.filter(n => !ea.includes(n)), vecinas = [4, 3].some(k => L.nombre(L.escala(L.nota(m[1]), L.MAYOR)[k]) === m[2]);
    return vecinas && cambia.length === 1 && nueva.length === 1 && cambia[0] === a && nueva[0] === b || ('esperaba ' + cambia + ' pasa a ' + nueva); },
  /* 15-dic-2026 («agrega lo que falta»): los tres ejercicios del libro 5 que la hoja no tenía, con las comprobaciones del libro
     (puntoComa, notas:<tónica> y vecinas de comprobar_soluciones.js) */
  '¿Punto final o coma?': (t, [r]) => { if (!t.startsWith('En ')) return L.CHK.puntoComa(t.toLowerCase(), r.toLowerCase()) || ('dice ' + r);
    const m = t.match(/^En (\S+) mayor: (\S+) → (\S+)$/), tipo = ['auténtica', 'semicadencia'].find(x => L.comprobar('cadencia:' + m[1], m[2] + ' → ' + m[3], x));
    return !tipo ? 'no es auténtica ni semicadencia' : L.CHK.puntoComa(tipo === 'auténtica' ? 'cadencia auténtica' : 'semicadencia', r.toLowerCase()) || ('es ' + tipo + ' y dice ' + r); },
  'Las notas de cada acorde': (t, rs) => { const m = t.match(/^(\S+) en (\S+) mayor$/), k = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].indexOf(m[1].toUpperCase());
    const menor = L.gradoDe(L.nota(m[2]), k).endsWith('m');
    return (m[1] === (menor ? m[1].toLowerCase() : m[1].toUpperCase())) && L.comprobar('notas:' + m[2], m[1], rs.join('-')) || ('esperaba otras notas o el romano en ' + (menor ? 'minúscula' : 'mayúscula')); },
  'Las vecinas': (t, [a, b]) => { const m = t.match(/^← (\S+) →$/); return L.CHK.vecinas(m[1], a + ' y ' + b) || ('dice ' + a + ' y ' + b); },
  '¿Qué notas de la escala se quitan?': (t, [r]) => { const quita = t === 'Pentatónica mayor' ? [3, 6] : [1, 5];
    const e = L.escala(L.nota('Do'), t === 'Pentatónica mayor' ? L.MAYOR : L.MENOR).filter((_, k) => !quita.includes(k)).map(L.nombre);
    const sinSemitono = e.every((n, k) => k === 0 || (L.pc(L.nota(n)) - L.pc(L.nota(e[k - 1])) + 12) % 12 >= 2);
    return sinSemitono && r === 'La ' + (quita[0] + 1) + ' y la ' + (quita[1] + 1); },
  '¿El pulso se parte en 2 o en 3?': (t, [r]) => { const [a, b] = t.split('/').map(Number); return ((b === 8 && a % 3 === 0) ? 'En 3' : 'En 2') === r; },
  /* 8-dic-2026: los temas nuevos de los libros (tiempos fuertes, contratiempo, inversión, cadencias, sensible, tresillo y D.C./D.S.) */
  '¿Tiempo fuerte o débil?': (t, [r]) => { const m = t.match(/^(\d)\/4 · pulso (\d)$/); const n = +m[1], p = +m[2]; return p <= n && (p === 1 ? 'Fuerte' : n === 4 && p === 3 ? 'Semifuerte' : 'Débil') === r; },
  '¿Síncopa o contratiempo?': (t, [r], it) => { const D = { corchea: 1, negra: 2, 'negra con puntillo': 3, blanca: 4, 'silencio de corchea': 1 };
    const fs = it.querySelector('div').getAttribute('aria-label').split(', '); let pos = 0, sinc = false, contra = false;
    fs.forEach((f, k) => { const ini = pos; pos += D[f]; if (f.startsWith('silencio') || ini % 2 === 0) return; if (pos > ini + 1) sinc = true; else if (fs[k - 1] === 'silencio de corchea') contra = true; });
    return pos === 4 && (sinc ? 'Síncopa' : contra ? 'Contratiempo' : 'Ninguno') === r; },
  'Invierte el intervalo': (t, [r]) => { const m = t.match(/^(\S+)–(\S+) \((.+)\)$/); return L.intervalo(L.nota(m[1]), L.nota(m[2])).nombre === m[3] && L.CHK.invIntervalo(m[1] + '–' + m[2], m[2] + '–' + m[1] + ': ' + r); },
  '¿Qué cadencia es?': (t, [r]) => { const m = t.match(/^En (\S+) mayor: (\S+) → (\S+)$/); return L.comprobar('cadencia:' + m[1], m[2] + ' → ' + m[3], r.toLowerCase()); },
  '¿Cuál es la sensible?': (t, [r]) => L.CHK.sensible(t, r),
  '¿Cuántos sonidos en cada pulso?': (t, [a, b], it) => { const S = { negra: 1, 'dos corcheas': 2, tresillo: 3, 'cuatro semicorcheas': 4 }; const x = it.querySelector('div').getAttribute('aria-label').split(', ');
    return x.includes('tresillo') && S[x[0]] === num(a) && S[x[1]] === num(b); },
  'Sigue los signos': (t, [r], it) => { const bs = it.querySelector('div').getAttribute('aria-label').split(' · ').map(b => ({ k: +b.match(/\d+/)[0], segno: /^signo/.test(b), coda: /^Coda/.test(b),
      fine: /\(Fine\)/.test(b), alCoda: /\(al Coda\)/.test(b), dc: /\(D\.C\./.test(b), ds: /\(D\.S\./.test(b) }));
    const orden = []; let i = 0, vuelta = false;
    while (i >= 0 && i < bs.length && orden.length < 40) { const b = bs[i]; orden.push(b.k);
      if (vuelta && b.fine) break;
      if (vuelta && b.alCoda) { i = bs.findIndex(x => x.coda); continue; }
      if (!vuelta && (b.dc || b.ds)) { vuelta = true; i = b.dc ? 0 : bs.findIndex(x => x.segno); continue; }
      i++; }
    return orden.join(',') === (String(r).match(/\d+/g) || []).join(',') || ('esperaba ' + orden.join(',')); },
  '¿Paso o salto?': (t, [r]) => { const [a, b] = t.split(' → ').map(x => L.nota(sinOctava(x))); return (Math.abs(b.l - a.l) === 1 ? 'Paso' : 'Salto') === r; },
  'Escribe la forma con letras': (t, [r]) => { const fr = t.split(' · ').map(x => x.replace(/^Frase \d+: /, '')), vistas = []; return fr.map(f => { if (!vistas.includes(f)) vistas.push(f); return 'ABCD'[vistas.indexOf(f)]; }).join('') === r; },
  '¿Dónde está?': (t, [r]) => { const POS = ['línea 1', 'espacio 1', 'línea 2', 'espacio 2', 'línea 3', 'espacio 3', 'línea 4', 'espacio 4', 'línea 5']; let m;
    if ((m = t.match(/más arriba: (.+) o (.+)\?/))) return POS[Math.max(POS.indexOf(m[1]), POS.indexOf(m[2]))] === r.toLowerCase();
    m = t.match(/^(Sube|Baja) un lugar desde (?:la|el) (.+)$/); return POS[POS.indexOf(m[2]) + (m[1] === 'Sube' ? 1 : -1)] === r.toLowerCase(); }
};
const INTERVALOS_LIBRO = { '2ª menor': 1, '2ª mayor': 1, '3ª menor': 1, '3ª mayor': 1, '4ª justa': 1, '5ª justa': 1, '6ª menor': 1, '6ª mayor': 1, '7ª menor': 1, '7ª mayor': 1 };
const mayus = t => t.charAt(0).toUpperCase() + t.slice(1);
/* la escala completa del ítem: los .enunciado de las puntas y las soluciones de los campos del medio */
function escalaDelItem(item, rs) { const r = item.querySelector('.respuestas'); let k = 0; return r.children.filter(c => c.tagName !== 'SPAN' || c.cls().includes('enunciado')).map(c => c.tagName === 'INPUT' ? rs[k++] : c.textContent); }

/* ---------- Recorrido ---------- */
/* los tipos de antes del 7-nov repiten ítems a propósito cuando hay pocas notas (varios()); los nuevos, nunca */
const VIEJOS = /^(Dibuja la nota|Toca donde va la nota|Escribe el nombre|¿Sol o mi?|Las notas de la cuerda|Clave de|Líneas|Notas con|Notas en clave|Lectura rápida|¿Línea o espacio?|¿Sube o baja?|Escribe las sílabas|¿Cuántos pulsos)/;
let octavas = 0, errores = 0, items = 0, campos = 0, verificados = 0;
const tipos = {};
const falla = m => { if (errores++ < 40) console.log('✗ ' + m); };
const LECCIONES = Array.from({ length: 60 }, (_, k) => k + 1).concat(Object.keys(H.PROPIAS_HOJA));
for (const s of LECCIONES) for (const ins of H.PROPIAS_HOJA[s] ? (s === '4-3' ? ['piano', 'violin'] : ['violin']) : ['piano', 'violin']) for (let v = 1; v <= SEMILLAS; v++) {
  let r;
  try { r = H.armar(s, ins, (H.PROPIAS_HOJA[s] ? H.PROPIAS_HOJA[s].semilla : s) * 9973 + v * 131); } catch (e) { falla(`${s} ${ins} v${v}: ${e.stack.split('\n').slice(0, 3).join(' ')}`); continue; }
  if (!r.secciones.length) falla(`${s} ${ins}: sin ejercicios`);
  for (const sec of r.secciones) {
    const titulo = sec.querySelector('h3').children[0].textContent.trim(), its = sec.querySelectorAll('.items > .item');
    const donde = `${s} ${ins} v${v} «${titulo}»`;
    tipos[titulo] = (tipos[titulo] || 0) + 1;
    if (!its.length) falla(donde + ': sin ítems');
    const vistos = new Set();
    for (const it of its) {
      items++;
      const txt = it.textContent.replace(/\s+/g, ' ').trim();
      if (/undefined|NaN|null|\[object/.test(txt)) falla(`${donde}: texto raro «${txt}»`);
      const suyos = r.campos.filter(c => { let a = c.el; while (a) { if (a === it) return true; a = a.parentNode; } return false; });
      if (!suyos.length) falla(`${donde}: ítem sin nada que responder «${txt}»`);
      const firma = txt.replace(/^\d+ /, '') + suyos.map(c => c.solucion).join('|');
      const conDibujo = it.querySelectorAll('div').some(d => !d.cls().length && d.parentNode === it);
      if (vistos.has(firma) && !conDibujo && !VIEJOS.test(titulo)) falla(`${donde}: ítem repetido «${txt}»`);
      vistos.add(firma);
      for (const c of suyos) {
        campos++;
        if (c.dibujo) continue;
        if (c.el.tagName === 'SELECT') { const ops = c.el.children.map(o => o.attrs.value); if (!ops.includes(c.solucion)) falla(`${donde}: la respuesta «${c.solucion}» no está en las opciones`); if (new Set(ops).size !== ops.length) falla(`${donde}: opciones repetidas`); }
        if (c.solucion === '' || c.solucion == null) falla(`${donde}: solución vacía`);
        if (!c.ok(c.muestra)) falla(`${donde}: no acepta su propia respuesta «${c.muestra}» («${txt}»)`);
        if (c.ok('zzz')) falla(`${donde}: acepta cualquier cosa`);
      }
      /* 21-dic-2026: «Do grave» era un error (era Do central); en piano no sale ninguna octava, y en violín una octava mal escrita no vale */
      if (ins === 'piano' && /(Do|Re|Mi|Fa|Sol|La|Si)[♯♭]? (grave|central)\b/.test(txt)) falla(`${donde}: octava en piano «${txt}»`);
      for (const c of suyos) { const m = ins === 'violin' && !c.dibujo && c.el.tagName === 'INPUT' && String(c.solucion).match(/^(\S+) (grave|central|agudo|sobreagudo)$/); if (!m) continue; octavas++;
        if (!c.ok(m[1]) || !c.ok(c.solucion.toLowerCase()) || ['grave', 'central', 'agudo'].some(o => o !== m[2] && c.ok(m[1] + ' ' + o))) falla(`${donde}: la octava no se corrige bien «${c.solucion}»`); }
      const f = VERIF[titulo];
      if (f) {
        const enun = it.querySelector('.enunciado'); const t = enun ? enun.textContent.trim() : '';
        let ok; try { ok = f(t, suyos.map(c => c.muestra), it, suyos); } catch (e) { ok = e.message; }
        verificados++;
        if (ok !== true) falla(`${donde}: la teoría no coincide (${ok}) «${t}» → ${suyos.map(c => c.muestra).join(' | ')}`);
      }
    }
  }
}
console.log(`${(60 * 2 + Object.keys(H.PROPIAS_HOJA).length + 1) * SEMILLAS} hojas, ${items} ítems, ${campos} campos; ${verificados} respuestas recalculadas con teoría; ${octavas} notas de violín con su octava; ${errores} errores.`);
console.log('Tipos de ejercicio:', Object.keys(tipos).length);
process.exit(errores ? 1 : 0);
