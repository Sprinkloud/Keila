/* Certificación de maestros · ANEXO OPCIONAL: más funciones de MuseScore Studio (8-dic-2026; cambiado el 19-dic-2026).
   El 19-dic la dueña decidió que el maestro sí usa MuseScore Studio: el nombre de las notas, cambiar de tonalidad y
   convertir un PDF o un audio pasaron a la lectura de herramientas del nivel 1 (nivel1.js), con su entrega. Aquí queda lo
   demás (quitar y poner notas, escribir acordes); guardar en PDF y MP3 también pasó al nivel 1 el mismo día. No tiene prueba ni entregas: ninguna pregunta de los bancos
   (Registro_Sprinkloud/maestros/CertBancoN.js) sale de aquí. Lo abre certificacion.html (vista «anexo»), desde el inicio
   de cada nivel y debajo de las lecturas de herramientas que lo nombran. Solo etiquetas que admite
   pruebas/revisar_banco.js: h3, p, ul, ol, li, b, i, kbd, div, br. */
window.CERT_ANEXO = { titulo: 'Anexo opcional: más funciones de MuseScore Studio', minutos: 3, html: `
    <p>Este anexo no tiene prueba ni entregas. Poner el nombre de las notas, cambiar de tonalidad, convertir un PDF o un audio y guardar en PDF y MP3 están en la lectura de herramientas del nivel 1. Aquí van otras funciones de MuseScore Studio, para quien quiera ir más allá.</p>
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
    <h3>Escribir los acordes sobre la melodía</h3>
    <ol>
      <li>Haz clic en la nota donde empieza el acorde.</li>
      <li>Presiona <kbd>Ctrl + K</kbd> (en Mac, <kbd>Cmd + K</kbd>). Aparece un cursor encima del pentagrama.</li>
      <li>Escribe el acorde con letras: <kbd>C</kbd>, <kbd>Am</kbd>, <kbd>G7</kbd>. El sostenido se escribe con <kbd>#</kbd> y el bemol con una <kbd>b</kbd> minúscula: <kbd>Bb</kbd> es Si bemol.</li>
      <li>Presiona la <kbd>barra espaciadora</kbd> para saltar al tiempo siguiente y escribe el próximo acorde.</li>
      <li>Para un acorde invertido usa la barra: <kbd>C/E</kbd> es Do con Mi en el bajo.</li>
      <li>Presiona <kbd>Esc</kbd> para terminar.</li>
    </ol>
    <p class="fuente">Los pasos salen del manual oficial de MuseScore Studio 4, que está en inglés. Los nombres de los menús en español pueden cambiar un poco según tu versión.</p>` };
