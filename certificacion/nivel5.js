/* Certificación de maestros · lecturas del NIVEL 5 (21-nov-2026): «Corregir sin apagar» y las herramientas del nivel.
   Las preguntas que salen de aquí están en Registro_Sprinkloud/maestros/CertBanco5.js: si cambia una lectura, revisarlas.
   Sin citas bíblicas (regla de la dueña). Solo h3, p, ul, ol, li, b, i, kbd, span, div.clave y p.fuente.
   Por instrumento (22-dic-2026): data-ins="piano ambos" / "violin" / … muestra esa etiqueta solo en esas pistas; «ambos» es la lectura de siempre. */
window.CERT_LECTURAS = window.CERT_LECTURAS || {};
window.CERT_LECTURAS[5] = {
  educador: { titulo: 'Corregir sin apagar', minutos: 8, html: `
    <p>Corregir es parte de enseñar. El problema nunca es corregir: es <b>cómo</b>. Una corrección puede dejar al alumno con ganas de intentarlo otra vez, o puede apagarlo. En este nivel aprendes a hacer lo primero.</p>
    <p>Cualquier app le dice al alumno que se equivocó de nota. Lo que ninguna hace es estar a su lado cuando se frustra, mirarlo con cariño y decirle «probemos de otra manera». Eso te toca a ti: ser su compañero, no su juez.</p>
    <div class="clave">Llegar con la cara agria «para que quede claro quién manda» no consigue respeto. Consigue que el alumno se vaya.</div>

    <h3>1. Primero te calmas tú</h3>
    <p>Un niño pequeño todavía no sabe calmarse solo. Toma prestada la calma del adulto que lo acompaña. Un adulto que empieza, nervioso y con vergüenza, hace lo mismo: te mira para saber si lo que pasó es grave.</p>
    <p>Por eso la primera corrección es para ti. Antes de decir nada, una respiración. Y la voz baja, en vez de subirla. El alumno copia tu tono: si tú te aceleras, él se acelera; si tú estás en calma, él puede volver a intentarlo.</p>

    <h3>2. Firmeza amable: cariño y exigencia juntos</h3>
    <p>Hay dos errores opuestos. Uno es exigir sin cariño: la clase se vuelve fría y el alumno obedece con miedo. El otro es dar cariño sin pedir nada: todo está «muy bien», y el alumno no avanza. La investigación sobre crianza de Diana Baumrind encontró que lo que mejor funciona es tener las dos cosas a la vez.</p>
    <p>En una clase se ve así: la misma regla, dicha con cariño y cumplida siempre. Si la clase termina a las cinco, termina a las cinco también para el que llegó tarde, y se lo dices con una sonrisa, no con un reproche.</p>

    <h3>3. Nombra lo que siente y mantén el límite</h3>
    <p>Lucía tiene 7 años. Falla el mismo compás por cuarta vez y golpea <span data-ins="piano ambos">las teclas con rabia.</span><span data-ins="violin">el violín con el arco, con rabia.</span></p>
    <p>Lo que no sirve: «No es para tanto», «así no vas a aprender», o un sermón sobre cuidar <span data-ins="piano ambos">el piano.</span><span data-ins="violin">el violín.</span> En medio del enojo, nadie escucha un sermón.</p>
    <p>Lo que sirve tiene un orden, que John Gottman describió para los papás y vale igual en una clase:</p>
    <ol>
      <li><b>Notas la emoción</b> y la tomas como un momento para acercarte, no como una molestia.</li>
      <li><b>Le pones nombre:</b> «Estás frustrada porque no te sale».</li>
      <li><b>Mantienes el límite:</b> <span data-ins="piano ambos">«Puedes estar enojada; el piano no se golpea».</span><span data-ins="violin">«Puedes estar enojada; el violín no se golpea».</span></li>
      <li><b>Buscas el paso que sigue:</b> «Probemos solo estas dos notas».</li>
    </ol>
    <div class="clave">Todas las emociones se aceptan. No todas las conductas.</div>
    <p>No se trata de hacerlo perfecto cada vez. Se trata de que el alumno aprenda que contigo puede frustrarse sin que pase nada malo.</p>

    <h3>4. Describe lo que hizo, nunca lo que es</h3>
    <p>«Aquí tocaste Fa y va Sol» es una información: el alumno sabe qué cambiar. «Eres distraído» es una etiqueta: no le dice qué hacer, y con el tiempo se la cree. Las etiquetas se vuelven identidad, también las que parecen suaves, como «es tímida» o «le falta oído».</p>
    <p>Cuando el alumno se etiqueta solo («soy malo para esto»), no lo contradigas con otra etiqueta («no, eres muy bueno»). Dale un hecho: «La semana pasada no te salía la primera línea y hoy sí».</p>

    <h3>5. En privado, sin avergonzar y sin comparar</h3>
    <p>La vergüenza es lo que más rápido apaga a un alumno. En una clase grupal, el error de uno no se corrige delante de todos: sigues la clase y lo ves aparte, con cariño. Tampoco se compara: ni con el compañero, ni con el hermano, ni con «los otros niños de tu edad». A cada alumno se lo compara solo con él mismo hace un mes.</p>

    <h3>6. Espera sin rescatar</h3>
    <p>Don Ernesto tiene 58 años y siempre quiso tocar <span data-ins="piano ambos">el piano. Lleva un minuto buscando una nota en el teclado.</span><span data-ins="violin">el violín. Lleva un minuto buscando una nota en el mástil.</span> Tú sabes cuál es. Las ganas de decírsela son enormes.</p>
    <p>Los maestros japoneses de preescolar tienen una palabra para lo que toca hacer ahí: <i>mimamoru</i>, observar de cerca y esperar. No es abandonar al alumno; es estar atento y aguantar las ganas de intervenir. Akiko Hayashi y Joseph Tobin, que estudiaron a esos maestros, cuentan que mirar y esperar les exige más paciencia que intervenir.</p>
    <p>Cuenta hasta 10 antes de ayudar. Si Don Ernesto encuentra la nota solo, sonríe, y ese es su pequeño triunfo del día: para un adulto que empieza algo que de pequeño no pudo, cada avance se siente así. Si le dices cuál es, el triunfo es tuyo. Y cuando lo logre, díselo con detalle: <span data-ins="piano ambos">«La encontraste tú solo: contaste desde el Do».</span><span data-ins="violin">«La encontraste tú solo: contaste desde la cuerda al aire».</span></p>
    <p>Lo mismo con el error que el alumno no notó. Si Camila usó un dedo equivocado en la escala, déjala terminar y pregúntale: «¿Qué dedo usaste en el Fa?». Que lo descubra ella enseña más que decírselo tú.</p>

    <h3>7. Las tres preguntas de un buen comentario</h3>
    <p>John Hattie y Helen Timperley revisaron qué comentarios ayudan de verdad a aprender. Los que sirven responden tres preguntas:</p>
    <ul>
      <li><b>¿Adónde vamos?</b> La meta de hoy: «Queremos el pulso parejo».</li>
      <li><b>¿Cómo vas?</b> Lo que ya tiene: «La primera línea ya te sale».</li>
      <li><b>¿Qué sigue?</b> Un solo paso: «Ahora, solo el compás 5».</li>
    </ul>
    <p>Fíjate en lo que falta ahí: la lista de todos los errores. Un alumno no puede arreglar cinco cosas a la vez. Elige una, la que más importa hoy, y deja las otras para después. El elogio a la persona («qué talentoso») anima un momento, pero es el que menos enseña.</p>

    <h3>8. Instrucciones cortas y en positivo</h3>
    <p>Un niño pequeño entiende mejor lo que tiene que hacer que lo que tiene que dejar de hacer. «Los pies van en el piso» funciona; «no te muevas tanto» lo deja sin saber qué hacer con el cuerpo. Una instrucción a la vez, corta, dicha una sola vez y con voz tranquila.</p>

    <h3>9. La regla del club: se resuelve antes de la clase siguiente</h3>
    <div class="clave">Un problema, un malentendido o una dificultad no espera dos o tres clases. Se identifica hoy y se llega a la clase siguiente con todo resuelto y con ánimo nuevo.</div>
    <p>Si hoy la alumna terminó callada y sin ganas, no esperes a ver si se repite. Al cerrar la clase, anota en su cuaderno qué le costó y qué vas a cambiar: otra explicación, la partitura más sencilla, otra canción.</p>
    <p>Con la familia es igual. Si una mamá escribe molesta porque entendió mal un cambio de horario, se aclara hoy mismo, con amabilidad. Un malentendido que se deja pasar crece solo, y el que lo paga es el alumno, que llega a la clase siguiente sintiendo que algo anda mal.</p>

    <h3>Cómo sí y cómo no</h3>
    <ul>
      <li><b>Sí:</b> respirar y bajar la voz. <b>No:</b> hablar más fuerte para que «entienda».</li>
      <li><b>Sí:</b> «Estás frustrado porque no te sale». <b>No:</b> «No es para tanto».</li>
      <li><b>Sí:</b> «Aquí va Sol». <b>No:</b> «Siempre te pasa lo mismo».</li>
      <li><b>Sí:</b> corregir aparte. <b>No:</b> corregir delante del grupo o comparar con otro.</li>
      <li><b>Sí:</b> contar hasta 10 antes de ayudar. <b>No:</b> tocarle tú la nota para ir más rápido.</li>
      <li><b>Sí:</b> un solo paso para hoy. <b>No:</b> la lista completa de errores.</li>
      <li><b>Sí:</b> «Los dedos redonditos». <b>No:</b> «No pongas los dedos así».</li>
      <li><b>Sí:</b> resolverlo antes de la próxima clase. <b>No:</b> esperar a ver si mejora.</li>
    </ul>

    <p class="fuente">Diana Baumrind, estilos de crianza. John Gottman, «Raising an Emotionally Intelligent Child» (1997). Akiko Hayashi y Joseph Tobin, «Teaching Embodied» (2015). John Hattie y Helen Timperley, «The Power of Feedback» (2007).</p>` },

  herramientas: { titulo: 'El seguimiento de tus alumnos, el círculo de quintas y el entrenador de oído', minutos: 4, html: `
    <p>Corregir bien empieza por saber cómo va cada alumno <b>entre</b> clase y clase. Tu panel te lo dice sin que tengas que preguntar.</p>

    <h3>Cómo va cada alumno en la app</h3>
    <p>En «Mis alumnos», y en la ficha de cada uno, el panel muestra su estado en la app del bosque. Son seis:</p>
    <ul>
      <li><b>No ha entrado a la app:</b> nunca entró, o entró pero nunca practicó.</li>
      <li><b>Sin practicar:</b> lleva más de 7 días sin practicar.</li>
      <li><b>Practica poco:</b> su última práctica fue hace 3 a 7 días.</li>
      <li><b>Empezó a practicar:</b> lleva menos de 6 días de práctica y todavía no pasa una lección.</li>
      <li><b>Practica y avanza:</b> practicó en los últimos 2 días y pasó una lección en los últimos 21.</li>
      <li><b>Practica, pero no avanza:</b> practica seguido, pero no pasa de lección.</li>
    </ul>

    <h3>Qué haces con cada estado</h3>
    <ol>
      <li><b>No ha entrado:</b> en la próxima clase abran la app juntos y hagan la primera práctica ahí mismo. Muchas veces solo falta ese primer paso.</li>
      <li><b>Sin practicar o practica poco:</b> no lo regañes. Pregúntale qué pasó y acuerden una meta pequeña, por ejemplo practicar dos días antes de la clase.</li>
      <li><b>Empezó a practicar:</b> está arrancando. Celébralo y dile exactamente qué hizo bien.</li>
      <li><b>Practica y avanza:</b> va bien. Reconóceselo y sigue.</li>
      <li><b>Practica, pero no avanza:</b> es el que más te necesita. Se esfuerza y algo no le está saliendo. Mira en qué lección está, repasa ese tema con él en clase, de otra manera, y no esperes dos o tres clases para hacerlo.</li>
    </ol>
    <div class="clave">El estado no es para juzgar al alumno. Es para saber, antes de la clase, qué necesita de ti.</div>

    <h3>El cuaderno</h3>
    <p>En la ficha de cada alumno está su cuaderno. Guarda tres cosas:</p>
    <ul>
      <li><b>La canción en la que trabaja.</b></li>
      <li><b>Lo que trabaja en el instrumento</b><span data-ins="violin ambos"> (por ejemplo, cuerdas sueltas, notas o vibrato).</span><span data-ins="piano">.</span></li>
      <li><b>Tus notas con fecha.</b></li>
    </ul>
    <p>La canción y lo del instrumento se quedan guardados hasta que tú los cambies. Las notas con fecha son tu memoria: ahí escribes, al terminar una clase difícil, qué le costó y qué vas a cambiar para la siguiente.</p>

    <h3>El mensaje de tarea</h3>
    <p>En la ficha también está el mensaje de tarea para WhatsApp. Tú escribes solo la tarea que dejas, y el panel arma el mensaje para el alumno. Una tarea, concreta y pequeña.</p>
    <p>En el sistema <b>no existe ningún reporte para la familia</b>: se quitó. Si necesitas hablar con una mamá o un papá, le escribes directamente, hoy, y con amabilidad.</p>

    <h3>La app del círculo de quintas</h3>
    <p>Acompaña la lección 5 de este libro. Es un círculo que se toca: afuera están las 12 tonalidades mayores y adentro, las 12 menores. Tiene cuatro ejercicios:</p>
    <ul>
      <li><b>¿Dónde va?:</b> ubicar una tonalidad en el círculo.</li>
      <li><b>Vecinas:</b> encontrar el IV y el V.</li>
      <li><b>Relativa menor.</b></li>
      <li><b>Los 6 acordes</b> de una tonalidad.</li>
    </ul>

    <h3>El entrenador de oído</h3>
    <p>Sirve para el «minuto de oído» de la clase: compartes su pestaña con sonido y responden juntos. <span data-ins="piano ambos">Después de cada respuesta, un teclado muestra qué notas sonaron, con su nombre, y un marcador lleva los aciertos, los intentos y la racha.</span><span data-ins="violin">Después de cada respuesta, un marcador lleva los aciertos, los intentos y la racha.</span> Sus ejercicios:</p>
    <ul>
      <li><b>¿Sube o baja?</b></li>
      <li><b>Intervalos,</b> por niveles.</li>
      <li><b>¿Mayor o menor?</b></li>
      <li><b>Las 4 triadas.</b></li>
      <li><b>¿Tensión o reposo?:</b> suena una progresión y se dice si termina en I (reposo) o en V (tensión).</li>
      <li><b>Progresiones:</b> primero suena la casa y después hay que reconocer el I, el IV, el V o el vi.</li>
      <li><b>Reposo en menor.</b></li>
      <li><b>Dictado melódico:</b> suenan 4 notas desde Do y se elige la melodía entre 4 que cambian una sola nota.</li>
    </ul>
    <p>En el libro 5 lo usan las lecciones 1 a 4 y la 9.</p>

    <h3>Tus dos entregas de este nivel</h3>
    <ol>
      <li><b>Un caso escrito:</b> hubo un malentendido con un alumno o con su mamá. Cuenta cómo llegas a la clase siguiente con todo resuelto.</li>
      <li><b>Un caso escrito:</b> mira el estado de tus alumnos en el panel, elige uno que practica pero no avanza y escribe tu plan para él.</li>
    </ol>` }
};
