/* Certificación de maestros · ANEXO OPCIONAL: MuseScore Studio (8-dic-2026).
   La dueña decidió el 7 y el 8-dic que el maestro no edita partituras: el club las prepara por etapa en su cuenta de
   musescore.com (públicas) y, si una canción no está, el maestro la anota en «Canciones en espera» de su panel. Lo de
   MuseScore que estaba en las lecturas de herramientas de los niveles 1 a 4 se juntó aquí, para quien quiera aprenderlo.
   No tiene prueba ni entregas: ninguna pregunta de los bancos (Registro_Sprinkloud/maestros/CertBancoN.js) sale de aquí.
   Lo abre certificacion.html (vista «anexo»), desde el inicio de cada nivel y debajo de las lecturas de herramientas que
   lo nombran. Solo etiquetas que admite pruebas/revisar_banco.js: h3, p, ul, ol, li, b, i, kbd, div, br. */
window.CERT_ANEXO = { titulo: 'Anexo opcional: editar partituras en MuseScore Studio', minutos: 4, html: `
    <p>Este anexo no tiene prueba ni entregas. Las partituras de tus clases te las da el club, listas y por etapa. Lo que sigue es para quien quiera aprender a editar una partitura en su computadora, con MuseScore Studio 4, que es gratis.</p>
    <h3>Los nombres de las notas, como los escribe el club</h3>
    <p>En las partituras del club, el nombre de cada nota va escrito arriba, en una línea pareja: «Sol», «Fa♯». Se lee mejor que el nombre dentro de la cabeza de la nota.</p>
    <ol>
      <li>Haz clic en la primera nota y presiona <kbd>Ctrl + L</kbd> (en Mac, <kbd>Cmd + L</kbd>). Aparece un cursor para escribir texto junto a la nota.</li>
      <li>Escribe su nombre y presiona la <kbd>barra espaciadora</kbd>: el cursor salta a la nota siguiente.</li>
      <li>Al terminar, presiona <kbd>Esc</kbd>.</li>
      <li>Para que los nombres vayan arriba, haz clic derecho en uno, elige <kbd>Seleccionar → Elementos similares</kbd> (<i>Select → Similar</i>) y, en <kbd>Propiedades</kbd>, pon la ubicación arriba (<i>Placement: Above</i>).</li>
    </ol>
    <h3>Quitar y poner notas</h3>
    <p><b>Para quitar notas:</b></p>
    <ol>
      <li>Haz clic en la nota que sobra.</li>
      <li>Aprieta <kbd>Supr</kbd> (<i>Del</i>). La nota se borra y en su lugar queda un silencio.</li>
      <li>Para quitar un pedazo entero, haz clic en su primera nota y después <kbd>Mayús</kbd> + clic en la última: queda seleccionado todo el tramo. Con <kbd>Supr</kbd>, todo ese tramo se vuelve silencio.</li>
      <li>Si quieres que esos compases desaparezcan, usa <kbd>Herramientas → Eliminar el rango seleccionado</kbd> (<i>Tools → Remove selected range</i>), o <kbd>Ctrl</kbd> + <kbd>Supr</kbd>.</li>
    </ol>
    <p><b>Para poner notas:</b></p>
    <ol>
      <li>Haz clic donde quieres escribir y aprieta la tecla <kbd>N</kbd>, o toca el lápiz de la barra de arriba. Entraste al modo de introducción de notas (<i>note input</i>).</li>
      <li>Elige la duración con un número: <kbd>4</kbd> es corchea, <kbd>5</kbd> es negra y <kbd>6</kbd> es blanca.</li>
      <li>Escribe la nota con su letra: <kbd>C</kbd> es do, <kbd>D</kbd> re, <kbd>E</kbd> mi, <kbd>F</kbd> fa, <kbd>G</kbd> sol, <kbd>A</kbd> la y <kbd>B</kbd> si.</li>
      <li>Para un silencio, aprieta <kbd>0</kbd> después de elegir la duración.</li>
      <li>Para salir del modo, aprieta <kbd>N</kbd> otra vez o <kbd>Esc</kbd>.</li>
    </ol>
    <h3>Cambiar de tonalidad</h3>
    <ol>
      <li>Abre la partitura. Si no seleccionas nada, se transporta completa.</li>
      <li>Ve a <kbd>Herramientas → Transportar…</kbd> (<i>Tools → Transpose…</i>).</li>
      <li>Elige <kbd>Transportar cromáticamente</kbd> (<i>Transpose Chromatically</i>) y, dentro, <kbd>A la tonalidad</kbd> (<i>To key</i>).</li>
      <li>Elige la tonalidad nueva. Con <kbd>Más cercano</kbd> (<i>Closest</i>) el programa decide si sube o baja; con <kbd>Arriba</kbd> o <kbd>Abajo</kbd> lo decides tú.</li>
      <li>Deja marcadas las casillas que transportan las armaduras y los símbolos de acorde, y toca <kbd>Aceptar</kbd>.</li>
    </ol>
    <p>Después revisa que ninguna nota quede fuera de lo que se puede tocar (en el violín, nada por debajo del sol grave) y que suene bien al reproducirla.</p>
    <h3>Escribir los acordes sobre la melodía</h3>
    <ol>
      <li>Haz clic en la nota donde empieza el acorde.</li>
      <li>Presiona <kbd>Ctrl + K</kbd> (en Mac, <kbd>Cmd + K</kbd>). Aparece un cursor encima del pentagrama.</li>
      <li>Escribe el acorde con letras: <kbd>C</kbd>, <kbd>Am</kbd>, <kbd>G7</kbd>. El sostenido se escribe con <kbd>#</kbd> y el bemol con una <kbd>b</kbd> minúscula: <kbd>Bb</kbd> es Si bemol.</li>
      <li>Presiona la <kbd>barra espaciadora</kbd> para saltar al tiempo siguiente y escribe el próximo acorde.</li>
      <li>Para un acorde invertido usa la barra: <kbd>C/E</kbd> es Do con Mi en el bajo.</li>
      <li>Presiona <kbd>Esc</kbd> para terminar.</li>
    </ol>
    <h3>Sacar los archivos</h3>
    <p><kbd>Archivo → Exportar</kbd> (<i>File → Export</i>) y eliges el formato: PDF para imprimir y MP3 para escuchar.</p>
    <p class="fuente">Los pasos salen del manual oficial de MuseScore Studio 4, que está en inglés. Los nombres de los menús en español pueden cambiar un poco según tu versión.</p>` };
