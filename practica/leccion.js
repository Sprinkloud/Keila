/*
 * Sprinkloud · modo lección (lo usan todas las apps de práctica)
 *
 * Cuando el enlace trae ?etapa=E&leccion=L (el mensaje de tareas de la maestra y el reporte de la familia) o el viejo
 * ?semana=N (los libros y los mensajes ya enviados); en las hojas, /etapa-E-leccion-L?modo=leccion o /semana-N?leccion=1:
 * - muestra una tarjeta con la etapa, la lección y el tema de la guía (nunca el número de semana: estresa), la meta, 3 pasos de qué hacer en ESTA app
 *   y para qué sirve la camarita (comprobante.js);
 * - deja la app preparada solo con lo que el alumno ya aprendió hasta esa semana:
 *     piano y violín: el juego de notas solo con esas notas (sin líneas adicionales si todavía no las vio);
 *     ritmo: el compás, las tarjetas de figuras de esa semana y un ritmo de ejemplo listo para dar play;
 * - deja un botón "Etapa E · Lección L · ¿Qué hago?" para volver a ver los pasos.
 * Se carga en el <head> (sin defer) para leer la dirección antes de que la página la reescriba.
 * La guía (tema y meta) es la de Registro_Sprinkloud/Guia.js; si cambia, actualizar GUIA aquí y en hojas.html.
 */
