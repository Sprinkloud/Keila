/* Certificación de maestros Sprinkloud · NIVEL 1: Conectar (21-nov-2026).
   Las dos lecturas del nivel. Las preguntas viven en Registro_Sprinkloud/maestros/CertBanco1.js: si cambia un dato de
   aquí, hay que revisar que las preguntas sigan saliendo de este texto (node pruebas/revisar_banco.js 1). */
window.CERT_LECTURAS = window.CERT_LECTURAS || {};
window.CERT_LECTURAS[1] = {
  educador: { titulo: 'La conexión va antes que el contenido', minutos: 17, html: `
    <p>Tú ya eres músico. Pero saber algo y saber enseñarlo son dos cosas distintas. Esta certificación es para lo segundo: convertir a un músico en un educador, a la manera de Sprinkloud.</p>
    <h3>Para qué existe Sprinkloud</h3>
    <p>El club nació con una misión: <b>apoyar a los papás en la educación de sus hijos para esta nueva era, y demostrarle a cada adulto que nunca es tarde para aprender</b>.</p>
    <p>Por eso no vendemos clases de música: enseñamos una forma de educar. La música es la herramienta. Lo que el alumno se lleva de verdad es constancia, saber frustrarse y volver a intentar, y la certeza de que puede aprender lo que se proponga. Música, tecnología y familia: de esas tres cosas está hecho el club.</p>
    <h3>El educador de esta era</h3>
    <p>Hoy hay cientos de videos que enseñan música. Hay cursos grabados, y hay inteligencias artificiales que explican cualquier tema a cualquier hora. Si enseñar fuera solo explicar, ya tendríamos reemplazo.</p>
    <p>Por eso el reto del educador cambió. Ya no es ser el que más sabe: es ser el mejor compañero, el cómplice de su alumno. Una pantalla no nota que hoy llegó triste, ni se alegra con él cuando por fin le sale.</p>
    <div class="clave">La compañía, la calidez y la ternura de un maestro no se pueden reemplazar. Por eso el club enseña en vivo, con un maestro para cada alumno.</div>
    <h3>El orden de lo que importa</h3>
    <p>Para un alumno del club, las cosas van en este orden:</p>
    <ol><li><b>La experiencia:</b> cómo se siente en tu clase.</li><li><b>Tocar canciones.</b></li><li><b>Avanzar en teoría musical.</b></li></ol>
    <p>Un alumno no se queda porque su maestro sea el mejor músico del mundo. Se queda con la persona con la que se siente bien: con quien se ríe, con quien se siente cerca, a quien siente como un amigo.</p>
    <div class="clave">Estamos al servicio de nuestros alumnos. Servir no es obedecer: es poner su aprendizaje y su bienestar primero.</div>
    <h3>El primer maestro</h3>
    <p>En un estudio con 257 niños y jóvenes que estudiaban un instrumento, los que más avanzaron calificaron a su <b>primer maestro</b> más alto en lo personal: lo recordaban amigable y cercano. La exigencia técnica pesó después, con los maestros que vinieron más tarde.</p>
    <p>Para muchos de tus alumnos, ese primer maestro vas a ser tú. Rita Pierson, maestra durante 40 años, lo dijo en una frase: los niños no aprenden de la gente que no les cae bien.</p>
    <h3>Enseña como se aprende a hablar</h3>
    <p>Nadie aprendió su idioma con un libro. Lo aprendió escuchando a quienes lo querían. Shinichi Suzuki llamó a su manera de enseñar el «método de la lengua materna»: la música se aprende como se aprende a hablar, escuchando, imitando y rodeado del cariño de los papás. El ambiente enseña. Así enseñamos música:</p>
    <ol>
      <li><b>Primero se escucha,</b> y mucho, antes de leer o escribir.</li>
      <li><b>Se imita:</b> haz frente a la cámara lo que quieres que aprenda.</li>
      <li><b>Se repite</b> sin aburrirse, cambiando un poquito cada vez.</li>
      <li><b>Un paso pequeño a la vez,</b> hasta que sale fácil.</li>
      <li><b>Con cariño,</b> y con los papás cerca.</li>
    </ol>
    <p>Con los más pequeños, además, <b>responde a lo que él te muestra</b>: mira lo que mira, ponle nombre («eso es un sol»), espera su turno y recién entonces sigue. Habla con frases cortas, diciendo qué hacer («los dedos redonditos») y no solo qué no hacer.</p>
    <h3>Una clase no es una hora de tocar</h3>
    <p>Es fácil pensar que la mejor clase es la que tiene al alumno tocando todo el tiempo: media hora de ejercicios y después media hora de su canción, una hora seguida con el instrumento. Parece una clase bien aprovechada, pero no lo es, por tres razones:</p>
    <ol>
      <li><b>El cuerpo se cansa.</b> <span data-ins="violin ambos">El violín se sostiene con el brazo izquierdo levantado, y el arco con el derecho. En pocos minutos se tensan el cuello, los hombros y las manos.</span> <span data-ins="piano ambos">En el piano se cansan los antebrazos y la espalda.</span> Un cuerpo cansado toca con tensión, y la tensión que se repite clase tras clase es la puerta de las molestias y las lesiones de los músicos.</li>
      <li><b>La práctica rinde cada vez menos.</b> La atención baja minuto a minuto. Llega un momento en que el alumno sigue repitiendo, pero ya no corrige: está practicando sus errores. Ericsson y sus colegas observaron que incluso los músicos de élite practican en sesiones de alrededor de una hora, con descansos, porque la práctica con atención completa agota.</li>
      <li><b>No queda tiempo para lo demás.</b> Si todo es tocar, no hay tiempo para entender el tema de su libro, para jugar ni para conocer a la persona. Y eso es justamente lo que hace que vuelva.</li>
    </ol>
    <div class="clave">Una clase Sprinkloud alterna un bloque con el instrumento y un bloque sin él. La pausa no es tiempo perdido: es parte del método.</div>
    <h3>El principio del método: escuchar</h3>
    <p>Esto no es una recomendación: es el principio del método Sprinkloud. <b>El alumno escucha todo el tiempo lo que está tocando y lo que va a tocar.</b></p>
    <p>Muchas veces el alumno toca y toca, tan concentrado <span data-ins="piano ambos">en las teclas o en los dedos</span><span data-ins="violin">en los dedos</span> que ya no oye lo que suena. Repite sin saber si se parece a la canción, no nota sus errores y se frustra: siente que trabaja mucho y no avanza.</p>
    <p>Por eso, con el instrumento, el alumno practica un pedazo y se hace una pausa para escuchar cómo tiene que sonar ese pedazo. Puede sonar desde cualquiera de estas fuentes:</p>
    <ul>
      <li>su canción sonando en las partituras del club;</li>
      <li>tú, tocando ese pedazo;</li>
      <li>la grabación original, en YouTube o donde esté.</li>
    </ul>
    <p>Lo mismo se repite durante todo el bloque: escuchar el pedazo, tocarlo, volver a escucharlo y compararlo con lo que tocó. Con cada pausa, su cerebro conecta lo que hacen sus manos con cómo debería sonar. De ahí sale el logro: el día en que lo toca y suena igual que la grabación, lo reconoce él solo.</p>
    <div class="clave">Escuchar no es un descanso entre intentos: es la mitad del trabajo. Un bloque con el instrumento sin pausas para escuchar no es una clase Sprinkloud.</div>
    <p>Es la misma idea del método de la lengua materna que viste arriba: primero se escucha, y mucho. Para que el audio llegue bien por la videollamada, compártelo con el sonido de la pestaña, como explica la lectura de herramientas.</p>
    <h3>La clase por bloques</h3>
    <p>El tiempo con el instrumento se reparte en dos bloques cortos. Entre los dos hay actividades que descansan el cuerpo y trabajan la cabeza: el pizarrón, un juego, el ritmo y la conversación.</p>
    <p><b>Una clase de 60 minutos:</b></p>
    <ol>
      <li><b>Llegada (3 a 5 min).</b> El saludo por su nombre, con una sonrisa, y una pregunta sobre su día o sobre algo que te contó (más abajo, en «Conocer a la persona»).</li>
      <li><b>Instrumento, primer bloque (12 a 15 min).</b> Empieza con algo que ya le sale, para arrancar ganando. Después, el paso nuevo de su canción, con una de las formas de practicar y con pausas para escuchar cada pedazo.</li>
      <li><b>Pizarrón (8 a 10 min).</b> El tema de su libro, explicado con dibujos. El alumno dibuja contigo en su cuaderno.</li>
      <li><b>Juego (5 a 8 min).</b> Lo que acaba de entender, convertido en un juego.</li>
      <li><b>Instrumento, segundo bloque (12 a 15 min).</b> De vuelta a su canción, con otra forma de practicar, y otra vez escuchando antes y después de tocar.</li>
      <li><b>Ritmo (5 a 7 min).</b> Ritmos para palmear o un dictado rítmico.</li>
      <li><b>Cierre (3 a 5 min).</b> Una cosa concreta que hoy logró y una sola meta pequeña para la semana.</li>
    </ol>
    <p><b>Una clase de 30 minutos:</b></p>
    <ol>
      <li><b>Llegada (2 min).</b></li>
      <li><b>Instrumento, primer bloque (8 a 10 min).</b></li>
      <li><b>Pizarrón y juego (8 a 10 min).</b> Una explicación corta y un juego de 3 o 4 minutos. Una clase sí y otra no, el juego es de ritmo: palmear o un dictado rítmico.</li>
      <li><b>Instrumento, segundo bloque (6 a 8 min).</b></li>
      <li><b>Cierre (2 min).</b></li>
    </ol>
    <p>Cerca de la mitad de la clase es con el instrumento, y casi todo ese tiempo es para su canción, porque tocar canciones es lo segundo más importante, después de la experiencia. Se toca en dos bloques, con la cabeza fresca. Ningún bloque de tocar pasa de 15 minutos seguidos en una clase de 60, ni de 10 en una de 30.</p>
    <p>Los minutos son una guía, no un reloj. Si el alumno se cansa o se frustra, el bloque se corta antes. Y si algo está saliendo muy bien, se cierra en lo alto, cuando todavía quiere más.</p>
    <p data-ins="violin ambos"><b>La clase no se va en afinar.</b> Si se fue toda la clase en afinar el violín, el alumno no tocó. Se afina rápido, o antes de la clase.</p>
    <p>Al terminar te toca un minuto a ti: anotas en su cuaderno qué trabajaron, lo que te contó de su vida y qué vas a preparar para la próxima clase.</p>
    <h3>Las formas de practicar: la misma canción, de varias maneras</h3>
    <p>Repetir la canción entera de principio a fin, una vez tras otra, es la forma menos eficiente de practicar: se repiten los mismos errores y el alumno se frustra. Cada forma de practicar aísla una sola dificultad, para que el alumno la resuelva y sienta un logro. Y en todas, primero se escucha el pedazo y después se toca.</p>
    <p data-ins="piano ambos"><b>En el piano:</b></p>
    <ol data-ins="piano ambos">
      <li><b>La mano derecha sola:</b> la melodía, con sus notas y su ritmo.</li>
      <li><b>La mano izquierda sola:</b> el acompañamiento.</li>
      <li><b>Las manos juntas, con la izquierda en una sola nota.</b> En vez de todas sus notas, la izquierda repite la primera nota de cada acorde, en el ritmo del acompañamiento. Si el acompañamiento es do-mi-sol, fa-la-do, el alumno toca do-do-do, fa-fa-fa. Así su atención está en una sola cosa: caer a tiempo con las dos manos.</li>
      <li><b>Las manos juntas, completas.</b> Cuando ya coordina, recién pone las notas reales de la mano izquierda.</li>
    </ol>
    <p data-ins="piano ambos">Una ayuda para ver: en la partitura o en el pizarrón, encierra o une con una línea las notas que suenan a la vez en las dos manos. Así el alumno ve dónde se encuentran las manos antes de tocar.</p>
    <div class="fotos" data-ins="piano ambos"><figure><img src="/certificacion/img/clase-manos-juntas-pedal.webp" alt="Una partitura de piano con las notas de las dos manos que suenan a la vez encerradas en óvalos verdes" width="452" height="335" loading="lazy"><figcaption>Lo que suena a la vez, encerrado.</figcaption></figure><figure><img src="/certificacion/img/clase-manos-juntas-lineas.webp" alt="Una partitura de piano con líneas verdes que unen cada nota de la mano derecha con la nota de la izquierda que suena con ella" width="900" height="581" loading="lazy"><figcaption>Lo que suena a la vez, unido con una línea.</figcaption></figure></div>
    <p data-ins="violin ambos"><b>En el violín:</b></p>
    <ol data-ins="violin ambos">
      <li><b>La escala en pizzicato.</b> Sin arco, pulsando la cuerda con el dedo, el alumno aprende dónde va cada dedo sin pensar todavía en el arco.</li>
      <li><b>La canción en pizzicato,</b> respetando los tiempos. Ya sabe dónde van los dedos; ahora los pone a tiempo.</li>
      <li><b>La canción con arco.</b> Solo cuando la mano izquierda está segura se suma la mano derecha.</li>
    </ol>
    <p><span data-ins="ambos">Es el mismo principio en los dos instrumentos:</span><span data-ins="piano violin">El principio es este:</span> primero una cosa, después la otra y al final las dos juntas. Cada escalón se logra, y el alumno avanza de logro en logro en vez de caer en la frustración.</p>
    <h3>El pizarrón: el alumno dibuja contigo</h3>
    <p>El tema de su libro se explica en el pizarrón de Miro, compartido en la videollamada, y nunca es un monólogo: el alumno participa todo el tiempo.</p>
    <ul>
      <li><b>Él dibuja lo que tú dibujas.</b> Con un cuaderno y un lápiz, copia lo que vas haciendo: el pentagrama, las figuras, un intervalo. Al final te muestra su cuaderno a la cámara. Dibujar obliga a mirar con atención y deja un recuerdo más firme que solo escuchar: es lo que la investigación llama el efecto del dibujo.</li>
      <li><b>Siempre dibujos, nunca dictados.</b> Nada de dictarle tres hojas de definiciones. Una imagen grande y pocas palabras, que él construye contigo.</li>
      <li><b>Pregunta mientras dibujas:</b> «¿dónde pongo la siguiente?», «¿cuánto dura esta?», «¿cuál está más arriba?». Que responda haciendo.</li>
      <li><b>Usa las imágenes de su libro,</b> como la pizza de las figuras, para que el pizarrón y el libro digan lo mismo.</li>
    </ul>
    <div class="fotos"><figure><img src="/certificacion/img/clase-figuras-y-tiempos.webp" alt="Pizarrón con la redonda, la blanca, la negra, las corcheas y las semicorcheas, sus silencios, cuántos tiempos dura cada una y dos pizzas partidas" width="900" height="611" loading="lazy"><figcaption>Las figuras, sus silencios y sus tiempos, con la pizza.</figcaption></figure><figure><img src="/certificacion/img/clase-lineas-y-espacios.webp" alt="Pizarrón con un pentagrama de líneas amarillas y un dibujo pequeño junto a cada nota para recordar su lugar" width="900" height="550" loading="lazy"><figcaption>Las líneas y los espacios, con un dibujo para cada nota.</figcaption></figure><figure><img src="/certificacion/img/clase-armonizacion-do.webp" alt="Pizarrón con los siete acordes de Do mayor apilados sobre cada nota de la escala y sus nombres: C, Dm, Em, F, G, Am, B disminuido y C" width="797" height="543" loading="lazy"><figcaption>Los acordes de Do mayor, uno sobre cada nota.</figcaption></figure></div>
    <h3>Toda explicación termina en un juego</h3>
    <p>Después de explicar, se juega con lo que se acaba de aprender. El juego comprueba que entendió, sin preguntar «¿entendiste?», y lo hace practicar sin que se sienta como práctica.</p>
    <p><b>Un ejemplo, después de las líneas y los espacios:</b> «Ahora que ya sabes las líneas y los espacios, escoge tres stickers de animalitos. Yo pongo notas en el pentagrama y tú me dices su nombre, rápido. Si te demoras o te equivocas, muere un sticker y lo tachas». El alumno va a hacer todo lo posible por salvar a sus animalitos.</p>
    <div class="fotos"><figure><img src="/certificacion/img/clase-juego-stickers.webp" alt="Pizarrón con un pentagrama lleno de notas de colores y, arriba, tres stickers de caritas: dos tachados y uno que se salvó" width="900" height="598" loading="lazy"><figcaption>El juego de los stickers: dos tachados y uno salvado.</figcaption></figure></div>
    <p>Recordar algo a propósito lo fija mucho más que volver a escucharlo. Se llama el efecto de la evocación, y es uno de los hallazgos más sólidos de la psicología del aprendizaje. El juego convierte ese esfuerzo en algo que el alumno quiere hacer.</p>
    <div class="clave">Cualquier explicación se puede convertir en un juego. Si una explicación no se puede convertir en juego, es señal de que hay que plantearla de otra manera.</div>
    <h3>El ritmo, lo que más les gusta</h3>
    <ul>
      <li><b>Ritmos para palmear.</b> Escribe en el pizarrón un ritmo con las figuras que ya conoce (ta, ti-ti, sh) y deja que lo palmee, o que lo toque en una sola nota de su instrumento. Según su nivel, cada ritmo es un poco más difícil que el anterior.</li>
      <li><b>Dictado rítmico.</b> Tú palmeas o tocas un ritmo corto, y él lo escribe con figuras en su cuaderno. Después lo comparan en el pizarrón.</li>
      <li><b>Siempre por turnos:</b> primero tú y después él, nunca a la vez. Es la regla del retraso de la lectura de herramientas.</li>
    </ul>
    <h3>Conocer a la persona, clase a clase</h3>
    <p>Entre juego y juego hay espacio para conversar. Qué deporte practica, de qué le gusta hablar, cómo se llama su mascota, qué hizo el fin de semana. Esos minutos no le quitan tiempo a la música: son los que hacen que quiera volver.</p>
    <p>Anótalo en su cuaderno y pregúntale en la clase siguiente: «¿Cómo está Félix, tu perro?», «¿Jugaste el campeonato del sábado?». Cuando el alumno descubre que te acuerdas de su vida, entiende sin que se lo digas que te importa él, y no solo la música.</p>
    <h3>Tu voz y tu cara también enseñan</h3>
    <p>Una voz neutra y plana apaga la clase, aunque todo lo que digas sea correcto. La voz del educador es cálida y llena de emoción: cambia de volumen, de velocidad y de tono, se sorprende, celebra y hace suspenso. Con los más pequeños, la clase tiene que parecer un cuento: imágenes, personajes y una voz que juega.</p>
    <ul>
      <li><b>Celebra cada logro</b> con una sonrisa, un aplauso y una felicitación concreta.</li>
      <li><b>Sé un poco dramático.</b> «¡Uy, se nos muere el último sticker!», «¡Lo lograste a la primera!». Un educador expresivo hace que la clase sea emocionante.</li>
      <li><b>Nunca la cara seria «para que sepa quién manda».</b> El alumno no aprende mejor con miedo: se aleja, y termina por irse.</li>
      <li><b>Con los adultos también.</b> La dulzura y el carisma no son solo para niños. Un adulto que empieza siente vergüenza; necesita cercanía, confianza y una prueba de que sí puede («esto que te sale hoy no te salía la semana pasada»).</li>
    </ul>
    <p>Los estudios sobre el entusiasmo del maestro lo confirman: con un maestro entusiasta, los alumnos se interesan más por lo que aprenden y se esfuerzan más.</p>
    <h3>Cuando algo sale mal</h3>
    <ul>
      <li><b>Calma ante el error.</b> Si se equivoca tres veces y se frustra, no se repite hasta que salga: se baja la dificultad a un paso que sí le sale hoy.</li>
      <li><b>Corrige diciendo el paso que sigue:</b> «Casi: aquí va sol. Probemos solo esas dos notas», en vez de «No, mal. Otra vez».</li>
      <li><b>Elogia lo que hizo, no lo que es:</b> «Mantuviste el pulso parejo hasta el final» enseña más que «eres un genio».</li>
      <li><b>Si no practicó,</b> lo recibes igual de bien y practican en la clase una meta pequeña. La clase tiene que ser un lugar al que quiere volver.</li>
      <li><b>Si no quiere tocar,</b> mantén la calma, propón un juego corto de música y vuelve a la canción después.</li>
    </ul>
    <h3>Dos reglas del club</h3>
    <div class="clave">1. No esperes dos o tres clases. Un problema, un malentendido o una dificultad se resuelve antes de la clase siguiente, para llegar con todo resuelto y con ánimo nuevo.</div>
    <p>Eso vale para lo que pasa con el alumno y también con su familia: un malentendido por un horario se aclara hoy, con amabilidad.</p>
    <div class="clave">2. Si no avanza con una canción aunque lo intentaste de varias maneras, casi siempre la partitura está sobre su nivel o la canción no significa nada para él.</div>
    <p>Hay que empujar al alumno a ser constante y a terminar lo que empezó. Pero después de intentarlo todo, no arriesgamos perderlo por insistir: se le da la misma canción en una etapa más baja o se cambia la canción. Y si pide una canción de moda, búscala en las partituras del club, en la etapa que le toca.</p>
    <p class="fuente">Davidson, Moore, Sloboda y Howe (1998), sobre los maestros de jóvenes instrumentistas. Rita Pierson, «Every kid needs a champion» (2013). Shinichi Suzuki, «Educados con amor». Centro para el Niño en Desarrollo de Harvard, «servir y devolver». Ericsson, Krampe y Tesch-Römer (1993), sobre la práctica deliberada. Wammes, Meade y Fernandes (2016), el efecto del dibujo. Roediger y Karpicke (2006), el efecto de la evocación. Keller, Hoy, Goetz y Frenzel (2016), sobre el entusiasmo del maestro. La misión, la clase por bloques y sus formas de practicar son del Club musical Sprinkloud; los pizarrones son del club.</p>` },
  herramientas: { titulo: 'Tu aula en línea, tu panel, las partituras y MuseScore', minutos: 9, html: `
    <p>Todas las clases del club son en vivo, por videollamada de Google Meet. Tu aula es una pantalla, y tres cosas deciden si la clase funciona: que el instrumento se oiga, que las manos se vean y que los dos sepan de quién es el turno.</p>
    <h3>El sonido: apaga la cancelación de ruido</h3>
    <p>Meet está hecho para la voz: su <b>cancelación de ruido</b> borra los sonidos que no son voz. Con ella prendida, <span data-ins="ambos">el piano y el violín se cortan o suenan como bajo el agua.</span><span data-ins="piano">el piano se corta o suena como bajo el agua.</span><span data-ins="violin">el violín se corta o suena como bajo el agua.</span></p>
    <ol>
      <li>En la llamada (o antes de entrar), toca <kbd>Más opciones</kbd> (los tres puntos).</li>
      <li>Entra a <kbd>Configuración</kbd> y después a <kbd>Audio</kbd>.</li>
      <li>Apaga <kbd>Cancelación de ruido</kbd>.</li>
    </ol>
    <p>Pídele lo mismo al alumno en la primera clase: es su sonido el que más necesitas oír. Si el interruptor no aparece, no hay nada que apagar.</p>
    <ul>
      <li><b>Usa audífonos.</b> Así tu micrófono no vuelve a meter en la llamada lo que sale de tu parlante.</li>
      <li><b>Entra con «Unirse ahora».</b> Si entras con «Presentar», quedas en un modo sin micrófono ni parlante.</li>
    </ul>
    <h3>La imagen: que se vean las manos</h3>
    <ul>
      <li data-ins="piano ambos"><b>Piano:</b> la cámara de costado, a la altura del teclado, de modo que se vean las dos manos y las teclas.</li>
      <li data-ins="violin ambos"><b>Violín:</b> de frente y un poco de lado, desde la cabeza hasta la cintura: que se vean la mano izquierda, el arco y la postura.</li>
      <li><b>Tú también:</b> el alumno aprende imitando: tiene que ver tus manos igual de bien.</li>
      <li><b>La luz de frente,</b> no detrás: con una ventana a la espalda solo se ve una sombra.</li>
    </ul>
    <p>Un celular apoyado en unos libros alcanza. Pídeselo a la familia con amabilidad y de una en una: hoy la cámara, la próxima clase el sonido.</p>
    <h3>La regla del retraso: no se toca a la vez</h3>
    <p>En toda videollamada el sonido llega un instante tarde: alcanza para que dos personas no puedan tocar a la vez oyéndose. No es tu conexión. Hay tres formas de hacer música juntos igual:</p>
    <ol>
      <li><b>Por turnos:</b> tú tocas y él repite, como un eco. Es la base de casi todo.</li>
      <li><b>Él te sigue:</b> tú tocas o cantas con el pulso firme y él toca contigo desde su casa. Tú lo vas a oír atrasado: no te guíes por lo que oyes, y después pídele que lo toque solo.</li>
      <li><b>Con la canción en su casa:</b> él abre su canción del club y toca encima. Tú miras y escuchas.</li>
    </ol>
    <div class="clave">Cuando en estas lecturas veas «háganlo juntos», en línea quiere decir una de estas tres formas.</div>
    <h3>Mostrar tu pantalla, con sonido</h3>
    <p>Para usar una app del club o poner un audio en la clase:</p>
    <ol>
      <li>Abre la app o la canción del club en una pestaña de Chrome.</li>
      <li>En Meet, toca <kbd>Presentar ahora</kbd> y elige <kbd>Una pestaña</kbd>.</li>
      <li>Revisa que esté prendido <kbd>Compartir también el audio de la pestaña</kbd> y toca <kbd>Compartir</kbd>.</li>
    </ol>
    <p>Si compartes una ventana o toda la pantalla, el sonido puede no ir.</p>
    <p class="fuente">Los pasos de Meet salen de la ayuda oficial de Google; los botones pueden cambiar un poco según la versión.</p>
    <h3>El pizarrón de Miro</h3>
    <p>Es tu pizarrón en la videollamada (<a href="https://miro.com/es/pizarra-virtual/" target="_blank" rel="noopener">ábrelo en miro.com</a>): sirve para explicar un tema con dibujos, imágenes y stickers, como en un pizarrón de verdad. Tiene lápiz para rayar y puedes pegar imágenes. Se muestra compartiendo su pestaña.</p>
    <div class="clave">Para un niño: pocas palabras, imágenes grandes y un solo tema por pizarrón. Un niño entiende por la imagen, no por el párrafo.</div>
    <h3 data-ins="violin ambos">Si enseñas violín: que llegue afinado</h3>
    <p data-ins="violin ambos">El club tiene su propio afinador, en el sitio: <b>sprinkloud.vercel.app/practica/afinador</b>. Mándale el enlace para que afine antes de la clase. El alumno elige la cuerda, y el afinador le dice si tiene que ajustar o aflojar, y si está lejos (se usa la clavija) o cerca (se usa el microafinador). También tiene «Poner las cintas», para marcar dónde van los dedos.</p>
    <p data-ins="violin ambos">Si igual llega desafinado, lo guías con ese mismo afinador en un par de minutos. La clase es para tocar.</p>
    <h3>Tu panel del maestro</h3>
    <ul>
      <li><b>Mis alumnos:</b> de cada uno ves cómo va en la app del bosque. «Sin practicar» quiere decir que lleva más de 7 días sin practicar.</li>
      <li><b>El cuaderno</b> de cada alumno guarda la canción en la que trabaja, lo que trabaja en el instrumento y tus notas con fecha. Arriba tiene el recordatorio «La clase Sprinkloud», con los bloques de su clase.</li>
      <li><b>Su bosque en la clase:</b> en el cuaderno, «Copiar su enlace» te da el enlace de la app de tu alumno. En la clase, él abre su bosque, comparte su pantalla con sonido y practican juntos.</li>
      <li><b>Material Sprinkloud:</b> las apps de teoría, ritmo, oído, piano y violín del sitio, a la mano para usarlas en la clase.</li>
      <li><b>Canciones en espera:</b> si la canción que quiere tu alumno no está en las partituras del club, la anotas y el club la prepara.</li>
      <li><b>Tu certificación:</b> abre esta página.</li>
    </ul>
    <h3>Las partituras del club</h3>
    <p>Sprinkloud tiene sus propias canciones en <a href="https://musescore.com/" target="_blank" rel="noopener">musescore.com</a>, por instrumento y por etapa. Las encuentras en el perfil del club, en <b>Conjuntos</b>: cada conjunto es una <span data-ins="piano ambos">etapa, por ejemplo «Piano · Etapa 2 · Lectura».</span><span data-ins="violin">etapa.</span> Son públicas.</p>
    <p><b>¿La canción no está?</b> Busca otra partitura en musescore.com. Y si solo la encuentras en PDF, o tienes una grabación, MuseScore la convierte en una partitura de MuseScore: se puede editar y suena. Así tu alumno la ve y la escucha en musescore.com, aunque solo hubiera un PDF.</p>
    <h3>MuseScore Studio: lo que más vas a usar</h3>
    <p>Es el editor de partituras para la computadora, gratis: <a href="https://musescore.org/es/download" target="_blank" rel="noopener">descárgalo aquí</a>. Entra con tu cuenta PRO de musescore.com.</p>
    <p><b>Poner el nombre de las notas.</b> Para quien todavía no lee el pentagrama.</p>
    <ol>
      <li>La primera vez, activa el complemento: <kbd>Inicio → Complementos</kbd> (<i>Home → Plugins</i>), elige <kbd>Note Names</kbd> y toca <kbd>Activar</kbd> (<i>Enable</i>).</li>
      <li>Abre la partitura. Si no seleccionas nada, pone los nombres en toda la canción; si seleccionas unos compases, solo en esos.</li>
      <li>Ve a <kbd>Complementos → Note Names</kbd>. El nombre de cada nota aparece arriba del pentagrama, en el idioma de tu MuseScore (en español: Do, Re, Mi).</li>
    </ol>
    <p><b>Cambiar de tonalidad.</b> Para que quede cómoda para tu alumno.</p>
    <ol>
      <li>Abre la partitura. Si no seleccionas nada, se transporta completa.</li>
      <li>Ve a <kbd>Herramientas → Transportar…</kbd> (<i>Tools → Transpose…</i>), elige <kbd>A la tonalidad</kbd> (<i>To key</i>) y la tonalidad nueva.</li>
      <li>Deja marcadas las casillas que transportan las armaduras y los acordes, y toca <kbd>Aceptar</kbd>.</li>
    </ol>
    <p data-ins="violin ambos">Después escúchala: en el violín, ninguna nota por debajo del sol grave.</p><p data-ins="piano">Después escúchala.</p>
    <p><b>Convertir un PDF o un audio en partitura.</b></p>
    <ol>
      <li>Ve a <kbd>Inicio → Partituras → Convertir</kbd> (<i>Home → Scores → Convert</i>), o a <kbd>Archivo → Convertir archivo…</kbd>.</li>
      <li>Elige un PDF, una foto de la partitura o un audio (MP3, WAV), o pega un enlace de YouTube.</li>
      <li>Cuando esté lista, aparece un aviso en la esquina: toca <kbd>Abrir</kbd>. Escúchala y corrige: puede equivocarse en notas o ritmos.</li>
      <li>Para tu alumno: en musescore.com, en esa partitura, toca <kbd>Compartir</kbd> (<i>Share</i>) y mándale el enlace.</li>
    </ol>
    <p>La partitura convertida queda privada en tu cuenta. El enlace de Compartir es secreto: solo la abre quien lo tiene. No la publiques. Convertir audio todavía está en prueba (beta) y funciona mejor con un solo instrumento. Necesitas la versión 4.7.6 o más nueva.</p>
    <p><b>Guardar en PDF y en MP3 para tu alumno.</b></p>
    <ol>
      <li>En MuseScore Studio, ve a <kbd>Archivo → Exportar…</kbd> (<i>File → Export…</i>).</li>
      <li>Elige <b>PDF</b> para leer o imprimir y <b>MP3</b> para escuchar. Toca <kbd>Exportar…</kbd>.</li>
      <li>Mándale los dos archivos por WhatsApp.</li>
    </ol>
    <p>Desde musescore.com, en la partitura, el botón <kbd>Descargar</kbd> (<i>Download</i>) te da el PDF y el MP3.</p>
    <h3>La canción en la clase y en su casa</h3>
    <ol>
      <li>Abre la canción en una pestaña de Chrome.</li>
      <li>Compártela con el sonido de la pestaña, como viste arriba.</li>
      <li>Para que suene más lento, baja el tempo en el menú de los tres puntos.</li>
      <li>Para repetir un pedazo, toca su primer compás y dale play desde ahí.</li>
    </ol>
    <p>Haz sonar cada pedazo antes de que lo toque y otra vez después, para que compare. Al terminar la clase, mándale el enlace de su canción, o su PDF y su MP3: en su casa la escucha las veces que quiera y toca encima.</p>
    <h3 data-ins="violin ambos">Con violín: el violín y su pista</h3>
    <p data-ins="violin ambos">Las canciones de violín del club tienen dos instrumentos: el violín, con la melodía, y un piano que lo acompaña. Primero escuchan los dos juntos. Después, en el mezclador del reproductor, apaga el violín: queda sonando el piano, y tu alumno toca la melodía con esa pista.</p>
    <p>Quitar y poner notas y escribir los acordes están en el anexo opcional, debajo de esta lectura.</p>
    <p class="fuente">Los pasos salen del manual oficial de MuseScore Studio. Los menús en español pueden cambiar un poco según tu versión.</p>
    <h3>Tus dos entregas de este nivel</h3>
    <ol>
      <li>Una captura de MuseScore Studio con una canción y el nombre de cada nota escrito arriba.</li>
      <li>Una captura de tu pizarrón de Miro explicando un tema del libro 1, como para un niño.</li>
    </ol>` }
};