(function () {
  'use strict';
  /* Lecciones de cada etapa de la guía (Registro_Sprinkloud/Guia.js): la semana N es la lección L de la etapa E.
     Desde el 29-oct-2026 son 60: la etapa 3 tiene 13 (la vieja «Más notas» se separó en 4), la 4 suma el orden de los
     sostenidos y de los bemoles y las inversiones, el círculo de quintas pasó a la 5, la 6 ya no tiene «Dos contra tres»
     y la 7 es el libro de los modos griegos. */
  var ETAPAS = [6, 8, 13, 10, 9, 6, 8];
  function semanaDe(e, l) {
    if (!(e >= 1 && e <= ETAPAS.length && l >= 1 && l <= ETAPAS[e - 1])) return 0;
    for (var s = l, i = 0; i < e - 1; i++) s += ETAPAS[i];
    return s;
  }
  var q = new URLSearchParams(location.search);
  var semana = Number(q.get('semana')) || (q.get('etapa') ? semanaDe(Number(q.get('etapa')), Number(q.get('leccion'))) : 0);
  var rutaHoja = location.pathname.match(/\/hojas\/(piano|violin)\/semana-(\d+)/);
  var rutaNueva = location.pathname.match(/\/hojas\/(piano|violin)\/etapa-(\d+)-leccion-(\d+)/);
  var app = (location.pathname.match(/\/practica\/(piano|violin|ritmo|oido|hojas|armaduras|circulo|acordes|modos)/) || [])[1];
  if (!semana && rutaHoja && /[?&]leccion=1/.test(location.search)) semana = Number(rutaHoja[2]);
  if (!semana && rutaNueva && q.get('modo') === 'leccion') semana = semanaDe(Number(rutaNueva[2]), Number(rutaNueva[3]));
  var etapa = 0, leccion = semana;
  while (etapa < ETAPAS.length && leccion > ETAPAS[etapa]) leccion -= ETAPAS[etapa++];
  var NIVEL = 'Etapa ' + (etapa + 1) + ' · Lección ' + leccion;
  /* 16-dic-2026: el libro de violín tiene lecciones propias, así que su lección 3 es la 2 de la guía común. Sus enlaces
     traen &vn=<número en el libro de violín> y la tarjeta dice ese número (el del libro que tiene el alumno). */
  if (Number(q.get('vn')) > 0) NIVEL = 'Etapa ' + (etapa + 1) + ' · Lección ' + Number(q.get('vn'));
  /* 16-dic-2026: lecciones que existen solo en el libro de violín (Libro_Sprinkloud/contenido/violin-lecciones.js).
     El libro las abre con ?vl=E-L (etapa y número de lección en el libro de violín). La dueña: «abrí la lección y no
     tiene ninguna lección, solo aparece la app de violín». */
  var PROPIAS_VIOLIN = {
    /* 16-dic-2026, la dueña: en la lección 1 (el pulso) el botón del violín abre el violín virtual, no la app de ritmo,
       para trabajar el nombre de las cuerdas (su «En el violín»): sale el nombre y toca su cuerda al aire */
    /* 26-dic-2026: la lección 1 del libro de violín es «La postura» (su botón abre el bosque); todas las del libro 1 se
       corrieron un número: el pulso es la 1-2 y la escala de Do la 1-3 */
    '1-2': { tema: 'El pulso · Las 4 cuerdas', meta: 'Decir el nombre de cada cuerda del violín: Sol, Re, La y Mi.',
             especial: { tipo: 'cuerdas' } },
    '1-3': { tema: 'La escala de Do en tu violín', meta: 'Decir en qué cuerda y con qué dedo va cada nota de la escala de Do.',
             especial: { tipo: 'dedos' } },   // 16-dic-2026, la dueña: el alumno no conoce el pentagrama: sale el nombre y toca su círculo (con el número de dedo)
    /* (16-dic-2026: la lección «Sol-mi» salió del libro de violín; su modo '1-6' se quitó. El juego `dedos` sigue aceptando
       `pide: [...]` para pedir solo algunos círculos.) */
    /* 21-dic-2026: la lección del vibrato (libro 3) repasa las lecciones pasadas: leer las notas de primera posición, con los
       sostenidos que ya vio (la dueña). La de la tercera posición (libro 6): sale el nombre y toca su círculo, primero en la
       cuerda Mi y después en las cuatro. Las dos tienen también su hoja (PROPIAS_HOJA en hojas.html). */
    '3-10': { tema: 'El vibrato', meta: 'Explicar cómo se mueve el dedo en el vibrato y repasar las notas y los ritmos de este libro.',
              notas: ['g/3', 'a/3', 'b/3', 'c/4', 'd/4', 'e/4', 'f/4', 'f/4:#', 'g/4', 'a/4', 'b/4', 'c/5', 'c/5:#', 'd/5', 'e/5', 'f/5', 'f/5:#', 'g/5', 'a/5', 'b/5'] },
    '6-6': { tema: 'La tercera posición', meta: 'Decir qué nota da cada dedo en tercera posición.', especial: { tipo: 'tercera' } }
  };
  /* 22-dic-2026: la hoja de aumentados y disminuidos, lección propia del libro 4 de violín y de piano. Sin esto, su tarjeta
     tomaba la lección 3 de la guía (la escala mayor). */
  var AUM = { tema: 'Aumentados y disminuidos', meta: 'Reconocer intervalos aumentados y disminuidos.' };
  var PROPIAS_HOJAS = { violin: { '4-3': AUM }, piano: { '4-3': AUM } };
  var propia = (app === 'violin' || (rutaNueva && rutaNueva[1] === 'violin' && q.get('modo') === 'leccion')) && PROPIAS_VIOLIN[q.get('vl')]
    || (app === 'hojas' && rutaNueva && q.get('modo') === 'leccion' && PROPIAS_HOJAS[rutaNueva[1]][q.get('vl')]);
  if (propia) { semana = 0; NIVEL = 'Etapa ' + q.get('vl').replace('-', ' · Lección '); }
  if (!app || !(propia || (semana >= 1 && semana <= 60))) return;
  /* el instrumento (en las hojas sale de la dirección) y el texto de cada uno: los temas «piano / violín» de la guía */
  var ins = app === 'violin' || (rutaHoja || rutaNueva || [])[1] === 'violin' || q.get('i') === 'violin' ? 'violin' : 'piano';   // &i=violin: los libros de violín lo mandan a las apps comunes (modos)
  function para(t) { var p = String(t).split(' / '); return p.length === 2 && (app === 'piano' || app === 'violin' || rutaHoja || rutaNueva) ? p[ins === 'violin' ? 1 : 0] : t; }

  /* 27-nov-2026: las metas de 1 a 14 (y la 27) dicen lo mismo que el «Lo logré» del libro. 8-dic-2026: ahora las 60 (el
     «Lo logré» en infinitivo; los objetivos de GUIA en hojas.html, el mismo en tercera persona). (La línea de abajo la busca App_Bosque/herramientas/copiar_motores.py: no cambiarla.) */
  /* [tema, meta] de cada semana */
  var GUIA = [null,
    ['El pulso', 'Explicar qué es el pulso, reconocer un pulso parejo y saber qué marca el número del metrónomo.'],
    ['Largo y corto: ta y ti-ti', 'Decir cuántos sonidos y cuántos pulsos tiene un ritmo con ta y ti-ti.'],
    ['El silencio', 'Encontrar el silencio en un ritmo y contar sus sonidos y sus pulsos.'],
    ['Agudo y grave', 'Distinguir agudo y grave y decir si una melodía sube o baja.'],
    ['Sol-mi: primeras notas cantadas', 'Reconocer sol y mi, decir cuál es más aguda y escribir melodías con ellas.'],
    ['Ostinato y conjunto', 'Reconocer un ostinato, decir cuánto dura y continuarlo.'],
    ['El pentagrama', 'Nombrar las líneas y los espacios del pentagrama y decir qué nota está más arriba.'],
    ['Clave de sol: sol, mi, la', 'Nombrar sol, mi y la en clave de sol y decir dónde van.'],
    ['Do-re-mi', 'Ubicar do, re y mi en el pentagrama y distinguir pasos y saltos.'],
    ['La escala de Do', 'Escribir la escala de Do subiendo y bajando y decir qué nota sigue.'],   // 7-nov-2026: también en el violín (do fijo; antes, la escala de Re)
    ['Figuras: redonda, blanca, negra, corchea', 'Decir cuánto dura cada figura y sumar sus pulsos.'],
    ['Compás: 2/4, 3/4 y 4/4', 'Leer los dos números del compás, decir qué tiempo es fuerte y completar compases de 2/4, 3/4 y 4/4.'],
    ['Primera lectura de 4 compases', 'Leer el ritmo y las notas de una melodía de 4 compases.'],
    ['Dictado rítmico', 'Pasar un ritmo de sílabas a figuras y comprobar que llene el compás.'],
    ['El puntillo', 'Calcular cuánto dura una figura con puntillo y completar compases con ella.'],
    ['Semicorcheas: ta-ka-di-mi', 'Decir cuántas semicorcheas caben en cada figura y contar los sonidos de un ritmo.'],
    ['Combinaciones: ta-di-mi y ta-ka-di', 'Nombrar ta di-mi y ta-ka di y comprobar que cada pulso esté completo.'],
    ['Ligadura y síncopa', 'Sumar notas ligadas y distinguir una síncopa de un contratiempo.'],
    ['Coordinación: pulso y ritmo a la vez', 'Explicar la diferencia entre pulso y ritmo y decir en qué pulso empieza cada sonido.'],   // 7-dic-2026: el «Lo logré» del libro (antes, marcar con la mano y decir con la voz: la app no lo puede comprobar)
    ['Clave de fa: líneas / Cuerda Sol', 'Nombrar las 5 líneas de la clave de fa. / Leer las 4 notas de la cuerda Sol en el pentagrama.'],
    ['Clave de fa: espacios / Cuerda Mi', 'Nombrar los 4 espacios de la clave de fa. / Leer las 4 notas de la cuerda Mi en el pentagrama.'],
    ['Líneas adicionales: clave de sol / Líneas adicionales abajo', 'Leer las notas con líneas adicionales en clave de sol. / Leer las notas con líneas adicionales de abajo.'],
    ['Líneas adicionales: clave de fa / Líneas adicionales arriba', 'Leer las notas con líneas adicionales en clave de fa. / Leer las notas con líneas adicionales de arriba.'],
    ['Lectura con todas las notas', 'Leer el ritmo y las notas de una melodía de 8 compases.'],
    ['Las 12 notas: sostenidos, bemoles y becuadro', 'Nombrar las 12 notas con sus dos nombres y saber hasta dónde vale una alteración accidental.'],
    ['Tono y semitono', 'Distinguir tono y semitono y contar los semitonos entre dos notas.'],
    ['Intervalos 1: segundas y terceras', 'Nombrar segundas y terceras, mayores y menores, contando notas y semitonos.'],
    ['Intervalos 2: cuarta, quinta, tritono y octava', 'Nombrar la cuarta, la quinta, el tritono y la octava, y reconocerlos de oído.'],
    ['Intervalos 3: sextas, séptimas, aumentados y disminuidos', 'Nombrar los 12 intervalos, invertirlos y reconocer intervalos aumentados y disminuidos.'],
    ['La escala mayor: fórmula e intervalos', 'Construir una escala mayor con T-T-S-T-T-T-S y medir sus intervalos.'],
    ['Escalas de Sol y Fa mayor y su armadura', 'Escribir las escalas de Sol y Fa mayor y explicar qué dice la armadura.'],
    ['Orden de los sostenidos: ¿en qué tonalidad estoy?', 'Decir el orden de los sostenidos y descubrir la tonalidad mayor de una armadura.'],
    ['Orden de los bemoles', 'Decir el orden de los bemoles y descubrir la tonalidad mayor de una armadura con bemoles.'],
    ['Triadas mayor y menor', 'Armar triadas mayores (4 + 3) y menores (3 + 4) y distinguirlas, también de oído.'],
    ['Triadas aumentada y disminuida', 'Construir las 4 triadas y decir de qué tipo es un acorde.'],
    ['Inversiones de acordes', 'Reconocer un acorde invertido, decir su nombre y qué nota tiene en el bajo.'],
    ['Armonizar la escala mayor', 'Nombrar los 7 acordes de una escala mayor y decir cuáles son mayores, menores y disminuido.'],
    ['Centro tonal y reposo', 'Encontrar la tónica y la dominante, decir dónde hay reposo y nombrar las cadencias, y reconocer el reposo de oído.'],
    ['Progresiones mayores: I, IV, V y vi', 'Escribir progresiones con I, IV, V y vi en Do y en Sol mayor.'],
    ['Las escalas menores: natural, armónica y melódica', 'Escribir las escalas menores natural, armónica y melódica, encontrar la relativa menor y la sensible, y distinguir mayor y menor de oído.'],
    ['Progresiones menores', 'Escribir la progresión i – iv – V – i de una tonalidad menor y decir si una canción está en mayor o en menor.'],   // 15-dic-2026: el «Lo logré» nuevo del libro (la menor armónica es de la 40)
    ['Círculo de quintas: mayores, menores y sus acordes', 'Usar el círculo para ubicar una tonalidad, su armadura, su relativa menor y sus acordes.'],
    ['Escala pentatónica', 'Construir la pentatónica mayor y la menor quitando 2 notas de su escala.'],
    ['Improvisar con la pentatónica', 'Reconocer una pregunta y una respuesta y saber qué notas usar y dónde terminar.'],   // 7-dic-2026: el «Lo logré» del libro
    ['Compás de 6/8', 'Explicar el 6/8, contar sus corcheas, completar compases y reconocer el tresillo.'],
    ['Dictado melódico', 'Escribir una melodía corta a partir de sus pasos y saltos, también de oído.'],
    ['Dinámicas (pp a ff), articulaciones y ligaduras', 'Leer las dinámicas de pp a ff, las articulaciones y los dos tipos de ligadura.'],
    ['Tempo y términos', 'Ordenar los términos de tempo y relacionarlos con el metrónomo.'],
    ['La forma y las repeticiones (AB, ABA, casillas y calderón)', 'Escribir la forma de una canción con letras y seguir repeticiones, casillas, calderón, D.C., D.S., Fine y Coda.'],
    ['Lectura a primera vista y anacrusa', 'Antes de leer una partitura nueva, encontrar su armadura, su compás, sus notas y si tiene anacrusa.'],
    ['Acorde de séptima de dominante', 'Construir el V7 de una tonalidad y decir adónde resuelve.'],
    ['Proyecto: mi primera composición', 'Elegir I, IV o V para acompañar cada compás y revisar que la melodía termine en casa.'],   // 7-dic-2026: el «Lo logré» del libro
    ['¿Qué es un modo?', 'Explicar qué es un modo y escribir el modo jónico desde cualquier nota.'],   // 15-dic-2026: la lección 1 es el jónico desde distintas notas
    ['El modo eólico: la menor natural', 'Escribir el modo eólico y explicar en qué se diferencia del jónico.'],
    ['El modo mixolidio', 'Escribir el modo mixolidio y decir su nota característica.'],
    ['El modo dórico', 'Escribir el modo dórico y decir su nota característica.'],
    ['El modo lidio', 'Escribir el modo lidio y decir su nota característica.'],
    ['El modo frigio', 'Escribir el modo frigio y decir su nota característica.'],
    ['El modo locrio', 'Escribir el modo locrio y explicar por qué suena inestable.'],
    ['Los 7 modos, del más brillante al más oscuro', 'Ordenar los 7 modos por su brillo y decir qué modo es una escala.']
  ];

  /* ---------- Notas del juego (piano y violín): solo las que ya se vieron ---------- */
  var NOMBRE = { c: 'Do', d: 'Re', e: 'Mi', f: 'Fa', g: 'Sol', a: 'La', b: 'Si' };
  function notasPiano(s) {
    var sol = function (ks) { return ks.map(function (k) { return [k, 'treble']; }); };
    var fa = function (ks) { return ks.map(function (k) { return [k, 'bass']; }); };
    if (s <= 7) return sol(['e/4', 'g/4']);
    if (s === 8) return sol(['e/4', 'g/4', 'a/4']);
    if (s === 9) return sol(['c/4', 'd/4', 'e/4', 'g/4', 'a/4']);
    if (s <= 19) return sol(['c/4', 'd/4', 'e/4', 'f/4', 'g/4', 'a/4', 'b/4', 'c/5']);
    /* 20 a 23: solo las notas nuevas de cada lección, para aprenderlas de a poco (pedido de la dueña, 29-oct) */
    if (s === 20) return fa(['g/2', 'b/2', 'd/3', 'f/3', 'a/3']);                                 // clave de fa: líneas
    if (s === 21) return fa(['g/2', 'a/2', 'b/2', 'c/3', 'd/3', 'e/3', 'f/3', 'g/3', 'a/3']);       // + los espacios
    if (s === 22) return sol(['a/3', 'b/3', 'c/4', 'a/5', 'b/5']);                                // clave de sol: líneas adicionales
    if (s === 23) return fa(['f/2', 'b/3', 'c/4', 'd/4', 'e/4']);                                 // clave de fa: líneas adicionales
    /* 25 (Las 12 notas): las teclas negras con sus dos nombres y las blancas de la octava central (7-nov-2026) */
    if (s === 25) return [['c/4'], ['c/4', '#'], ['d/4', 'b'], ['d/4'], ['d/4', '#'], ['e/4', 'b'], ['e/4'], ['f/4'], ['f/4', '#'], ['g/4', 'b'], ['g/4'],
      ['g/4', '#'], ['a/4', 'b'], ['a/4'], ['a/4', '#'], ['b/4', 'b'], ['b/4']].map(function (n) { return [n[0], 'treble', n[1]]; });
    return null;   // desde la semana 24: todas (el modo normal de la app)
  }
  function notasViolin(s) {
    if (propia && propia.notas) return propia.notas;   // 21-dic-2026: lección propia con sus notas (el vibrato)
    if (s <= 7) return ['e/4', 'g/4'];
    if (s === 8) return ['e/4', 'g/4', 'a/4'];
    if (s === 9) return ['c/4', 'd/4', 'e/4', 'g/4', 'a/4'];   // 7-nov-2026: do fijo, como el piano (Do es el dedo 3 de la cuerda Sol)
    if (s <= 19) return ['c/4', 'd/4', 'e/4', 'f/4', 'g/4', 'a/4', 'b/4', 'c/5'];   // la escala de Do (7-nov-2026: el libro pasó a do fijo; antes, la de Re con Fa♯ y Do♯)
    if (s === 20) return ['g/3', 'a/3', 'b/3', 'c/4'];                 // cuerda Sol
    if (s === 21) return ['e/5', 'f/5', 'g/5', 'a/5'];                 // cuerda Mi, con Fa natural (21-dic-2026, como el libro)
    if (s === 22) return ['g/3', 'a/3', 'b/3', 'c/4', 'd/4', 'e/4'];   // líneas adicionales abajo, con las vecinas
    if (s === 23) return ['e/5', 'f/5', 'g/5', 'a/5', 'b/5'];          // líneas adicionales arriba
    /* 25 (Las 12 notas): las cuerdas Re y La con Fa♯ y Do♯ (dedo 2 alto), lo mismo que enseña el recuadro «En el violín»
       del libro. 22-dic-2026 (la dueña): antes pedía todos los sostenidos y bemoles y confundía al alumno. */
    if (s === 25) return ['d/4', 'e/4', 'f/4', 'f/4:#', 'g/4', 'a/4', 'b/4', 'c/5', 'c/5:#', 'd/5'];
    /* 22-dic-2026 (revisión de los 7 libros): desde la 24, las naturales de primera posición (Sol grave a Si agudo, con el
       dedo 4). Antes devolvía null y el violín pedía todas las notas, también ♯ y ♭ que el libro todavía no enseña. */
    if (s >= 24) return ['g/3', 'a/3', 'b/3', 'c/4', 'd/4', 'e/4', 'f/4', 'g/4', 'a/4', 'b/4', 'c/5', 'd/5', 'e/5', 'f/5', 'g/5', 'a/5', 'b/5'];
    return null;
  }

  /* ---------- Intervalos en el piano (29-oct): las lecciones de intervalos se practican en el teclado ---------- */
  var INTERVALOS = { 26: [1, 2], 27: [1, 2, 3, 4], 28: [5, 6, 7, 12], 29: [8, 9, 10, 11] };   // 26: tono y semitono (7-nov)

  /* ---------- Lecciones del piano y del violín que no son «lee esta nota» (7-nov-2026) ----------
     Antes todas abrían el juego de leer notas, y desde la lección 24 con todas las notas: la de la pentatónica decía
     «toca la pentatónica» y pedía una nota suelta (reporte de la dueña). Ahora cada una abre su ejercicio:
     escala: tocar la escala nota por nota (practica/escalas.js); lineaEspacio: ¿línea o espacio?; tono: tono o semitono
     (en el piano es el juego de intervalos con 1 y 2 semitonos); lectura: la lectura hablada (decir las notas en ritmo,
     sin parar), que es lo que piden las lecciones de lectura de melodías. */
  var ESPECIAL = {
    piano: {
      7: { tipo: 'lineaEspacio' },
      13: { tipo: 'lectura' }, 24: { tipo: 'lectura' }, 50: { tipo: 'lectura' },
      30: { tipo: 'escala', escalas: ['mayor:Sol4', 'mayor:Sol4', 'mayor:Re4', 'mayor:Do4', 'mayor:Mi4'] },
      31: { tipo: 'escala', escalas: ['mayor:Sol4', 'mayor:Fa4'] },
      43: { tipo: 'escala', escalas: ['pentaMayor:Do4', 'pentaMayor:Fa♯4', 'pentaMayor:Sol4', 'pentaMenor:La4', 'pentaMenor:Mi4'] },
      /* 7-dic-2026 (revisión de los libros con las fuentes): improvisar con la pentatónica abría el juego de leer una nota
         cualquiera; ahora toca las pentatónicas de la lección (Do mayor y La menor), las notas con las que se improvisa */
      44: { tipo: 'escala', escalas: ['pentaMayor:Do4', 'pentaMenor:La4', 'pentaMayor:Do4'] }
    },
    violin: {
      7: { tipo: 'lineaEspacio' },
      /* 22-dic-2026: tono y semitono solo entre las notas que ya se tocan (naturales de primera posición, y Fa♯ y Do♯ de la 25-26) */
      26: { tipo: 'tono', lugares: ['sol-0', 'sol-2', 'sol-4', 'sol-5', 'sol-7', 're-0', 're-2', 're-3', 're-4', 're-5', 're-7',
        'la-0', 'la-2', 'la-3', 'la-4', 'la-5', 'la-7', 'mi-0', 'mi-1', 'mi-2', 'mi-3', 'mi-5', 'mi-7'] },
      13: { tipo: 'lectura' }, 24: { tipo: 'lectura' }, 50: { tipo: 'lectura' },
      30: { tipo: 'escala', escalas: ['mayor:Sol3', 'mayor:Sol3', 'mayor:Do4'] },   // 22-dic-2026: sin Re ni La mayor (la dueña: solo la de Sol en esta lección)
      31: { tipo: 'escala', escalas: ['mayor:Sol3', 'mayor:Fa4'] },
      43: { tipo: 'escala', escalas: ['pentaMayor:Re4', 'pentaMenor:La4', 'pentaMayor:Sol3', 'pentaMenor:Mi4'] },
      44: { tipo: 'escala', escalas: ['pentaMayor:Do4', 'pentaMenor:La4', 'pentaMayor:Do4'] },   // 22-dic-2026: la lección 44 improvisa en la pentatónica de Do   // 7-dic-2026: como en piano; La menor es la de «En el violín»
      /* 22-dic-2026 (la dueña: «para los acordes… tendrás que usar el violín para pulsar los arpegios, ya que es un libro de violín»).
         Antes, el libro de violín abría la app «Acordes» (pentagrama y teclado). Ahora se toca cada acorde nota por nota, desde
         el bajo, en primera posición y con notas que ya conoce: 36, cualquier acorde de la lección (Do, Fa, Sol, Re mayor;
         La, Re, Mi menor) en estado fundamental, 1ª o 2ª inversión; 37, el acorde de un grado de Do, Sol o Re mayor. */
      36: { tipo: 'escala', acordes: true, boton: 'Empezar a tocar acordes', escalas: [['Mayor', 'Do4'], ['Mayor', 'Fa4'], ['Mayor', 'Sol3'], ['Mayor', 'Re4'], ['Menor', 'La3'], ['Menor', 'Re4'], ['Menor', 'Mi4']]
        .reduce(function (l, x) { return l.concat(['', '1', '2'].map(function (i) { return 'ac' + x[0] + i + ':' + x[1]; })); }, []) },
      37: { tipo: 'escala', acordes: true, grados: true, boton: 'Empezar a tocar acordes', escalas: ['Do4', 'Sol3', 'Re4']
        .reduce(function (l, t) { return l.concat([1, 2, 3, 4, 5, 6, 7].map(function (k) { return 'grado' + k + ':' + t; })); }, []) }
    }
  };
  /* modos: el ejercicio que pide el libro en cada lección (etapa 7) */
  var MODOS_LECCION = { 53: 'falta', 54: 'oido', 55: 'caracteristica', 56: 'oido', 57: 'oido', 58: 'caracteristica', 59: 'oido', 60: 'oido' };

  /* ---------- Ritmo: compás, tarjetas permitidas y un ritmo de ejemplo ---------- */
  var R = {
    1: { compas: '4/4', celdas: ['pan'], ejemplo: ['pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan'], tempo: 80, repetir: true },
    2: { compas: '4/4', celdas: ['pan', 'luna'], ejemplo: ['pan', 'luna', 'pan', 'pan', 'luna', 'luna', 'pan', 'pan'], tempo: 70 },
    3: { compas: '4/4', celdas: ['pan', 'luna', 's4'], ejemplo: ['pan', 'luna', 's4', 'pan', 'luna', 'pan', 's4', 'pan'], tempo: 70 },
    6: { compas: '4/4', celdas: ['pan', 'luna', 's4'], ejemplo: ['pan', 'luna', 'pan', 's4', 'pan', 'luna', 'pan', 's4'], tempo: 70, repetir: true },
    11: { compas: '4/4', celdas: ['pan', 'luna', 's4', 'bla2', 'red'], ejemplo: ['red', 'bla2', 'bla2', 'pan', 'pan', 'pan', 'pan', 'luna', 'luna', 'luna', 'luna'], tempo: 70 },
    12: { compas: '3/4', celdas: ['pan', 'luna', 's4', 'bla2'], ejemplo: ['pan', 'pan', 'pan', 'bla2', 'pan', 'pan', 'luna', 'pan', 'bla2', 's4'], tempo: 80 },
    14: { compas: '4/4', celdas: ['pan', 'luna', 's4', 'bla2'], ejemplo: [], tempo: 70 },
    15: { compas: '3/4', celdas: ['pan', 'luna', 's4', 'bla2', 'bla3', 'lee', 'y'], ejemplo: ['lee', 'y', 'pan', 'pan', 'luna', 'luna', 'bla3'], tempo: 70 },
    16: { compas: '4/4', celdas: ['pan', 'luna', 'choco', 's4', 'bla2'], ejemplo: ['luna', 'choco', 'luna', 'pan', 'choco', 'luna', 'choco', 'pan'], tempo: 60 },
    17: { compas: '4/4', celdas: ['pan', 'luna', 'choco', 'gran', 'cama', 's4', 'bla2'], ejemplo: ['pan', 'gran', 'cama', 'pan', 'cama', 'gran', 'bla2'], tempo: 60 },
    18: { latino: 'Cumbia', tempo: 90, repetir: true },
    19: { compas: '4/4', celdas: ['pan', 'luna', 'choco', 'gran', 'cama', 's4', 'bla2'], ejemplo: ['pan', 'luna', 'gran', 'bla2', 'cama', 'pan', 's4', 'pan'], tempo: 60 },
    44: { compas: '4/4', ejemplo: ['pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan'], tempo: 80, repetir: true },
    /* 7-nov-2026: dinámicas, tempo y forma tienen su propio ritmo de ejemplo y sus pasos */
    47: { compas: '4/4', ejemplo: ['pan', 'pan', 'luna', 'pan', 'pan', 'luna', 'pan', 'bla2'], tempo: 70, repetir: true },
    48: { compas: '4/4', ejemplo: ['pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan', 'pan'], tempo: 60, repetir: true },
    49: { compas: '4/4', ejemplo: ['pan', 'luna', 'pan', 'pan', 'luna', 'luna', 'bla2', 'bla2', 'pan', 'pan', 'luna', 'pan', 'bla2', 'pan', 'luna', 'pan', 'pan', 'luna', 'luna', 'bla2'], tempo: 80 },
    45: { compas: '6/8', ejemplo: ['negp6', 'negp6', 'tres8', 'negp6', 'neg8', 'neg8', 'blap6'], tempo: 50 }
  };
  [4, 5, 7, 8, 9, 10].forEach(function (s) { R[s] = R[3]; });
  R[13] = R[11];
  /* desde la semana 20 (salvo las de arriba): todas las tarjetas, con el ejemplo de corcheas y semicorcheas */
  function ritmoDe(s) { return R[s] || { compas: '4/4', ejemplo: ['luna', 'choco', 'luna', 'pan', 'choco', 'luna', 'choco', 'pan'], tempo: 70 }; }

  /* ---------- Los pasos que se muestran ---------- */
  /* fuera del bloque que copia el bosque (App_Bosque/herramientas/copiar_motores.py): ahí no existen app ni semana */
  /* 14-nov-2026 (la dueña: «las tarjetas están muy largas»): cada paso son dos o tres palabras. La app se entiende sola;
     la tarjeta solo dice qué tocar. */
  if (propia) { GUIA[0] = [propia.tema, propia.meta]; ESPECIAL.violin[0] = propia.especial || null; }   // 16-dic-2026: lección propia del violín
  var especial = (app === 'piano' || app === 'violin') ? ESPECIAL[app][semana] : null;
  var CAMARA = 'Al final, <b>📷</b> y envíala.';
  function pasos() {
    var instrumento = app === 'violin' ? 'en el violín' : 'en el teclado';
    if (especial && especial.tipo === 'cuerdas') return ['Toca <b>Empezar</b>.', 'Toca la <b>cuerda</b> que sale.', 'Junta <b>5 estrellas</b>.'];
    if (especial && (especial.tipo === 'dedos' || especial.tipo === 'tercera')) return ['Toca <b>Empezar</b>.', 'Toca el <b>círculo</b> de la nota.', 'Junta <b>5 estrellas</b>.'];
    if (especial && especial.acordes) return ['Toca <b>Empezar</b>.', 'Toca el <b>acorde</b>, nota por nota.', 'Junta <b>5 estrellas</b>.'];   // 22-dic-2026: 36 y 37 del violín
    if (especial && especial.tipo === 'escala') return ['Toca <b>Empezar</b>.', 'Toca la escala, <b>subiendo</b>.', 'Junta <b>5 estrellas</b>.'];
    if (especial && especial.tipo === 'lineaEspacio') return ['Toca <b>Empezar</b>.', '¿<b>Línea</b> o <b>espacio</b>?', 'Junta <b>5 estrellas</b>.'];
    if (especial && especial.tipo === 'lectura') return ['Toca <b>Empezar</b>.', '<b>Di cada nota</b> a tiempo.', app === 'violin' ? 'Lee <b>sin parar</b>.' : 'Tócala ' + instrumento + '.'];
    if (semana === 26 && (app === 'piano' || app === 'violin')) return ['Toca <b>Empezar</b>.', 'Sube <b>tono o semitono</b>.', 'Junta <b>5 estrellas</b>.'];
    /* 27-nov-2026: los dos pasos del libro (notas → número, semitonos → nombre) */
    if (app === 'piano' && INTERVALOS[semana]) return ['Toca <b>Empezar</b>.', 'Cuenta <b>notas</b> y <b>semitonos</b>.', 'Junta <b>5 estrellas</b>.'];
    if (app === 'piano' || app === 'violin') return ['Toca <b>Empezar</b>.', 'Toca la nota ' + instrumento + '.', 'Junta <b>5 estrellas</b>.'];
    /* 10-nov-2026 (la dueña): en vez de palmear o tocar el pecho, el alumno toca el tambor de la pantalla (en la computadora,
       cualquier tecla): así la app sabe si fue a tiempo. */
    if (app === 'ritmo') {
      if (semana === 1) return ['Toca <b>▶</b>.', '<b>Tambor 🥁</b> en cada pulso.', 'Sigue 30 segundos.'];
      if (semana === 14) return ['Toca <b>Dictado</b>.', 'Escucha y <b>elige</b>.', 'Haz 10 dictados.'];
      if (semana === 18) return ['Toca <b>▶</b>.', '<b>Tambor 🥁</b> en cada nota.', 'Prueba otros <b>ritmos latinos</b>.'];
      if (semana === 48) return ['Toca <b>▶</b>.', 'Cambia el <b>tempo</b>.', '<b>Tambor 🥁</b> en cada pulso.'];
      if (semana === 49) return ['Toca <b>▶</b>: forma <b>ABA</b>.', '<b>Tambor 🥁</b> solo en A.', 'Arma tu <b>ABA</b>.'];
      if (semana === 52) return ['<b>Crea</b> 2 compases.', 'Toca <b>▶</b>.', 'Tócalo en tu instrumento.'];
      if (semana === 44) return ['Toca <b>▶</b>.', '<b>Improvisa</b> con la pentatónica.', 'Termina en la nota casa.'];
      return ['Toca <b>▶</b>.', '<b>Tambor 🥁</b> en cada nota.', '<b>Crea</b> tu ritmo.'];
    }
    if (app === 'armaduras' || app === 'circulo') return ['Elige un <b>ejercicio</b>.', 'Toca tu <b>respuesta</b>.', 'Cambia de ejercicio.'];
    if (app === 'acordes' && semana === 52) return ['Mira la <b>blanca</b>.', 'Elige <b>I, IV o V</b>.', 'Toca <b>Revisar</b>.'];   // 8-dic-2026: acompañar la melodía
    if (app === 'acordes') return ['<b>Escucha</b> el acorde.', 'Elige su <b>nombre</b>.', 'Cambia de ejercicio.'];
    if (app === 'modos') {
      var ej = MODOS_LECCION[semana];
      if (ej === 'falta') return ['Mira el <b>jónico</b>.', '¿Qué <b>nota falta</b>?', 'Toca tu <b>respuesta</b>.'];
      return [ej === 'ver' ? 'Mira la <b>escala</b>.' : ej === 'caracteristica' ? 'Mira el <b>modo</b>.' : 'Toca <b>🔊 Escuchar</b>.', ej === 'caracteristica' ? 'Elige su <b>nota característica</b>.' : '¿<b>Qué modo</b> es?', 'Toca tu <b>respuesta</b>.'];
    }
    if (app === 'oido') return ['Toca el <b>botón grande</b>.', 'Elige tu <b>respuesta</b>.', 'Acierta 10.'];
    return ['<b>Resuelve</b> la hoja.', 'Toca <b>Revisar</b>.', 'Corrige lo <b>rojo</b>.'];
  }
  function queNotas() {
    var lista = app === 'piano' ? notasPiano(semana) : app === 'violin' ? notasViolin(semana) : null;
    if (!lista || (especial && especial.tipo !== 'lectura')) return '';
    /* 21-dic-2026 (la dueña): en violín, con su octava, como el libro y las hojas: «Sol, La y Si graves · Do central» */
    if (app === 'violin') {
      var nomV = function (n) { return NOMBRE[n.charAt(0)] + (/:#/.test(n) ? '♯' : /:b/.test(n) ? '♭' : ''); };
      var OCT = { 3: ['grave', 'graves'], 4: ['central', 'centrales'], 5: ['agudo', 'agudos'] }, octV = function (n) { return Number(n.split('/')[1].charAt(0)); };
      if (lista.length > 12) { var u = lista[lista.length - 1]; return 'Notas de hoy: <b>de ' + nomV(lista[0]) + ' ' + OCT[octV(lista[0])][0] + ' a ' + nomV(u) + ' ' + OCT[octV(u)][0] + '</b>.'; }
      var grupos = [3, 4, 5].map(function (o) {
        var ns = lista.filter(function (n) { return octV(n) === o; }).map(nomV);
        return !ns.length ? '' : ns.length === 1 ? ns[0] + ' ' + OCT[o][0] : ns.slice(0, -1).join(', ') + ' y ' + ns[ns.length - 1] + ' ' + OCT[o][1];
      }).filter(Boolean);
      return 'Notas de hoy: <b>' + grupos.join(' · ') + '</b>.';
    }
    var vistos = [];
    lista.forEach(function (n) {
      var k = (typeof n === 'string' ? n : n[0]).charAt(0), alt = typeof n === 'string' ? (n.split(':')[1] || '') : (n[2] || '');
      var nom = NOMBRE[k] + (alt === '#' ? '♯' : alt === 'b' ? '♭' : '');
      if (vistos.indexOf(nom) < 0) vistos.push(nom);
    });
    return 'Notas de hoy: <b>' + vistos.join(', ') + '</b>.';
  }

  /* ---------- Preparar cada app (se llama cuando la página ya terminó de cargar) ---------- */
  function preparar() {
    try {
      if (especial && especial.tipo !== 'lectura' && typeof prepararLeccion === 'function' && !(app === 'piano' && especial.tipo === 'tono')) { prepararLeccion(especial); return; }
      if (app === 'piano' && INTERVALOS[semana] && typeof seleccionarModo !== 'undefined') {
        if (semana === 26) intervalosTono = true;
        intervalosJuego = INTERVALOS[semana]; seleccionarModo('intervalos');
        var pi = document.getElementById('panel-modos'); if (pi) pi.style.display = 'none';
      }
      if (app === 'piano' && typeof modosJuego !== 'undefined') {
        var p = notasPiano(semana);
        if (p) { modosJuego.leccion = p; seleccionarModo('leccion'); var pm = document.getElementById('panel-modos'); if (pm) pm.style.display = 'none'; }
      }
      if (app === 'violin' && typeof modosJuego !== 'undefined') {
        var v = notasViolin(semana);
        if (v) { modosJuego.leccion = v; seleccionarModo('leccion'); var b = document.querySelector('.btn-modo'); if (b && b.parentElement) b.parentElement.style.display = 'none'; }
      }
      if (app === 'ritmo' && typeof state !== 'undefined') {
        var c = ritmoDe(semana);
        if (c.latino) { setTempo(c.tempo); cargarLatino(LATINOS.findIndex(function (r) { return r.name === c.latino; })); }
        else {
          if (c.compas && c.compas !== state.compas) setCompas(c.compas);
          state.soloCeldas = c.celdas || null;
          var tabs = document.querySelector('.tabs'); if (tabs) tabs.style.display = c.celdas ? 'none' : '';
          state.comp = (c.ejemplo || []).slice();
          setTempo(c.tempo || state.tempo);
          renderPalette(); renderScore();
        }
        state.loop = !!c.repetir;
        var bl = document.getElementById('btn-loop'); if (bl) bl.setAttribute('aria-pressed', state.loop);
      }
      if (app === 'armaduras' && typeof prepararLeccion === 'function') prepararLeccion(semana === 33 ? 'bemoles' : 'sostenidos');
      if (app === 'modos' && typeof prepararLeccion === 'function') prepararLeccion(semana >= 53 ? Math.min(7, semana - 52) : 7, MODOS_LECCION[semana], ins);   // los modos aprendidos y el ejercicio de la lección
      if (app === 'acordes' && typeof prepararLeccion === 'function') prepararLeccion(semana === 37 ? 'grados' : semana === 52 ? 'componer' : 'inversiones');   // 8-dic-2026: 52, acompañar con I, IV y V
      if (app === 'oido') { var m = document.getElementById('modos'); if (m) { m.style.display = 'none'; if (m.nextElementSibling && m.nextElementSibling.classList.contains('desliza')) m.nextElementSibling.style.display = 'none'; } }
    } catch (e) { /* si la app cambió, al menos se muestra la tarjeta */ }
  }
  function empezar() {
    try {
      if (especial && especial.tipo === 'lectura' && typeof abrirLectura === 'function') { abrirLectura(); return; }
      if ((app === 'piano' || app === 'violin') && typeof juegoActivo !== 'undefined' && !juegoActivo) toggleJuego();
    } catch (e) { }
  }

  /* ---------- Tarjeta y botón "¿Qué hago?" ---------- */
  var CSS = '' +
    '.lc{border:0;border-radius:18px;padding:0;width:min(460px,calc(100vw - 24px));max-height:calc(100dvh - 24px);background:var(--surface,#FBF7EE);color:var(--ink,#3A3128);box-shadow:0 20px 60px rgba(0,0,0,.25);font-family:"Nunito Sans",system-ui,sans-serif}' +
    '.lc::backdrop{background:rgba(30,37,33,.55)}' +
    '.lc-in{padding:20px 20px 18px;display:grid;gap:12px}' +
    '.lc-sem{margin:0;font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--gold-ink,#8F6A2A)}' +
    '.lc h2{margin:0;font-family:Fraunces,Georgia,serif;font-size:23px;line-height:1.15;color:var(--pine,#48592F)}' +
    '.lc p{margin:0;font-size:15px;line-height:1.45}' +
    '.lc-meta{color:var(--ink-2,#6D6152)}' +
    '.lc ol{margin:0;padding:0;list-style:none;counter-reset:p;display:grid;gap:9px}' +
    '.lc li{counter-increment:p;position:relative;padding-left:36px;font-size:15px;line-height:1.4}' +
    '.lc li::before{content:counter(p);position:absolute;left:0;top:-1px;width:26px;height:26px;border-radius:50%;background:var(--accent,#647745);color:var(--on-accent,#FBF7EE);font-weight:800;font-size:14px;display:grid;place-items:center}' +
    '.lc li.lc-cam::before{content:"📷";background:var(--gold,#C4923A)}' +
    '.lc b{color:var(--pine,#48592F)}' +
    '.lc button{font:inherit;font-weight:800;border-radius:999px;padding:10px 18px;min-height:46px;cursor:pointer;border:0;background:var(--accent,#647745);color:var(--on-accent,#FBF7EE);width:100%;font-size:16px}' +
    '.lc button:focus-visible,.lc-chip:focus-visible{outline:3px solid var(--gold,#C4923A);outline-offset:2px}' +
    '.lc-chip{position:fixed;left:max(16px,env(safe-area-inset-left));bottom:max(16px,env(safe-area-inset-bottom));z-index:50;font:800 14px "Nunito Sans",system-ui,sans-serif;' +
    'border:1px solid var(--line,#DCCFB5);background:var(--surface,#FBF7EE);color:var(--pine,#48592F);border-radius:999px;padding:10px 16px;min-height:44px;cursor:pointer;box-shadow:0 6px 18px rgba(58,49,40,.18)}' +
    '.lc-chip{white-space:nowrap}.lc-chip.en-fila{position:static;box-shadow:none;padding:8px 14px;flex:0 0 auto}' +
    '@media print{.lc-chip{display:none}}';

  function mostrar(primeraVez) {
    var g = GUIA[semana], dlg = document.querySelector('dialog.lc');
    if (!dlg) {
      var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
      dlg = document.createElement('dialog'); dlg.className = 'lc'; dlg.setAttribute('aria-labelledby', 'lc-titulo');
      document.body.appendChild(dlg);
      dlg.addEventListener('close', function () { if (dlg.dataset.primera === '1') { dlg.dataset.primera = ''; empezar(); } });
    }
    var notas = queNotas();
    dlg.innerHTML = '<div class="lc-in">' +
      '<p class="lc-sem">' + NIVEL + '</p>' +
      '<h2 id="lc-titulo">' + para(g[0]) + '</h2>' +
      '<p class="lc-meta">Tu meta: ' + para(g[1]) + '</p>' +
      (notas ? '<p>' + notas + '</p>' : '') +
      '<ol>' + pasos().map(function (t) { return '<li>' + t + '</li>'; }).join('') + '<li class="lc-cam">' + CAMARA + '</li></ol>' +
      '<form method="dialog"><button type="submit">' + (primeraVez ? 'Empezar' : 'Seguir') + '</button></form></div>';
    dlg.dataset.primera = primeraVez ? '1' : '';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  window.addEventListener('load', function () {
    preparar();
    var chip = document.createElement('button');
    chip.type = 'button'; chip.className = 'lc-chip';
    chip.textContent = NIVEL + ' · ¿Qué hago?';
    /* en la app de ritmo va en la fila de Dictado (abajo flotaría sobre las tarjetas); en las demás, abajo a la izquierda */
    var fila = app === 'ritmo' && document.querySelector('.panel-foot');
    chip.addEventListener('click', function () { mostrar(false); });
    if (fila) { chip.classList.add('en-fila'); chip.textContent = '¿Qué hago?'; fila.insertBefore(chip, fila.firstChild); } else document.body.appendChild(chip);
    mostrar(true);
  });
})();
