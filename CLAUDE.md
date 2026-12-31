# CLAUDE.md: página_Sprinkloud (repo Sprinkloud/Keila)

Sitio web público del Club Musical Sprinkloud, publicado en https://sprinkloud.vercel.app/ (Vercel despliega desde `main`). Es HTML estático, sin build. Desde el 2-nov-2026 la portada es la página de ventas nueva (estilo propio en `sitio/`). **La página anterior** (plantilla "Spectral" de HTML5 UP: portada, metodología, music band, `assets/` y la licencia de la plantilla) **ya no está en el sitio**: se guarda de repuesto en la etiqueta de git `pagina-antigua` (`git checkout pagina-antigua -- <archivo>` para recuperar algo) y sus direcciones (`/antigua`, `/metodologia`, `/musicband`, `/index`) redirigen con 308 a `/`, para que Google sepa adónde apuntar (pedido de la dueña: nada de versiones viejas en Vercel).

**Reglas de la dueña (2-nov-2026):** cada vez que se sube algo a la web se revisa el SEO (ver el paso 3 de `/subir-sprinkloud`), y los enlaces que llevan a otra página se abren en ventana nueva (`target="_blank" rel="noopener"`; los `#` de la misma página no), porque la gente no sabe volver y se estresa.

## Estructura

| Ruta | Qué es |
|---|---|
| `index.html` | **Portada: página de ventas** (2-nov-2026). Ver «Página de ventas» más abajo. |
| `material.html`, `privacidad.html`, `terminos.html`, `trabaja.html`, `404.html`, `bienvenida.html` | Páginas con el estilo nuevo (mismo `sitio/estilo.css`, menú y pie). `404.html` la sirve Vercel sola en cualquier ruta que no existe. `bienvenida.html` («¡Bienvenido al Club musical Sprinkloud!») es para quien ya pagó en PayPhone: botón «Avisar que ya pagué» a WhatsApp con Anita y los 4 pasos que siguen; `noindex` y fuera del sitemap. |
| (22-nov, certificación, publicada) | `certificacion.html` ya no trae lecturas adentro: las 7 están en `certificacion/nivel1.js`…`nivel7.js`. Tiene el programa (`PROGRAMA`, entre marcas `PROGRAMA:INICIO/FIN`; lo comprueba la prueba de Registro_Sprinkloud), que se abre la primera vez (`cert-programa-visto`), los criterios en cada entrega y el certificado con «lo que acredita». Si llega otro enlace (`m` distinto), borra lo guardado de la persona anterior. |
| (8-dic, certificación sin MuseScore, sin subir) | Las partituras del club en musescore.com son públicas y las prepara el club por etapa: las lecturas de herramientas de los niveles 1 a 4, 6 y 7 ya no enseñan MuseScore ni piden PDF ni MP3 (nivel 1: «Las partituras del club, por etapas», la canción en clase y en casa, violín con su pista, «Canciones en espera»; nivel 2: «Las etapas son pasos pequeños», donde se define simplificar = bajar una etapa; nivel 3: la etapa 3; nivel 4: la etapa 4). Lo de MuseScore Studio quedó en `certificacion/anexo-musescore.js` (`window.CERT_ANEXO`), que `certificacion.html` abre en la vista «anexo» desde el inicio de cada nivel y desde las lecturas que lo nombran; no tiene prueba ni entregas ni «Ya la leí». `PROGRAMA` cambió en los niveles 1, 2, 3, 4 y 6. La regla del bosque en las lecturas 2 y 7: 2 prácticas con 70 %, pueden ser el mismo día. Detalle en `Registro_Sprinkloud/CLAUDE.md` («Canciones en espera y certificación sin MuseScore»). |
| (19-dic, revisión de la dueña, sin subir) | Sin «Tu práctica de esta semana» en los 7 niveles («con el cuestionario y actividades basta») ni «La primera clase con un alumno nuevo» en el nivel 1. La lectura de herramientas del nivel 1 («Tu aula en línea, tu panel, las partituras y MuseScore») tiene el panel del maestro actual, las partituras del club en los **Conjuntos** de musescore.com (sin explicar cada etapa) y MuseScore Studio: nombre de las notas (complemento Note Names), cambiar de tonalidad (Herramientas → Transportar) y convertir PDF o audio (beta, versión 4.7.6+, queda privado). El anexo quedó con quitar y poner notas, acordes y sacar archivos. Entregas del nivel 1: captura de MuseScore con los nombres y el pizarrón de Miro. Sin el nombre de la dueña («Cada entrega dice con qué se aprueba», «Lo vamos a revisar»). `PROGRAMA` del nivel 1 al día. Después, el mismo día: la cuenta PRO de musescore.com y «Guardar en PDF y en MP3 para tu alumno» (Archivo → Exportar… o Descargar), que salió del anexo. **Publicado el 19-dic.** Esa noche (publicado el mismo 19-dic): enlaces a Miro (`miro.com/es/pizarra-virtual`), a bajar MuseScore Studio (`musescore.org/es/download`) y a musescore.com, en pestaña nueva y con el color de la página (`.lectura a[href]`); «¿La canción no está?» explica que MuseScore convierte un PDF, una foto o una grabación en una partitura que se edita y suena, y el paso nuevo «Compartir» (enlace secreto de la partitura privada) para que el alumno la vea y la escuche. `revisar_banco.js` acepta `<a>` solo con https, `target="_blank"` y `rel="noopener"`. La lectura quedó en 1498 palabras. |
| `certificacion.html` y `certificacion/nivelN.js` | **Certificación de maestros** (21-nov-2026, publicada): la página donde cada maestro recorre 7 niveles (lee, da la prueba y manda sus entregas) y ve sus 3 certificados. Las lecturas de los niveles 2 a 7 están en `certificacion/nivel2.js` … `nivel7.js`. Se abre desde su panel con su clave (`/certificacion?m=…`); `noindex`, fuera del sitemap, sin píxel de Meta ni Anita. Lo técnico está en `Registro_Sprinkloud/CLAUDE.md` («Certificación de maestros»). Usa `sitio/img/osito-cargando.webp` (copia del bosque: la CSP no deja traer imágenes de GitHub Pages). |
| `sitio/` | Lo del estilo nuevo: `estilo.css`, `app.js` (aparecer al entrar, la escena 3D del hero y **la burbuja de Anita, que se arma aquí para todas las páginas nuevas**), `img/` (capturas de la app, portadas, videos, foto de Keila, `compartir.jpg` 1200×630 para Open Graph) y `vendor/phosphor/`. Siempre con rutas absolutas (`/sitio/...`), para que sirvan en la 404 y en cualquier ruta. |
| `practica/` | Herramientas interactivas, cada una en un solo HTML con su CSS y JS en línea: `practica/piano.html` (piano de 5 octavas y juego de notas en clave de Sol y Fa, con VexFlow 4.2.2), `practica/violin.html`, `practica/ritmo.html`, `practica/hojas.html`, `practica/oido.html` y `practica/partituras.html`. |
| `images/` | Fotos y logos. `logo-sprinkloud.png` (1200×630, fondo blanco) es la imagen para compartir de las páginas que no tienen una propia. |
| `vercel.json` | Rutas limpias, redirecciones de las rutas viejas y encabezados de seguridad (ver "Rutas" y "Seguridad"). |
| `servidor-local.js` | Servidor para probar el sitio como en Vercel. No se publica (`.vercelignore`, igual que este archivo). |
| `app.html`, `sitio/suscribir.js`, `api/paddle.js` | **La suscripción a la app con tarjeta (Paddle)**, 27-dic-2026. Ver «La suscripción a la app con tarjeta» abajo. |
| `api/avisos.js` | **Función de Vercel de los avisos del bosque** (16-dic-2026, publicada en 27b293c; variables puestas por la dueña el mismo día). Ver «Avisos del bosque» abajo. |

## La suscripción a la app con tarjeta: `/app` y Paddle (27-dic-2026, publicado; Paddle sin conectar todavía)
- **El precio queda pendiente** (la dueña, 27-dic: «creo que el precio es demasiado alto, queremos cantidad, eso quedará pendiente fijarlo»). Al cambiarlo: `app.html` (planes, JSON-LD, descripción), `VALOR` en `sitio/suscribir.js`, `index.html`, `terminos.html`, el cajón del club del bosque, `PRECIO_APP` del sistema, los precios de Paddle y los de Google Play.
- **Para qué (la dueña):** «una página donde los usuarios puedan pagar una suscripción mensual con tarjeta, que se les debite mes a mes y cancelen cuando quieran; ingresa al bosque con el correo que nos da… pago de suscripción para cualquier aparato», «unida a nuestra página oficial». Se eligió **Paddle** (vendedor ante el cliente: cobra, factura y paga los impuestos de cada país; la tarjeta nunca pasa por nosotros; aparece como PADDLE.NET). Mismos precios que Play y WhatsApp: 9,99 al mes y 79,99 al año.
- **`app.html` (ruta `/app`):** título «La app El bosque de Sprinkloud: suscripción | Sprinkloud» (56), descripción de 151, canonical, OG/Twitter y JSON-LD (`WebApplication` con 2 `Offer` + migas). Encabezado con el teléfono del camino de lecciones (`app-camino.webp`, solo desde 900 px), «Elige tu plan» (anual destacado «Ahorras 33 %» y mensual; botones `data-plan`), 3 notas de confianza (`.pago-confianza`: el nombre `.confianza` ya lo usa `trabaja.html`), la caja `#listo` que aparece después de pagar, 7 preguntas, `#recuperar` («¿Ya te suscribiste?»: el enlace otra vez al correo) y `#gestionar` («Cancelar o cambiar mi tarjeta»: el portal de Paddle; mientras no esté, WhatsApp). En el sitemap.
- **`sitio/suscribir.js`:** `PADDLE = {entorno, token, precios: {mensual, anual}, portal}`. **Mientras el token y los dos `pri_` estén vacíos, los botones abren WhatsApp** (así la página puede publicarse antes de tener Paddle y sirve para la revisión de Paddle). Lee `#pase=<32 hex>` (lo manda el bosque), lo guarda en la pestaña y lo quita de la barra. Al tocar un plan: inventa un código al azar de 64 hex (`acceso`), abre el pago de Paddle (overlay, en español) con `customData {acceso, pase?}` y avisa `InitiateCheckout` al píxel. Con `checkout.completed`: `Purchase`, cierra y pregunta `webEntrar` al sistema cada 3 s (hasta 40 veces); con la clave abre el bosque `?k=`. Si tarda, dice que el enlace va al correo. Paddle.js se baja al acercarse a los planes. Paddle.js no lleva SRI porque Paddle lo actualiza en la misma dirección.
- **`api/paddle.js` (función de Vercel, 30 s):** los avisos de Paddle. Revisa `Paddle-Signature` (`ts=…;h1=…`, HMAC-SHA256 del secreto sobre `ts:cuerpo`, cuerpo crudo con `config.api.bodyParser = false`, 5 minutos como máximo; acepta dos `h1` mientras Paddle cambia el secreto). Solo `subscription.*`: `resumen()` saca plan (month/year), vence (fin del período; cancelada → `canceled_at`; en pausa → `paused_at`), vigente (`active`, `trialing`, `past_due` con vence futuro) y renueva (`scheduled_change.action !== 'cancel'`). Pide el correo con `GET /customers/{id}` (sandbox-api o api) y llama al sistema (`webActivar`, con `AVISOS_SECRETO`): el código de acceso va solo como huella SHA-256. Error → 500 (Paddle reintenta). Variables: `PADDLE_SECRETO_AVISOS`, `PADDLE_API` (solo leer clientes), `PADDLE_ENTORNO` (`sandbox` o vacío) y `AVISOS_SECRETO`; sin ellas, 503. El servidor está en `Registro_Sprinkloud/CLAUDE.md` («La suscripción en la web con Paddle»).
- **Seguridad (`vercel.json`):** la regla general pasó a `/((?!app$).*)` y `/app` tiene la suya: la CSP suma `cdn.paddle.com` (script, estilos, letras), `*.paddle.com` (imágenes y conexiones) y `frame-src https://buy.paddle.com https://sandbox-buy.paddle.com`; `Permissions-Policy` deja `payment` a Paddle y COOP es `same-origin-allow-popups`. Las demás páginas siguen igual (sin Paddle). **`servidor-local.js`** ahora aplica todas las reglas de encabezados cuya ruta coincide, como Vercel. **Los dominios de Paddle no se pudieron comprobar en su documentación** (sin internet ese día): probar el pago en sandbox antes de abrirlo y mirar la consola por errores de CSP.
- **Otros cambios:** la portada («¿Solo quieres practicar teoría?») lleva a `/app` («Ver la app»); `terminos.html` (27-dic): «Solo la app» se paga en `/app`, y sección nueva «La suscripción de la app en la web» (Paddle como revendedor autorizado, se renueva sola, se cancela en un minuto y sigue hasta el final de lo pagado, **devolución del primer pago dentro de 3 días** (la dueña, 27-dic); «no hay devolución» quedó para los planes con clases); `privacidad.html` (27-dic): qué se recibe de Paddle, Paddle en «Con quién los compartimos» y «cancela primero» antes de borrar la cuenta.
- **Pruebas:** `node pruebas/paddle_test.js` (29: firma buena, otro secreto, cuerpo cambiado, repetido, dos `h1`; los estados de la suscripción; lo que se manda al sistema; 401, 400, 405, 500 y 503). En Chrome (servidor local, el sistema simulado) a 320, 390, 1024×600, 1280×720, 1366×768 y 1920×1080: sin scroll lateral, sin botones chicos, un h1, el pase guardado y quitado de la barra, el formulario de recuperar, el plan abre WhatsApp y la CSP de Paddle solo en `/app`.
- **Lo que hace la dueña en Paddle** (antes de llenar `PADDLE`): crear la cuenta (primero sandbox) y pasar la revisión del sitio (pide `/app`, términos, privacidad y devoluciones); producto «El bosque de Sprinkloud» con los dos precios; link de pago por defecto `https://sprinkloud.vercel.app/app`; destino de avisos `https://sprinkloud.vercel.app/api/paddle` con los eventos `subscription.*`; las 3 variables en Vercel (Sensitive); y darnos el token de cliente, los dos `pri_` y el enlace del portal del cliente.

## «Trabaja con nosotros» con formulario (19-dic-2026, sin subir)
- **Para qué:** el anuncio de Meta «se buscan maestros de piano y violín» (Guatemala) llega aquí. La persona postula en 2 minutos y en la misma pantalla recibe su enlace personal de la certificación (también por correo). La dueña: «el aspirante tiene que sentir confianza, seguridad, no como si entra a una especie de estafa».
- **`trabaja.html`:** hero «Enseña música desde tu casa.» con 3 garantías (gratis; nunca dinero ni datos bancarios; pago por hora en dólares) y «Postular ahora»; a la izquierda «Así es el camino» (4 pasos, fijo en laptop; el 4 es «Entrevista de trabajo», después del nivel 1) y a la derecha el formulario (`#caja-postular`, adonde saltan los botones «Postular»): nombre, apellido, edad, país (Guatemala primero; el código de WhatsApp sale solo), WhatsApp, correo, instrumento (Piano, Violín, Los dos), estudios, experiencia, la trampa `web` para robots y «Acepto…» con enlace a `/privacidad#postulantes`. Después: quiénes somos (el club como empresa, con la foto de una clase `clase-violin-poster.webp` y enlaces reales: el sitio, Instagram y la serie en Amazon; **sin el nombre de la dueña**, que pidió «somos una empresa, no todo gira a mi alrededor»), lo que ofrecemos (pago por hora en dólares, **sin montos**: los leen en la certificación), lo que buscamos y 7 preguntas de confianza. Título «Trabajo de maestro de piano y violín en línea | Sprinkloud» (58), descripción de 143, JSON-LD `JobPosting` (TELECOMMUTE, Guatemala). **Sin Anita** (`body.sin-anita`): es la asistente de ventas y su botón tapaba el formulario.
- **Código del WhatsApp que se puede cambiar (19-dic, noche, publicado; la dueña: «solo está el código de país de Ecuador, y queremos maestros de otros países»):** el código ya cambiaba con el país, pero se veía como un cuadro gris fijo. Ahora es un selector (`#codigo`, invisible encima del cuadro «+502 ⌄», `.con-prefijo .codigo`): se pone solo al elegir el país y se puede cambiar (alguien de Guatemala con WhatsApp de México); la lista dice «Guatemala +502», el cuadro solo «+502»; «Otro» = escribe el número completo. Se manda `codigo` (los dígitos) y el servidor lo usa si está en su lista. El campo WhatsApp es un `div.campo` con `<label for="whatsapp">`. Probado a 320 y 390 px.
- **`sitio/trabaja.js`:** revisa los datos antes de enviar (los mismos mensajes que el servidor), manda `{accion: 'postular', …}` a la web app de maestros (POST `text/plain`, 40 s), muestra «¡Listo, <nombre>!» con el botón «Empezar mi certificación» (ventana nueva; solo si el enlace es `https://sprinkloud.vercel.app/certificacion?m=<hex>`, si no, dice que lo busque en su correo) o «Ya tenemos tu postulación». Registra `Lead` en el píxel. El servidor está en `Registro_Sprinkloud/CLAUDE.md` («Postulantes»).
- **`sitio/estilo.css`:** bloque «Trabaja con nosotros: el formulario» (campos de 50 px y letra de 16 px para que el iPhone no haga zoom; una columna desde 900 px y los pares desde 520 px). Ojo: `font: 500 16px/1.2 inherit` no vale en CSS (el navegador ignora la línea entera): se escribe propiedad por propiedad. `[hidden]` necesita `display: none` explícito cuando la clase pone `display`.
- **`privacidad.html`:** sección «Si postulas para ser maestro» (`#postulantes`): qué se pide, para qué, quién lo ve, nunca dinero ni datos bancarios, y cómo borrarlo (correo «Borrar mi postulación», en 30 días). Fecha 19-dic; `sitemap.xml` con `lastmod` 2026-12-19 en `/trabaja` y `/privacidad`.
- **Probado en el navegador** (servidor local, con la respuesta del servidor simulada): enviar vacío, enviar bien, «ya postulado», error del servidor y sin conexión; a 320, 390, 1024×600, 1280×720, 1366×768 y 1920×1080 sin scroll lateral; campos de 50 px; PageView y Lead llegan a Meta. Los errores de CSP de `facebook.com/tr` (formulario e iframe) son de una función extra del píxel que se bloquea sola: los eventos igual salen.

## Violín: grave, central y agudo (21-dic-2026, pedido de la dueña; publicado ese día)
- **La regla** (igual que en los libros, ver `Libro_Sprinkloud/CLAUDE.md`): octava 3 = grave, 4 = central, 5 = agudo, 6 = sobreagudo. Solo al ubicar o leer una nota; la teoría suelta lleva el nombre solo.
- **`practica/hojas.html`:** `OCTAVAS` se enciende solo en violín. `campoConOctava()` pone el nombre y un selector grave/central/agudo, o la palabra ya escrita si todas las notas del ejercicio están en la misma octava. `campoNotaOct()` acepta «Fa» o «Fa central», pero no una octava equivocada. `enElViolin` acepta solo los lugares de esa altura exacta. `NOTAS_VIOLIN` sigue el orden del libro.
- **`practica/violin.html`:** `octavaMidi()` y `conOctava()`: el modo libre dice la nota que se toca, y los juegos y las etiquetas la nombran con su octava. Las cuerdas se siguen llamando Sol, Re, La y Mi.
- **`practica/leccion.js`:** `queNotas()` agrupa por octava («Sol, La y Si graves · Do central»); con más de 12 notas dice «de Re central a Mi agudo». Ojo: ese archivo usa CRLF.
- **Probado:** `hojas_test.js` (4800 hojas, 5231 notas de violín con octava, 0 errores; en piano no aparece ninguna), las 60 hojas de piano iguales a las de antes, `revisar_hojas.js` a 320 y 390 px, lecciones 4 a 60, sin hallazgos, `violin_laptop.js` bien, y el violín virtual jugado a 320, 390, 1024 y 1366 px, sin errores.
- **El bosque no se tocó.** Al publicar, `copiar_motores.py` no hace falta: en piano no cambia nada.

## La compra de Google Play (`api/play.js`, 18-dic-2026, publicado)
- **Mismo precio en todo (18-dic-2026, publicado en `d4b3fb0`; bajado el 30-dic-2026 a pedido de la dueña: «la app hay que bajarlo a precio que sea para cualquiera»):** `index.html` («¿Solo quieres practicar teoría?»), `app.html` (con «Ahorras 30 %») y `terminos.html` («Solo la app») dicen 5,99 USD al mes o 49,99 al año en cualquier dispositivo: en Android con Google Play y 14 días gratis; en iPhone o computadora, en la web por WhatsApp.
- **Para qué:** la app de Android del bosque compra con Google Play y manda aquí el comprobante. `POST /api/play {token, k, nombre, local}` (cuerpo `text/plain`, sin preflight; CORS para `https://sprinkloud.github.io` y `http://localhost:8020`).
- **Qué hace:** firma un JWT RS256 con la cuenta de servicio (`crypto.sign`, sin paquetes; el permiso se recuerda mientras la función está despierta), pide `purchases.subscriptionsv2` de `com.sprinkloud.bosque`, manda al sistema (maestros, `playActivar`, con `AVISOS_SECRETO`) la huella SHA-256 del comprobante (nunca el comprobante), y solo si el sistema la anotó la confirma a Google (`acknowledge`). Responde `{ok, clave, vence, vigente, producto}`; pendiente → 202; compra desconocida → 400; falla → 502 con un mensaje corto.
- **Variables de Vercel:** `PLAY_CUENTA` (el JSON completo de la cuenta de servicio; lo pone la dueña) y `AVISOS_SECRETO` (ya está). Sin ellas responde 503. `vercel.json` le da hasta 60 s (`functions`).
- **Prueba:** `node pruebas/play_test.js` (40, Google y el sistema falsos, firma verificada con la llave pública).

## La imagen de la app, en primavera (28-dic-2026, sin subir)
- La dueña: «actualiza la imagen de la app en la página, utiliza la imagen de primavera». `sitio/img/app-camino.webp` (390 × 844) ahora es el camino del bosque con el **mapa B**, el que aprobó la dueña (`App_Bosque/assets/tapiz/mapa-primavera.webp`). Se capturó en vivo de `?demo=1&navidad=0` y se pasó a WebP con calidad 86 (86 KB). La primera vez se usó por error una captura del sendero descartado: la dueña lo notó y ese sendero se borró. Tiene el mismo nombre y tamaño, así que cambia sola en los tres lugares donde aparece: el teléfono del hero, «Su camino de lecciones» de la portada y el encabezado de `/app`. La vieja quedó en el scratchpad de la sesión.
- **Las otras capturas de la app, también nuevas** (la dueña: «la imagen de celular que aparece a lado también cámbiala, ya que conserva el fondo antiguo»): `app-libro.webp` (Libro 1, hoja 3 «El pulso», con el fondo verde claro de ahora), `app-casita.webp` (la casita con las pastillas de los mapas) y `app-practica.webp` (el tambor, «Toca el tambor con el pulso»). Las tres se capturaron en vivo del bosque local (`?demo=1&navidad=0`) a 390 × 844 y se pasaron a WebP con calidad 86.
- **El libro del hero parece libro** (la dueña: «me gustaría que el libro se viera más como libro»). En `sitio/estilo.css`:
  - `.e-libro` gira más (`rotateY(-30deg)`) y es más grueso: `.libro3d.e-libro { --grosor: clamp(22px, 2.2vw, 30px) }` (18 px en el celular). Va con las dos clases porque `.libro3d { --grosor: 16px }` está más abajo y le ganaba;
  - `--contratapa: #56693f`: la contratapa y el lomo son verdes, como la portada (antes, marino);
  - `<span class="lomo">` dentro del enlace (`index.html`) y la regla `.libro3d .lomo`: el lomo a la izquierda, con sombra redonda;
  - el canto de las hojas (`.libro3d::before`) tiene sombra en los bordes.
  - **Hojas blancas** (la dueña: «con ese verde pierde la forma de libro… hojas blancas»): en el libro de la portada, `.libro3d.e-libro::before` (el canto) es blanco con rayitas grises, y `.libro3d.e-libro::after` (la cara de atrás, que se asomaba verde a la derecha) es de papel. El lomo sigue verde.
  - Los 7 libros del estante no cambian: no llevan `.lomo` y siguen con 16 px. Revisado a 320, 390, 1366 y 1920 px, sin scroll lateral.

## Los libros llevan a Amazon (16-dic-2026, pedido de la dueña; publicado)
- Cada libro 3D de la portada (el del hero y los 7 del estante) y de Material es un enlace (`<a class="libro3d">`, ventana nueva) a su página de Amazon Kindle. El del hero y los de Material van con `tabindex="-1"` porque están en un bloque `aria-hidden`; los del estante llevan `aria-label` «Comprar el libro N en Amazon».
- Enlaces: libro 1 `B0H67VFV38`, 2 `B0GX2YKKTY`, 3 `B0HQF3LR33`, 4 `B0HQFTZX8K`, 5 `B0HVQK4D7H`, 6 `B0HW9XRF9T` (`https://www.amazon.com/dp/<código>`); la serie `B0HQ1SMLFN`. **El libro 7 lleva a la serie** hasta que esté en Amazon. La dueña lo subió a KDP el 21-dic, pero ese día la tienda todavía no lo mostraba: cuando aparezca, cambiar su enlace en `index.html`.
- El botón «Ver en Amazon Kindle» de Material y `BOSQUE_CLUB.amazon` del bosque (`App_Bosque/js/config.js`) llevan a la serie.

## Avisos del bosque (`api/avisos.js`, 16-dic-2026, sin subir)
- Lo único del sitio que corre en el servidor: una función de Vercel (Node, CommonJS, **sin paquetes**). `POST /api/avisos` con `{secreto, avisos: [{endpoint, p256dh, auth, titulo, texto, etiqueta}]}` (hasta 300, de 20 en 20) y responde `{ok, resultados: [{estado}]}` con el código de cada servidor de avisos (201 entregado; 404 o 410, ese celular ya no existe). Sin el secreto: 401; sin variables: 503.
- Hace lo que Apps Script no puede: firma VAPID (JWT ES256, `dsaEncoding: 'ieee-p1363'`, `sub` = https://sprinkloud.vercel.app, sin correo) y cifra el texto en `aes128gcm` (RFC 8291/8188) con `crypto` de Node.
- **Variables de Vercel** (producción): `AVISOS_SECRETO`, `VAPID_PUBLICA` y `VAPID_PRIVADA`. Están en `Registro_Sprinkloud/.claves-avisos.json` (fuera de git); nunca en el código.
- La llama el proyecto de maestros (`Registro_Sprinkloud/maestros`, sección 9g), que decide quién recibe qué. La app está en `App_Bosque` (`js/avisos.js`, `sw.js`).
- Probado (16-dic): el descifrado con la librería `http_ece` da el mismo texto, la firma se verifica con la llave pública, y un aviso de verdad por el servidor de Google (FCM) respondió 201 y apareció en el navegador; un celular inventado dio 410.
- No toca la CSP de las páginas: la función no sirve HTML.

## Material (`material.html`)

Rehecha el 2-nov-2026 con el estilo nuevo, en tres grupos (pedido de la dueña: «teoría musical en teoría musical, violín en violín, piano en piano»):
- **Teoría musical** (sirve para los dos instrumentos): ritmo, hojas de práctica, oído, armaduras, círculo de quintas, acordes e inversiones, modos griegos y palabras de música.
- **Violín:** violín y pentagrama, afinador y partituras con acordes.
- **Piano:** piano y pentagrama y partituras con acordes (las partituras son para los dos, por eso van en ambos).
- **Libros:** solo la serie nueva «Aprendo música con Sprinkloud», con enlace a la página de la serie en Amazon Kindle (desde el 16-dic-2026; antes, la búsqueda). **Se quitaron los PDF viejos de Drive** («Primero escucho», «Segundo repito», «Primero escucho violín») para que no confundan.
- Antes (22-oct) se habían quitado "Sujetar el violín" y "Notas en el violín" (Genially) y la página "Sonido & Notas" (su ruta redirige a `/material`; `cdn.tailwindcss.com` salió de la CSP).

## Privacidad, términos y lanzamiento (2-nov-2026)
- `privacidad.html` y `terminos.html` solo dicen lo que es cierto del sistema: qué datos se guardan (registro, avance, Google opcional en la app), que la tarjeta la procesa PayPhone, los servicios (Google, PayPhone, WhatsApp/Meta), el píxel de Meta y el aviso cifrado de cada pago a Meta (desde el 4-nov), derechos según la Ley Orgánica de Protección de Datos Personales del Ecuador, y los planes con sus precios. Reglas de la dueña (2-nov): un cambio de clase se avisa con al menos 2 horas; si falta sin avisar o avisa con menos de 2 horas, la clase se pierde; no hay devolución del dinero. Están en los términos y en las preguntas frecuentes de la portada.
- Sin Google Analytics ni aviso de cookies (decisión del 2-nov: no tiene cuenta y no le hace falta).
- **Privacidad de la app de Android (16-dic-2026, publicada el 17-dic):** `privacidad.html` suma «La app El bosque de Sprinkloud (web y Android)» (`#app-bosque`: qué guarda sin cuenta, con enlace, con Google, avisos, reportes, compras de Google Play, micrófono en el equipo; sin anuncios ni píxel en la app), Vercel, Google Play, Google Fonts y jsDelivr en los servicios, «Cómo borrar tu cuenta y tus datos de la app» (`#borrar`, la dirección que pide Play Console) y un párrafo de la app en «Menores de edad». Nueva descripción (144 caracteres), fecha 16-dic y `lastmod` del sitemap. `sitio/estilo.css`: `.texto-legal ol` con el mismo estilo que `ul`, y aire arriba del párrafo que sigue a una lista. Su dirección (y `#borrar`) va en Play Console: política de privacidad y seguridad de los datos. **17-dic (sin subir):** `#borrar` empieza con «Desde la app, al instante» (Biblioteca → «Borrar mi cuenta», con la confirmación de un adulto; «Borrar mi avance» sin cuenta; «Borrar mi cuenta de Google» para alumnos del club) y después las formas de pedirlo.
- `sitemap.xml`: la portada, Material, privacidad, términos y todas las herramientas (se sumaron armaduras, círculo, acordes, modos y palabras); salieron metodología y music band.
- `servidor-local.js` ahora sirve `404.html` como Vercel y los `.mp4`.

## Rutas

Las rutas son cortas, en minúsculas, sin acentos, sin espacios y sin `.html` (`cleanUrls`), porque van en los mensajes de WhatsApp:

| Ruta | Archivo |
|---|---|
| `/`, `/material`, `/privacidad`, `/terminos`, `/bienvenida` | páginas del sitio (`/antigua`, `/metodologia` y `/musicband` redirigen a `/`) |
| `/practica/piano`, `/practica/violin`, `/practica/ritmo`, `/practica/oido`, `/practica/hojas` | herramientas |
| `/practica/hojas/violin/etapa-1-leccion-2` | hoja de una lección (rewrite a `hojas.html`, que lee la ruta). La vieja `/semana-2` también sirve |
| `/practica/ritmo/3-4` | app de ritmo en un compás (rewrite a `ritmo.html`) |
| `/practica/ritmo/latinos` | app de ritmo con la cumbia cargada a tempo 90, lista para dar play. Es el enlace que se manda a quien pide información (respuesta rápida `VApp` y agente de IA) |
| `/practica/oido/segundas-y-terceras` | entrenador en un ejercicio (rewrite a `oido.html`; los nombres están en `EJERCICIOS`) |
| `/practica/partituras/<id>` | una partitura de la biblioteca (rewrite a `partituras.html`, que lee el id de la ruta) |

- Las páginas que se abren en rutas largas usan rutas absolutas para sus archivos (`/images/...`, `/practica/comprobante.js`). Una ruta relativa se rompería en `/practica/hojas/violin/semana-2`.
- Las rutas viejas (`/Teoría Musical/Ritmo.html`, `/metodología.html`, etc.) redirigen con 308 a las nuevas. Los parámetros viejos (`?semana=2&i=violin`, `?compas=3/4`, `?modo=…&nivel=…`) siguen sirviendo, y cada página cambia la barra de direcciones por la ruta limpia.
- `ritmo.html` tiene su propia variable `history` (el historial de ritmos), así que ahí se usa `window.history.replaceState`.
- El panel del maestro y el reporte de la familia (`Registro_Sprinkloud/maestros/`) arman estas mismas rutas. Si cambian aquí, hay que cambiarlas allá.

## Juego de notas del piano (`practica/piano.html`)

- **Teclado de una octava y una quinta** (26-oct-2026): solo Do4 a Sol5, 12 blancas (`TECLADO_DESDE` / `TECLADO_HASTA`, `enTeclado`). Desde el 17-dic-2026, en pantallas anchas sigue hasta La5, Si5 o Do6 (ver «Más teclas en pantallas anchas»).
  - La dueña lo pidió porque con tantas octavas los alumnos se confundían y en el celular no cabía.
  - Entran todos los acordes de tres notas. En los de cuatro (7), la nota que pasaría de Sol5 suena una octava más abajo (`obtenerNotasAcorde`). Los acordes funcionan en cualquier tecla.
  - **En el juego cuenta el nombre de la nota** (la letra de `vfKey`), no la octava. Si la nota del pentagrama está en otra octava que la tecla tocada, al acertar sale un recordatorio pequeño (`recordarOctava`, `#recordatorio-octava`), por ejemplo: «En el piano real, este Sol va 1 octava más arriba».
  - Con teclas de 24 px como mínimo entran las 12 en un celular de 360-390 px. En pantallas más angostas vuelven las flechas.
- `notasPiano`: sigue teniendo de F2 a C6, porque el pentagrama muestra notas de todo ese rango. Las octavas 1 y 2 se muestran en clave de Fa y las 3 a 5 en clave de Sol. Con este rango, las líneas adicionales de la clave de Fa son solo las de arriba (Do4, Re4, Mi4) y las de Sol llegan hasta Do6.
- Orden de la página: barra con "Volver" y la marca en la otra esquina, título e intro cortos, mensaje y estrellas del juego, pentagrama, piano, y al final el panel del juego (iniciar, modos y acordes). Letras compactas; el pentagrama y el piano mantienen su tamaño.
- `modosJuego`: las notas de cada modo como `[tecla VexFlow, clave]`. Sol: líneas, espacios y líneas adicionales; Fa: lo mismo; `ambas` junta todas. Una nota de línea adicional puede mostrarse en la clave contraria a la de su tecla (por ejemplo Do4 en clave de Fa), por eso el acierto no depende de la clave. Desde el 26-oct-2026 compara solo el nombre de la nota (ver arriba).
- El pentagrama doble se dibuja en 340 × 255, pero se muestra recortado con `viewBox="0 28 340 196"` (y `height="196"`): con el rango F2–C6 basta esa franja y el pentagrama se ve más grande (hasta 440 px de ancho) sin ocupar más alto.
- Los pentagramas empiezan en x = 28 para que la llave que une clave de Sol y clave de Fa no quede cortada. Las notas van centradas en cada pentagrama (`dibujarCentrada`), como en la app.
- Plicas con `auto_stem: true` (piano y violín): desde la línea del medio hacia arriba la plica va hacia abajo (Si4 en clave de Sol, Re3 en clave de Fa); por debajo, hacia arriba.
- Aspecto: el mismo sistema visual que la app de violín (tokens de `App_Sprinkloud/DESIGN.md`: papel, musgo, ocre, Fraunces, Caveat y Nunito Sans, con tema oscuro). El pentagrama y las teclas quedan siempre sobre papel claro.
- Tiene que funcionar en cualquier dispositivo. El teclado muestra tantas teclas blancas como quepan (24 px cada una como mínimo, de 7 a 12; desde el 17-dic, hasta 15 en pantallas anchas) y las flechas mueven una octava. Al elegir un modo se centra en sus notas; en el juego NO se mueve solo: el alumno busca la octava. Cada octava tiene un tono neutro apenas distinto (`oct-1` a `oct-5`; hasta el 7-nov-2026 eran celeste y rosado) y su nombre encima (`NOMBRE_OCTAVA`: 2 octavas abajo, 1 octava abajo, Octava central, 1 octava arriba, 2 octavas arriba). En computadora se ve completo y las flechas se ocultan. El pie de página no es fijo, los toques miden 44 px y el zoom está permitido.

## Violín virtual (`practica/violin.html`)

- **El mismo violín que la app** (pedido de la dueña): la imagen del mástil (`images/violin-mastil.webp` horizontal: `-h.webp`; copias de `App_Sprinkloud/assets/ilustraciones/`) y las notas en un SVG encima (`dibujarViolin`). Misma geometría que la app (`MASTIL`, `posiciones`): las notas siguen las cuerdas de la imagen y van pegadas una a la otra, de la cuerda al aire (encima de la cejilla) al semitono 10. Se toca la nota más cercana al dedo. La imagen nunca se deforma: solo se escala.
- Horizontal en pantallas de más de 760 px (voluta a la izquierda, Mi arriba y Sol abajo); vertical en celulares (Sol a la izquierda, Mi a la derecha). Al cruzar los 760 px se vuelve a dibujar.
- `mapaCuerdas`: las notas de cada cuerda por semitono (nombre, `vfKey`, alteración). Colores de cuerda iguales a los de la app: Sol `#9C5B55`, Re `#C4923A`, La `#647745`, Mi `#567388`.
- Marcas: por defecto solo van en color las notas de la escala de Do mayor (Do4 a Do5) en primera posición (`escalaDo`). "Todas las notas" colorea las naturales de la cuerda al aire al 3.er dedo (semitonos 0 a 5). Las demás van en crema pálido con su nombre. La nota tocada crece (1.3) con el color de su cuerda y un aro oscuro.
- `modosJuego`: Líneas, Espacios, Líneas adicionales (Sol3 a Do4 y La5 a Re6) y Todas, siempre en clave de Sol. El acierto vale en cualquier lugar del violín donde suene esa nota.
- El pentagrama se dibuja en 320 × 155 para que entren Sol3 y Re6 con sus líneas adicionales. La nota va centrada en el pentagrama, como en la app (`dibujarCentrada`: se dibuja en su propio grupo y se mueve al centro, entre la clave y el final).
- En celulares y pantallas paradas `.fila-superior` es `display: contents` y todo queda en una columna, con el violín en su caja (sin cambios).
- **Laptop y computadora (15-dic-2026, publicado).** La dueña: «el mástil se ve muy pequeño… pon los botones fuera del mástil y quita la caja para que nada lo achique». Aplica con `(min-width: 900px) and (orientation: landscape)`, en `LAPTOP` del JS y en el CSS.
  - **Sin caja:** `.interactor-container` y `.fila-superior` son `display: contents`, y `.principal` es una cuadrícula.
  - **Arriba:** el título sube a la fila de «Volver». La primera fila lleva el pentagrama, el panel del juego y «Escala de Do mayor / Todas las notas» (en columna). La leyenda no se muestra.
  - **El violín** ocupa todo el ancho (`grid-column: 1 / -1`) y el alto que queda: `.principal` mide `100dvh − --cabeza − --pie`, que mide `medirLaptop()`.
    - El SVG se recorta arriba y abajo hasta donde llegan las notas, con lugar para la nota tocada (`viewBox` en `dibujarViolin`), y escala con unidades de contenedor (`min(100cqw, 100cqh × --proporcion)`).
    - La camarita queda sobre el pie, sin tapar notas.
  - **Laptops angostas** (≤ 1180 px) y bajitas (≤ 700 px de alto): pentagrama y botones más compactos.
  - **Tamaño del violín, antes → ahora:** 1920×1080: 860 → 1888 px de ancho; 1366×768: 1236 px; 1280×720: 1101 px; 1024×600: 838 px (antes, unos 155).
  - **Imagen nítida:** `images/violin-mastil-h.webp` pasó de 776×400 a 2328×1200 (204 KB). Se agrandó ×4 con Real-ESRGAN (`realesrgan-x4plus`, ncnn-vulkan, BSD-3, en la GPU) y se bajó a ×3. Tiene la misma proporción, así que las notas siguen en su lugar; también la usa `hojas.html`.
  - **Prueba:** `node pruebas/violin_laptop.js [carpeta-capturas]` (con el servidor local). Revisa 9 tamaños, la app normal y en modo lección: que el violín se vea, sin scroll horizontal, sin pisar la fila de arriba, que la camarita o «¿Qué hago?» no lo tapen y que tocar una nota la active. Resultado: 18/18. `sonidos_test.js`: 19/19.

- **Proporción en laptop (16-dic-2026).** La dueña: «una cosa es que sea grande y otra que tenga un tamaño exagerado… los botones y las letras quedaron totalmente desproporcionados». El violín de laptop mide como máximo **860 px de ancho** (`min(100cqw, 100cqh × --proporcion, 860px)`) y el recorte deja 6 unidades más de aire arriba y abajo (`dibujarViolin`). Medido: 1920×1080, 1366×768 y 1280×720 → 860×358; 1024×600 → 759×316; celulares sin cambio; sin scroll lateral.
- **Revisión de los 7 libros de violín con su práctica (22-dic-2026).** Todo solo en violín; las 120 hojas de piano (60 × 2 variantes) salen idénticas a las de antes (comparadas en el navegador).
  - **`hojas.html`:** `UNA_LINEA` (violín, lecciones 1 a 6: el ritmo en una sola línea, sin pentagrama, porque el libro 1 no lo enseña; `pentagrama({ unaLinea })`); `leerNumero` acepta «¼» y «un cuarto»; `escalaModo` sin octavas; `notaCaracteristica` sin el eólico en violín; `subirTono` con octavas da la respuesta natural primero; `arpegioViolin` exige que el arpegio suba una octava justa; tipo nuevo `T.acordeBarra` («¿Qué acorde es? Escríbelo con barra», lección 36). Por lección: 12, 13 y 14 «Las notas de la cuerda La/Mi/Sol» y `dedoNota` (14 también las rayitas); 19 «¿Pulso o ritmo?»; 24 lee 8 compases con las naturales de primera posición; 25 las notas con alteraciones de las cuerdas Re y La; 47 «Crescendo/Diminuendo» y «¿Qué golpe de arco es?»; 48 sin Ritardando y con Andante «al paso de una caminata».
  - **`leccion.js`:** desde la 24 el violín lee las naturales de primera posición (antes, todas las notas con ♯ y ♭); la 26 (tono y semitono) con `lugares`: solo entre notas que el libro ya enseñó; la 44 con la pentatónica de Do; el paso de la lectura dice «Lee sin parar».
  - **`violin.html`:** `nuevoTono` respeta `juegoLeccion.lugares`.
  - **`oido.html`:** con `?i=violin`, al responder dice «Sonaron: La, Mi♭» en vez del teclado del piano (`ES_VIOLIN`).
  - **`modos.html`:** en violín, «con las notas naturales» (no «teclas blancas») y la nota característica sin el eólico.
  - **Pruebas:** `hojas_test.js` (verificador nuevo de los acordes con barra) 4920 hojas, 0 errores; `revisar_hojas.js 320,390 1-60` 0 hallazgos; `violin_laptop.js` todo bien; `sonidos_test.js` 19/19; en el navegador a 390 px: el tono de la 26, oído y modos de violín, las hojas cambiadas, sin errores.
- **Piano con los intervalos del violín y las decisiones de la revisión (22-dic-2026, publicado el 23-dic).** Ver `Libro_Sprinkloud/CLAUDE.md`.
  - **`hojas.html`:** la hoja 29 es igual en piano y violín: «Intervalos 3: sextas y séptimas» (`TEMAS_VIOLIN` vale para los dos en `parteDe` y la lista), «Nombra el intervalo» con los 12 y «Escribe la nota de arriba» con 6ª y 7ª; sin aumentados, disminuidos ni «Invierte». `aumentadosDisminuidos()` arma la hoja propia `4-3` de los dos instrumentos (violín suma «Toca en el violín»). Las tablas de lecciones propias van por instrumento: `PROPIAS = { violin: PROPIAS_HOJA, piano: { '4-3' } }`, `PROPIAS_TRAS = { violin, piano: { 4: [2] } }`, `QUITADAS = { violin, piano: {} }`; `armarPropia(vl, ins)`. Con `&vn=` la etapa 4 de piano cuenta +1 desde la 4-3 (la escala mayor es la lección 4).
  - **Nota característica del eólico (4B):** `MODOS_HOJA` y `MODOS_G` (modos.html) le dan `car: 5` (la sexta menor; antes la tercera). Sale en piano desde la lección 56 (dórico), nunca en violín: en la hoja `sinEolico: !fa || k < 3`, en la app `sinEolico = ES_VIOLIN || !conocidos().some(Dórico)`. Antes, la 55 de piano ya lo preguntaba.
  - **`leccion.js`:** `PROPIAS_HOJAS = { violin: { '4-3' }, piano: { '4-3' } }` da la tarjeta de las hojas propias (arregló también la de violín, que decía «La escala mayor»).
  - **`ritmo.html` (3A):** la tarjeta de silencio de corchea + corchea dice «sh di», como el libro 3 (antes «sh ti»). El bosque sigue con «sh ti» (no se toca).
  - **Modos y acordes suenan a violín con `?i=violin` (bonus A):** cargan `violin-sonido.js`; `piano()` pasa a `SprinkloudViolin.tocar` (notas debajo de Sol3 suben una octava) y deja el sintetizador viejo (`pianoSint`) para piano.
  - **Pruebas:** `hojas_test.js` (la 4-3 en piano y violín) 4960 hojas, 0 errores; las 120 hojas de piano comparadas con las de antes: solo cambian la 29 y la 55 (y el nombre de la 29 en la lista); en el navegador a 390 px: hojas 29 y 4-3 de piano y violín, la lista con `vn`, modos y acordes en violín (grabaciones, 0 osciladores) y en piano (sin cambio), la característica del eólico (lección 56 de piano sí, Fa; 55 de piano y violín no), «sh di». `palabras-datos.js` regenerado (116).
- **Violín, lección 3-7 (las 12 notas), 22-dic-2026:** `notasViolin(25)` pide solo las cuerdas Re y La con Fa♯ y Do♯, lo mismo que el recuadro «En el violín» del libro. Antes pedía todos los sostenidos y bemoles y la dueña dijo que confundía.
- **Hoja 27 (intervalos 1), 22-dic-2026:** «¿2ª o 3ª?» (líneas y espacios) solo en piano. En el libro de violín la dueña quitó ese párrafo de la lección, así que la hoja de violín ya no lo pide.
- **Aumentados, disminuidos e inversión, lección propia del violín (22-dic-2026, publicado el 23-dic):** el libro 4 de violín partió intervalos 3 en dos (ver `Libro_Sprinkloud/CLAUDE.md`). `hojas.html`: la hoja 29 de violín ya no pide aumentados, disminuidos ni la inversión (en piano sigue igual); `PROPIAS_HOJA['4-3']` los pide (Nombra el intervalo con 3ª, 4ª, 5ª y los 4 aumentados/disminuidos, Escribe la nota de arriba, Invierte el intervalo, Toca en el violín); `PROPIAS_VIOLIN_TRAS` suma `4: [2]` (desde ahí la etapa 4 de violín cuenta +1); `TEMAS_VIOLIN` hace que en violín la 29 se llame «Intervalos 3: sextas y séptimas» (la guía común sigue con el tema largo). `revisar_hojas.js` recorre también `4-3`. Su app es el entrenador de oído (`oido/intervalos?vl=4-3&i=violin`), así que `leccion.js` no cambió. Pruebas: `hojas_test.js` 4920 hojas, 0 errores; `revisar_hojas.js` 28-30 y las propias a 320 y 390, 0 hallazgos. El bosque no se toca (`copiar_motores.py` no hace falta: en piano no cambió nada).
- **Sin la inversión de intervalos en violín (22-dic-2026, publicado el 23-dic):** la dueña la quitó del libro de violín. `PROPIAS_HOJA['4-3']` se llama «Aumentados y disminuidos» y ya no lleva `T.invertir`. La hoja 29 de piano sigue igual. `hojas_test.js` 4920 hojas, 0 errores; `revisar_hojas.js` de las propias a 320 y 390, 0 hallazgos; probado en el navegador a 390 px.
- **Libro 4 de violín: temas abiertos con cualquier tonalidad (22-dic-2026, publicado el 23-dic).** La dueña: lo que se enseña con una fórmula (escala mayor, triadas, armonizar) se practica desde cualquier nota; lo cerrado, solo con lo aprendido. En `hojas.html`, solo violín: **30** vuelve a las tonalidades de piano (Sol, Fa, Re; el error con 6) y suma `T.desdeTonica` («Mide desde la nota 1»: «Sol–Mi en Sol mayor» → 6ª mayor); **34 y 35** suman `T.arpegioViolin({ tipos, s })` («Toca el arpegio en el violín»: un acorde de cualquier raíz, natural o Fa♯, Do♯, Sol♯, Si♭, Mi♭, cuyas 4 notas — fundamental, tercera, quinta y fundamental arriba — estén en `NOTAS_VIOLIN` hasta esa lección y se puedan tocar subiendo; el alumno las toca en `mastilTocable`, cada toque lleva su número `.num-arp`, tocar otra vez la última la quita, botón «Borrar» `.borrar-arp`; vale cualquier lugar con ese nombre si el arpegio sube; la solución dice cada nota con su octava, cuerda y dedo); **37** armoniza 2 de Do, Sol, Fa, Re, La y Si♭, y «¿Qué grado es?» con esas 6. La hoja de piano sale igual que antes (misma semilla). `leccion.js` no cambió: el violín virtual de la 30 sigue con Sol y Do (tocar es técnica). `hojas_test.js` tiene verificadores para los dos títulos nuevos: 4920 hojas, 0 errores; `revisar_hojas.js` 28-37 y 60-60 a 320 y 390, 0 hallazgos; probado con clics a 390 px.
- **Acordes tocados en el violín, lecciones 4.10 y 4.11 del libro de violín (22-dic-2026, publicado el 23-dic).** La dueña: «para los acordes… tendrás que usar el violín para pulsar los arpegios, ya que es un libro de violín». El botón de la app de esas lecciones abre `practica/violin?etapa=4&leccion=9|10&vn=10|11` (antes `acordes`, que sigue en piano). `escalas.js`: tipos `acMayor`, `acMayor1`, `acMayor2`, `acMenor…` (la raíz es la fundamental: `'acMayor1:Do4'` → Mi4 Sol4 Do5) y `grado1`…`grado7` (el acorde de ese grado de la mayor de la raíz); `titulo()` los nombra («Do mayor en 1ª inversión (Do/Mi)», «el acorde del grado II de Sol mayor»). `leccion.js`, `ESPECIAL.violin[36]` (Do, Fa, Sol, Re mayor; La, Re, Mi menor × fundamental, 1ª y 2ª) y `[37]` (grados de Do4, Sol3 y Re4), con `acordes: true` (y `grados: true` en la 37) y sus pasos («Toca el acorde, nota por nota»). Todo entre Sol3 y La5, notas ya enseñadas. `violin.html`, `nuevaEscala`: el aviso de los acordes («…desde el bajo… Empieza en Mi central»); en los grados no dice la primera nota y el pentagrama muestra la tónica; botón «Otro acorde». Corrige con `corregir` como las escalas. Probado a 390 y 1366 px, sin errores; `violin_laptop.js` bien; `sonidos_test.js` 19/19. El piano no usa estos tipos.
- **La escala mayor en violín sin Re mayor (22-dic-2026, publicado el 23-dic; la hoja cambió después, ver arriba):** la dueña quitó Re mayor de esa lección (libro 4 de violín, lección 4; Sol aquí y Fa en la siguiente). `hojas.html` 30: en violín, «Completa la escala mayor» y «Encuentra la nota mal» solo con Sol y Do (piano igual). `leccion.js`, `ESPECIAL.violin[30]`: `['mayor:Sol3', 'mayor:Sol3', 'mayor:Do4']` (antes también Re y La mayor). `hojas_test.js` 4920 hojas, 0 errores; probado en el navegador a 390 px.
- **Vibrato y tercera posición (21-dic-2026, publicado):** dos lecciones propias más del libro de violín, con app y hoja.
  - **`leccion.js`:** `PROPIAS_VIOLIN['3-10']` (El vibrato: `notas` = las naturales de primera posición con Fa♯ y Do♯, para repasar leyendo; `notasViolin` las usa) y `['6-6']` (La tercera posición: `especial: { tipo: 'tercera' }`). `propia` vale también en las hojas de violín, pero solo con `modo=leccion`.
  - **`violin.html`, tipo `'tercera'`:** como `'dedos'`, con `DEDOS_TERCERA` (las 16 naturales de tercera posición, color fuerte `#4B6420`, número claro) y `SUAVES_PRIMERA` (las de primera, color suave `#DDE5C4`, no se tocan: `.lv-suave`). Las 5 primeras preguntas son de la cuerda Mi (`rondasTercera`). Dice «Toca Re sobreagudo en tercera posición».
  - **`hojas.html`:** `PROPIAS_HOJA` (después de `QUITADAS_VIOLIN`): cada una con `tema`, `semilla` y `ejercicios`. `?vl=` en una ruta de violín la arma (`armarPropia`), sale en la lista después de su lección (`PROPIAS_VIOLIN_TRAS = { 1: [1], 3: [13], 6: [5] }`) y la dirección queda `/practica/hojas/violin/etapa-3-leccion-10?vl=3-10`. La del vibrato repasa el libro 3; la de tercera posición pregunta dedo y nota (`T.elegir`), nombra las notas más agudas y la escala de Do en La y Mi. `LISTA_OCTAVAS` suma «sobreagudo» solo en esa hoja.
  - **Pruebas:** `hojas_test.js` y `revisar_hojas.js` recorren también las dos hojas propias (4880 hojas, 0 errores; 320 y 390 px sin hallazgos). El violín virtual se probó a 320, 390, 1024 y 1366 px.
- **Lecciones propias del libro de violín (16-dic-2026):** `?vl=E-L` abre el modo lección de una lección que solo existe en el libro de violín (`PROPIAS_VIOLIN` en `leccion.js`, fuera del bloque que copia el bosque: usa `semana = 0` con su tema, meta y ejercicio). La primera, `1-2`: «La escala de Do en tu violín», con el ejercicio `dedos` (16-dic, la dueña: «la lección no tiene sentido porque el alumno no conoce el pentagrama»): **sin pentagrama**; en su lugar, el nombre grande (`#nombre-nota`: Do grave, Re, Mi, Fa, Sol, La, Si, Do agudo); el violín muestra **solo las 8 notas de la escala de Do** (`DEDOS_DO`), **sin nombre y con el número de dedo adentro** (0 = al aire); el alumno toca el círculo. Acierto: verde con su nombre; error: rojo con su nombre y el correcto con borde ocre y su nombre, «Ese es Fa. Mi: dedo 1 en la cuerda Re.». Estrellas como siempre; sin leyenda. Probado con clics a 320, 390, 1024, 1280, 1366 y 1920: 8 círculos, sin scroll lateral, sin errores; el violín normal y las lecciones comunes siguen igual. `escalas.js` (`corregir`): la nota correcta en otra octava ya no dice «tocaste Do, era Do», sino «Do más agudo de lo que va».
- **Lección 1 de violín: las cuerdas en su app (16-dic-2026).** La dueña: «la hoja de práctica tiene el diapasón, me parece innecesario; deja la hoja y aparte pon la app de violín en lugar de la de ritmo, para trabajar el nombre de las cuerdas». `hojas.html` ya no agrega `T.enElViolin` en la lección 1 (desde la 2, igual que antes; el bosque lo copió con `copiar_motores.py`). El botón de la app de la lección 1 del libro de violín abre `?vl=1-1` (`PROPIAS_VIOLIN['1-1']`, tipo `cuerdas`): el mismo juego que `dedos`, pero solo con las 4 cuerdas al aire (`CUERDAS_AIRE`, un 0 adentro); sale el nombre («Sol») y se toca su cuerda; «¡Sí! La cuerda La.» / «Esa es la cuerda Sol. La cuerda Mi es la que tiene el borde.». `esDedos()` vale para los dos tipos y `MARCAS()` da sus círculos. Probado a 320, 390 y 1366: 4 círculos (28, 35 y 49 px), sin scroll lateral ni errores; 1-2 sigue con 8.
- **Revisión del libro 1 de violín con sus prácticas (16-dic-2026).** La dueña: «quiero mantener esta coherencia tanto en la lección como en los ejercicios, prácticas claras… solo el libro de violín, el de piano no lo topamos». Todo cambia solo con violín:
  - **`hojas.html`:** «Toca en el violín» (`T.enElViolin`) va desde la lección 7 (libro 2, con el pentagrama), no en las 1 a 6: en el libro 1 el violín se practica en su app. La hoja 5 («Sol o mi») cambia en violín «¿Cuál se escribe más arriba/abajo?» (el pentagrama aún no se conoce) por «En la cuerda Re, ¿cuál es el dedo 1 / el dedo 3?».
  - **Numeración del libro de violín (`&vn=`):** las lecciones propias corren la cuenta (la 2 de la guía es la 3 del libro de violín). Los enlaces del libro de violín traen `vn` con el número del libro; `leccion.js` pone ese número en la tarjeta y `hojas.html` en la cabeza, en la lista de la etapa (`PROPIAS_VIOLIN_TRAS = { 1: [1] }`, igual que `violin-lecciones.js`) y lo deja en la dirección. Sin `vn` (panel, bosque, piano) todo sigue como antes.
  - **La lección de sol-mi salió del libro de violín** (después, el mismo día; la dueña: sin pentagrama no tiene objetivo, sol y mi ya salen en la escala de Do). `hojas.html`: `QUITADAS_VIOLIN = { 1: [5], 3: [6, 7, 8, 9] }` (lo de la etapa 3, del 21-dic-2026, sin subir: las lecciones que repetían el libro 2) (igual que `quitadas` de `violin-lecciones.js`): con `vn`, la lista de la etapa no la muestra y `corrimientoVn` descuenta las quitadas (el ostinato vuelve a ser la lección 6). Se quitó el modo `'1-6'` de `PROPIAS_VIOLIN`; el juego `dedos` sigue aceptando `pide: [...]`.
  - **El entrenador de oído suena a violín** con `?i=violin` (los enlaces del libro de violín): `practica/violin-sonido.js` (nuevo, `window.SprinkloudViolin`) tiene el violín de verdad (las 11 grabaciones, la velocidad para las notas de en medio, el arco sintetizado de respaldo) y lo usan `violin.html` (su `emitirSonido` ya no tiene el código adentro) y `oido.html` (`VIOLIN` y `voz()`; se decodifica con el primer toque). Sin `?i=violin` suena el piano de siempre. Probado: 2 notas por pregunta, todas con grabaciones, 0 osciladores, sin errores; `sonidos_test.js` 19/19, `violin_laptop.js` todo bien.
  - **Hoja de «Agudo y grave» en violín (semana 4, lección 5 del libro de violín), sin escalones** (la dueña: «en lugar de decir solo escalones, uso ya las notas que el alumno aprendió en su violín»). `T.subeBajaViolin({ notas: VIOLIN_CUERDAS_Y_DO })` (nuevo): «¿Sube o baja?» con las 4 cuerdas al aire y la escala de Do en su cuerda («Cuerda La → cuerda Sol», «Mi en la cuerda Re → Fa en la cuerda Re», «Do en la cuerda Sol → cuerda La»); siempre una de cuerda a cuerda, una que cambia de cuerda y dos en la misma cuerda; la respuesta sale de la altura real (MIDI), sin consigna. `T.escalera({ notas: VIOLIN_ESCALA_DO })`: «¿En qué nota termina?» («Empieza en Si, baja 1 y baja 4» → Re · Más grave), con los nombres del libro (Do grave … Do agudo). Piano sigue con los escalones. `hojas_test.js` recalcula los dos (verificadores «¿Sube o baja?» y «¿En qué nota termina?»): 4800 hojas, 0 errores; `revisar_hojas.js 320,390 4-4 5`: 0 hallazgos. El bosque (solo piano) no se tocó.
  - Probado a 390 px: hojas 1, 3, 5, 6 y la lista; piano 5 sin cambios; la hoja 1 del libro 2 sigue con «Toca en el violín»; `hojas_test.js` 4800 hojas, 0 errores; `violin_laptop.js` todo bien; sin errores de consola. El bosque copió la hoja (`copiar_motores.py`).
- **Suena un violín de verdad (16-dic-2026).** La dueña: «el violín suena como piano» (era una onda de sierra que se apagaba de golpe). `emitirSonido` toca grabaciones reales de violín solo, con arco y vibrato, de **VSCO 2 Community Edition (CC0)**, en `practica/sonidos/violin/violin-<nota>.mp3`: G3, C4, E4, G4, A4, C5, E5, G5, A5, C6, E6 (`MUESTRAS_VIOLIN`; 1,8 s, mono, mismo volumen, 22 KB cada una; fuente y recorte en su `LEEME.md`). Las notas de en medio salen de la más cercana cambiando `playbackRate` (2 semitonos como máximo). Se bajan al abrir la página y se decodifican con el primer toque; se salta el silencio del comienzo del MP3 (`desde`), así la nota sale al instante. Mientras no estén, suena un arco sintetizado (dos sierras, filtro y vibrato), nunca el tono de antes. Sigue pasando por `SprinkloudSonido.tecla` (una nota apaga la anterior). `servidor-local.js` sirve `.mp3` como `audio/mpeg`. Pruebas: `sonidos_test.js` 19/19 y `violin_laptop.js` sin problemas.

## Afinador de violín (`practica/afinador.html`, ruta `/practica/afinador`)

Pedido de la dueña (28 de octubre de 2026): que alguien que nunca afinó un violín pueda hacerlo solo. Está enlazado en Material, en la columna de violín.
- **Imagen:** el violín de la dueña (`images/violin-partes.webp`, una copia de `App_Sprinkloud/assets/ilustraciones/`), con un SVG encima. **Siempre se ve solo el diapasón de cerca** (`VISTA` = `96 80 232 300`: clavijas, cejilla y la parte de las cintas). La dueña lo pidió así porque en el celular, donde más se usa, el violín entero se veía chico. El nombre de cada cuerda va en vertical, abajo, con su color.
  - Medidas de la imagen (424 × 1064): cejilla en y = 187 y puente en y = 735.
  - Cuerdas de izquierda a derecha: Sol, Re, La y Mi.
  - Clavijas: Re arriba a la izquierda, Sol abajo a la izquierda, La arriba a la derecha y Mi abajo a la derecha (`CUERDAS`).
  - El dibujo tiene afinador fino solo en la cuerda Mi, abajo en el cordal (fuera de la vista). La ayuda lo explica con texto.
- **Libre, sin lección** (pedido de la dueña, 28-oct): el alumno elige qué cuerda afinar entre 4 botones grandes, cada uno con el color de su cuerda (Sol, la más gruesa; Re, la 2.ª; La, la 3.ª; Mi, la más delgada). Cuando la cuerda queda afinada, su botón muestra «✓ afinada». El micrófono se enciende con el primer toque.
  - **Medidor:** **a la izquierda lo grave, en color frío (`--frio`), y a la derecha lo agudo, en color cálido (`--calido`)**. Cada extremo dice qué hacer y debajo, en chico, «grave» o «agudo»: «Ajusta ⬆» a la izquierda y «Afloja ⬇» a la derecha. En las cintas, los extremos dicen solo «Caracol» a la izquierda (grave) y «Puente» a la derecha (agudo), como pidió la dueña: deslizar hacia el puente sube el sonido y hacia el caracol lo baja. El aviso grande toma el mismo color.
  - **Arriba no hay explicaciones** (pedido de la dueña, 28-oct): solo la elección de cuerda, el botón de cintas, el medidor, la nota que suena (sin Hz), «Te escucho», el aviso y una línea corta («Con la clavija, muy poquito» o «Con el afinador fino»). No se dice «pizzicato», porque con el dedo el micrófono casi no oye; las ayudas hablan del arco. **Todas las explicaciones van en las pestañas de abajo**: las cuerdas, ajustar o aflojar, cómo se lee el medidor, cómo girar la clavija y el afinador fino, dónde van las cintas, cómo ponerlas y qué hacer si no escucha. Esas mismas 7 preguntas están en el `FAQPage` del JSON-LD.
  - **Qué dice:**
    - si suena otra cuerda, el nombre de la que suena y dónde está la elegida;
    - «Ajusta» o «Afloja», con la clavija si está a más de 50 cents y con el afinador fino si está cerca (el afinador fino ajusta a la derecha ↻);
    - al terminar cada toque, `finDeGolpe` compara con el anterior y dice «¡Vas bien!» o «Se alejó: gira hacia el otro lado». No se da el sentido de giro de la clavija: el alumno lo descubre con esa tendencia.
  - **Cuándo cuenta como afinada:** ±6 cents en 6 lecturas seguidas.
  - **Lejos o cerca: tres zonas en la barra (21-nov-2026, publicado el mismo día).** La dueña: «el alumno no sabe si está lejísimos de la nota o ya está muy cerca… la barrita es pequeña»; propuso la palabra clavija cuando está lejos y microafinador cuando está cerca.
    - La barra tiene tres zonas, con su nombre debajo: **Clavija · Microafinador · Clavija**. El centro (40 % de la barra) es de 0 a 50 cents; las de afuera van de 50 a 700 cents en escala logarítmica (`aguja()`). La raya recorre toda la barra; antes se quedaba pegada al borde desde 46 cents.
    - El nombre de la zona donde está la raya se enciende (`#zonas li.aqui`). En las cintas, los nombres de las zonas no se ven.
    - Las palabras de los extremos («Ajusta», «Afloja») van arriba de la barra, y la barra ocupa todo el ancho: en un celular de 390 px pasó de 176 a 314 px, y de 46 a 56 px de alto.
    - Lejos dice «⬆ Ajusta» y «Con la clavija, muy poquito.»; cerca, «⬆ Ajusta un poquito» y «Con el microafinador.» (antes «afinador fino»; las pestañas de ayuda de abajo, las preguntas del JSON-LD y los comentarios del código también dicen «microafinador» desde el 21-nov, a pedido de la dueña).
    - Probado con un tono de prueba en la cuerda La a −600, −200, −80, −30, −10, 0, +20, +90 y +400 cents, a 390 px: la raya y la zona encendida corresponden, y nada se sale de la pantalla.
- **Cintas:** botón «✨ Poner las cintas», con un brillo que gira alrededor para que den ganas de tocarlo. Es un borde `conic-gradient` animado con `@property --giro`, y la chispa titila; con movimiento reducido, todo queda quieto.
  - Cinta 1 = Si (dedo 1), cinta 2 = Do (dedo 2) y cinta 3 = Re (dedo 3), en la cuerda La. La explicación está en las pestañas de abajo, no en el botón.
  - **Las cintas 1 y 2 van juntas, pegadas**, porque entre Si y Do (igual que entre Mi y Fa) los dedos se tocan. La dueña lo pidió así para que el alumno no deje espacio entre los dedos 1 y 2. En el dibujo, la cinta 2 va pegada a la 1 (`ANCHO_CINTA` = 12, más ancha que antes) y la cinta 3 va en Re (semitono 5).
  - Se elige la cinta con chips. En el diapasón se ven las 3 cintas, con un círculo donde va el dedo y una flecha.
  - **Qué dice:** «Desliza hacia el puente» si suena grave y «Desliza hacia el caracol» si suena agudo; en la barra, «Al puente ⬇» y «Al caracol ⬆». Cuando la nota da, avisa que se pegue la cinta derecha, de lado a lado (±10 cents en 5 lecturas).
- **Detección (para que el dispositivo sí escuche el violín):**
  - La nota la saca **pitchy 4.1.0** (MIT, github.com/ianprime0509/pitchy, método McLeod), copiado en `practica/vendor/pitchy.js`, con su dependencia **fft.js 4.0.4** (MIT) en `practica/vendor/fft.js`. Va copiado en el sitio, sin depender de un CDN.
  - Se carga con `<script type="module">` y queda en `window.PitchDetector`. Una lectura vale si la claridad es de 0,88 o más. Si pitchy no cargara, queda la autocorrelación propia como respaldo.
  - El micrófono se pide sin cancelación de eco, sin supresión de ruido y sin control de ganancia. Si el navegador no lo acepta, se pide el micrófono normal.
  - Antes de analizar pasa por un filtro pasa altos de 120 Hz, que quita el zumbido.
  - Escucha muy bajito: el umbral es de 0,0015 RMS, porque el pizzicato suena poco.
  - Usa la mediana de las últimas 5 lecturas. Corrige la octava de arriba o de abajo (±1200 cents).
  - Al volver a la página, reanuda el audio (`visibilitychange`), porque el celular lo suspende.
  - **Barra «🎤 Te escucho»:** muestra el nivel del micrófono.
  - Si no oye nada en 7 s, aparece «No te escucho bien»: acercar el celular a un palmo, tocar más fuerte y no tapar el micrófono.
- **SEO:**
  - título, descripción de 143 caracteres, canonical, Open Graph y Twitter;
  - una frase de introducción visible;
  - la sección «Cómo afinar el violín», con 4 preguntas plegables;
  - JSON-LD con `WebApplication`, `BreadcrumbList` y `FAQPage` con esas mismas preguntas;
  - entrada en el `sitemap.xml`.
- **«Escuchar la nota»:** suena un tono de referencia de 2 s.
- **Cómo se probó:** con un oscilador en lugar del micrófono (`getUserMedia` reemplazado en Playwright), a 1280 × 800 y a 390 × 844, sin desplazamiento horizontal. Se probaron las 4 cuerdas afinadas, un tono a volumen 0,008 (se detecta) y el silencio (a los 7 s sale el consejo). Falta probarlo con un violín de verdad.

## Células rítmicas (`practica/ritmo.html`)

- App de pantalla completa: el `body` mide 100dvh (flex en columna, sin scroll de página) y reparte el alto entre `.app` y el pie de página, que es una sola línea delgada con los íconos y el copyright. Solo el lienzo tiene scroll propio cuando hay muchos compases. Incluye banco de células (Rítmicas, Largas, Silencios), partitura en compases de 4/4, reproducción con metrónomo y cuenta previa, y dictado rítmico.
- Estilo de la app con modo oscuro; cabecera con Volver, el título y la marca Sprinkloud.
- Cada célula muestra su sílaba de la guía (`SILABAS`, botón «Sílabas» para ocultarlas). Mientras suena, el círculo marca el pulso y la línea de texto queda vacía.
- **Lienzo vacío limpio** (1-dic-2026, la dueña: «cuando eso se queda vacío dice mil cosas ahí, no quiero nada, lo quiero limpio»). Sin células, `renderScore` no muestra nada. Se quitaron «Aquí se arma tu ritmo», la frase de ayuda, los botones de ejemplo (`EXAMPLES`, borrado) y la lista de ritmos latinos, con su CSS (`.empty`, `.examples`, `.latinos`, `.example`). Los ritmos latinos siguen en la lista «Ritmos latinos…» del banco de tarjetas y en `/practica/ritmo/latinos`. `copiar_motores.py` regeneró `App_Bosque/js/motores/ritmo.js`. Sin subir todavía.
- **Consigna** (`.consigna`, 26-oct-2026), una franja ocre entre los controles y la partitura: «👏 Crea tu ritmo con las tarjetas, dale ▶ y palméalo a tiempo: una palmada en cada nota cuando se ilumina». La dueña la pidió porque los alumnos no entendían que tienen que palmear a tiempo. Es la única frase de ayuda fija de la app, y en modo Pizza se oculta.
- Figuras en negro (`--figura`; en modo oscuro, blanco). El resaltado de lo que suena es suave: el compás toma un tinte ocre muy leve y la figura que suena cambia a ocre (sin brillo). Junto a un silencio se deja más aire (`need` 34) para que se lea cada medio pulso. Los compases no llevan el rótulo "Compás N": solo "faltan X" cuando están incompletos y su basurero. Las tarjetas de la paleta no tienen número ni flecha: al tocarlas se añade la célula y suena.
- Pocas opciones: metrónomo siempre activo y cuenta de 4 tiempos en cada play, también en el dictado (sin botones); un solo círculo (`#pulso`) muestra un reloj en reposo, la cuenta previa 1-2-3-4 y después el pulso. Sin frases de ayuda ni "Pulsa reproducir…". Controles: tempo, Repetir y el botón "Pizza"; cada compás tiene su basurero (`removeBar`). Ya no hay botón para borrar todo. Sin Deshacer, Vaciar, Marcar tempo ni barra de estado: los avisos salen en la línea de arriba (`flash`). Retroceso quita la última célula.
- Panel de tarjetas plegable (`plegarPanel`, asa "Tarjetas"): en computadora se pliega a una franja de 40 px a la izquierda; en celulares baja y queda solo el asa. El estado se guarda en `localStorage` (`sprinkloud-ritmo-v1-panel`) y el contenido plegado queda `inert`.
- **Modo pastel** (botón "Pizza"): la paleta muestra solo las células de un pulso (`esDeUnPulso`: 9 rítmicas y 3 de silencios) y oculta pestañas, ayuda y dictado. Al tocar una tarjeta, el lienzo muestra la pizza del club (`images/pizza.webp`, la misma de la app; `pastelHTML`) cortada en una parte por figura, proporcional a su duración, empezando a la izquierda y en el sentido del reloj (un cuarto = arriba a la izquierda); los silencios dejan el plato vacío con borde punteado. Con play, tras la cuenta de 4, la célula suena 4 veces (un compás) y se pinta en ocre la parte que suena y su figura. El botón "Pizza" es siempre celeste (`--celeste`; más oscuro cuando está activo) para que se note que es importante (`activate` con `data-sl`). En celulares el pastel y la figura van lado a lado.
- Las figuras suenan con un tono tipo piano sintetizado (`pianoVoice`): Do5 en el pulso y Sol4 a contratiempo.
- En celulares la paleta ocupa como máximo 38vh y la frase de ayuda se oculta, para que el lienzo sea lo más amplio posible.

## Libro 5 sin desfase (15-dic-2026, publicado)
La dueña revisó el libro 5 («no puedo estar encontrando los mismos errores a cada rato»): cada lección practica lo que su libro enseña, con sus palabras, y nada que no se haya enseñado. Se compararon la hoja, la app del botón, el bosque y el objetivo de la guía de las lecciones 38 a 46.
- **Hojas (`practica/hojas.html`, `ejerciciosDe`):**
  - 39: progresiones a acordes solo en Do y Sol mayor (el «Lo logré»; antes también Re y Fa); los grados, en Do, Sol y Fa.
  - 40: + «¿Qué nota sube en la armónica?» (estaba en la 41).
  - 41: sin «Completa la escala menor armónica» ni «¿Qué nota sube…?» (son de la 40). Tipos nuevos `progresionMenor` («Escribe i – iv – V – i», en Mi, Re o La menor) y `segundaAumentada` («De la 6 a la 7 de la armónica»: las dos notas, 3 st y «2ª aumentada»). «¿En mayor o en menor?» pasó a «¿Mayor o menor? Di la tonalidad» (la respuesta es la tonalidad, como el libro).
  - 42: tipos nuevos `seisAcordes` (I, IV, V; vi, ii, iii, en el orden del libro), `iiVI` y `cambiaVecina` («De Do mayor a Sol mayor: Fa pasa a Fa♯»; hasta 3 alteraciones).
  - 43: + «¿Qué notas de la escala se quitan?» (la 4 y la 7; la 2 y la 6).
  - La 41 del `GUIA` de la hoja y de `leccion.js`: «Progresiones menores», con la meta nueva del libro.
  - **Lo que faltaba (la dueña: «agrega lo que falta»):** los 3 ejercicios del libro sin uno igual en la hoja, con las respuestas calculadas:
    - 38: `T.puntoComa` («¿Punto final o coma?»): «En Re mayor: La → Re» → Punto final; «Semicadencia» → Coma. Termina en el I = punto final, en el V = coma (V → I, I → V o IV → V en Do, Sol, Fa y Re; sin la plagal, que el libro llama «final suave»);
    - 39: `T.notasAcorde` («Las notas de cada acorde»), el primer ejercicio: «vi en Do mayor» → La · Do · Mi (I, IV, V y vi en Do y Sol mayor);
    - 42: `T.vecinas` («Las vecinas»): «☐ ← Sol → ☐» → Do (un bemol más, a la izquierda, como en el círculo del libro) y Re (un sostenido más). Tonalidades de hasta 3 alteraciones.
- **Entrenador de oído (`oido.html`):** «¿Tensión o reposo?» (`reposo.crear(o)`) usa solo los acordes aprendidos: en la 38, I, IV y V; el vi desde la 39 y el V7 desde la 51 (antes la 38 ya tocaba vi y V7). La lección sale de `?semana=` o `?etapa=&leccion=` (`SEMANA`, la misma cuenta de `leccion.js`) y viaja en `crear({ semana, … })`; sin lección suena todo, como antes.
- **Círculo (`circulo.html`):** modo nuevo «ii – V – I»: se tocan los tres en orden y se corrige al final (verde la progresión, rojo lo que no es, el orden en el veredicto y la regla).
- **Pruebas:** `pruebas/hojas_test.js` recalcula los 7 tipos nuevos con las cuentas del libro (`progMenor`, `seis`, `iiVI` de `comprobar_soluciones.js`, intervalo y escalas): 4800 hojas, 0 errores; `revisar_hojas.js`: 0 hallazgos. En el navegador a 390 px: hojas 40, 41, 42 (piano) y 43 (violín), oído en la 38 (300 preguntas sin vi ni V7) y el modo ii – V – I (una ronda bien y una mal), sin desbordes ni errores.
  - Los 3 tipos de «lo que faltaba» tienen verificador en `hojas_test.js` con las comprobaciones del libro (`puntoComa`, `notas:<tónica>` y `vecinas`, nuevas en `Libro_Sprinkloud/herramientas/comprobar_soluciones.js`, que ahora también revisan esos 3 ejercicios del libro): 4800 hojas, 0 errores (23 680 respuestas recalculadas). `revisar_hojas.js 320,390 38-43`: 0 hallazgos. En el bosque (preguntas sueltas, 320 y 390 px) los 3 salen con opciones válidas y sin errores.

## Portadas de los libros con márgenes (15-dic-2026, publicado)
- `sitio/img/libro1.webp` … `libro7.webp` se rehicieron desde las portadas nuevas de piano (`Libro_Sprinkloud/salida/piano/portada-libroN.jpg`, 520 × 832): el subtítulo «Libro N · …» iba de lado a lado y en los libros 4 y 5 tocaba los bordes; ahora respeta los márgenes y en 4 y 5 va en dos líneas. Mismo tamaño y nombre, así que `index.html` no cambia.
- `node herramientas/comprobar_portadas.js` (en `Libro_Sprinkloud`) avisa si una de estas copias queda vieja, y con `ACTUALIZAR_SITIO=1` la rehace.

## Lección 53: el jónico desde cualquier nota (15-dic-2026, publicado en f24fd32)
- **Pedido de la dueña:** la hoja de la etapa 7, lección 1 preguntaba por los 7 modos y el libro enseña solo el jónico. Ahora la práctica pide el jónico desde distintas notas (ver `Libro_Sprinkloud/CLAUDE.md`).
- **`practica/hojas.html`:** `T.escalaMayor` y `T.errorEscala` aceptan `jonico: true` (título «Completa el modo jónico», ítems «<X> jónico»). La semana 53 lleva el jónico desde Sol, Do, La, Fa, Si♭ y Mi♭ (3 para completar y 2 para «Encuentra la nota mal») y «¿Tono o semitono?». Fila 53 de la copia de la guía (`/*GUIA*/`): el objetivo nuevo.
- **`practica/modos.html`:** en la sección de datos, `JONICO_RAICES`, `jonicoDesde(raiz)` (notas escritas con su alteración) y `jonicoFalta(azar)` (la nota que falta, opciones ♭ / natural / ♯ y la regla). El ejercicio nuevo es «Completa el jónico» (`falta`). En la lección 53 (`prepararLeccion`) se ven solo `falta` y, en piano, «Toca el modo» y «Formar en el piano»; «Toca el modo» usa como notas de partida [Do, Re, Fa, Sol, La] cuando solo se conoce el jónico.
- **`practica/leccion.js`:** meta de la 53, `MODOS_LECCION[53] = 'falta'` y sus pasos («Mira el jónico», «¿Qué nota falta?», «Toca tu respuesta»).
- **`pruebas/hojas_test.js`:** «Encuentra la nota mal» acepta «X jónico:».
- **Comprobado:** `hojas_test.js` (4800 hojas, 0 errores), `revisar_hojas.js` (0 hallazgos) y en vivo la hoja y la app (piano y violín, 390 px, sin errores de consola). Se copió al bosque con `copiar_motores.py`.
- **Lecciones 54 a 59, el mismo día (publicado):** como la lección 53 ya no muestra los 7 modos, «¿Qué modo es?» pregunta y ofrece solo los modos aprendidos (`T.queModo` en la hoja, `ver` en `modos.html`). «La nota característica» sale en la hoja desde la lección 55, y la pista de «De oído» la nombra desde ahí (el libro enseña el término en el mixolidio). En una lección, «Toca el modo» parte de Do, Re, Sol o La, como los ejercicios del libro.

## Hojas: «Toca en el violín» y ritmo siempre (1-dic-2026)
- **La dueña:** «ritmo, haz algo que constantemente tiene que estar practicando el alumno»; «deja cada lección con ejercicios coherentes donde el alumno interiorice lo que va aprendiendo».
- **`T.enElViolin({ s })`:** va al final de **todas** las hojas de violín.
  - Sale el nombre de una nota; el alumno la toca en el mástil (la imagen de la app, `mastilTocable`, recortada a la primera posición para que los círculos sean grandes) y escribe el dedo.
  - Las notas salen de `NOTAS_VIOLIN`: `[cuerda, semitonos, dedo, nombre, desde qué lección]`. Es el mismo camino de «En el violín» de los libros:
    - 1: las cuerdas al aire;
    - 2 a 5: las cuerdas La, Re, Sol y Mi;
    - 24: el dedo 4 (21-dic-2026, publicado; antes, 22);
    - 25 y 26: los primeros sostenidos (Fa♯ y Do♯); 32: Sol♯ (21-dic-2026, publicado: la dueña no quiere sostenidos antes de su lección; `CUERDAS.Mi` y la hoja 21 van con Fa natural);
    - 31 y 33: los dedos bajos.
  - Pesan más las nuevas de la lección.
  - Si la nota está en dos lugares, vale cualquiera, y el dedo es el del lugar tocado.
  - Al revisar, el mástil se marca verde o rojo, y debajo va dónde está la nota.
- **Ritmo siempre:** desde la lección 2, si la hoja no trae «Escribe las sílabas», se agrega un repaso con las figuras que el alumno conoce hasta esa lección (`celdasHasta`). Vale para piano, violín y el bosque.
- **Comprobado:**
  - los 27 lugares de `NOTAS_VIOLIN` (nota y dedo) recalculados con teoría;
  - `hojas_test.js`: 3600 hojas, 0 errores;
  - `revisar_hojas.js` a 320 y 360 px, las 60 lecciones en piano y violín: 0 hallazgos;
  - tocar y revisar probado en el navegador.
- Se copió al bosque con `copiar_motores.py`. **Publicado el 1-dic-2026.**

## Hojas y app al día con la revisión de los libros con las fuentes (7-dic-2026)
- Viene de la revisión de los libros con los 4 libros de teoría que bajó la dueña (`Libro_Sprinkloud/revision-fuentes-2026-12-07.md`). La práctica pide lo mismo que el libro.
- **`hojas.html` (`ejerciciosDe`):**
  - **27:** «¿2ª o 3ª?», por su lugar en el pentagrama (`T.elegir`).
  - **41:** «¿En mayor o en menor?»: con la armadura, la última nota y la 7 subida. El título no puede ser «¿Mayor o menor?», porque ya es el de los modos (lección 60) y la prueba los confundiría.
  - **45:** «¿El pulso se parte en 2 o en 3?».
  - **48:** el metrónomo solo con los tipos `min` y `rapido`, sin dividir (medio minuto, un segundo), como pide la regla del 10-nov.
- **`pruebas/hojas_test.js`:** 3 verificadores nuevos que recalculan con teoría los ejercicios de arriba. Resultado: 4800 hojas, 0 errores. `revisar_hojas.js` a 320 y 360 px en 27, 41, 45 y 48: 0 hallazgos.
- **`leccion.js`:**
  - **`ESPECIAL[44]`:** «Improvisar con la pentatónica» abría el juego de leer una nota cualquiera. Ahora toca las pentatónicas de la lección, como la 43: en piano, Do mayor y La menor; en violín, La menor y Re mayor.
  - **Metas:** la 19, la 44, la 52 y la 53 dicen ahora el «Lo logré» del libro.
  - Probado en el navegador: piano y violín, a 360 y 1280 px, sin errores.
- **Bosque:** se corrió `App_Bosque/herramientas/copiar_motores.py`; solo cambiaron `hoja.js` y `leccion.js`.
- **Falta:** que la dueña lo revise y diga «upload».

## Temas nuevos de los libros, apps de 47, 49 y 52 y el 🔊 de las melodías (8-dic-2026)
- **La dueña aprobó** las propuestas de la revisión con las fuentes: los temas que faltaban, las prácticas que faltaban y el botón para escuchar. El detalle está en `Libro_Sprinkloud/revision-fuentes-2026-12-07.md`, sección 6.
- **`hojas.html`, tipos nuevos** (en `T`, antes de la anacrusa):
  - `sincopaContratiempo` («¿Síncopa o contratiempo?», reemplaza a `T.sincopa`, que se borró; la usaba solo la 18);
  - `invertir` («Invierte el intervalo»);
  - `cadencia({tonicas})` («¿Qué cadencia es?»);
  - `sensible({tonicas})` («¿Cuál es la sensible?»);
  - `tresillo` («¿Cuántos sonidos en cada pulso?»);
  - `dacapo` («Sigue los signos»: el orden de los compases con D.C., D.S., Fine y Coda).
  - Los dibujos llevan `aria-label` (lo leen los lectores de pantalla y lo usa la prueba). `tipoRitmo(p)` dice síncopa, contratiempo o ninguno, contando en corcheas.
- **`ejerciciosDe`:**
  - 12 suma «¿Tiempo fuerte o débil?» (`T.elegir`);
  - 18 usa `T.sincopaContratiempo`;
  - 29 suma `T.invertir`;
  - 38 suma `T.cadencia` (Do, Sol, Fa y Re);
  - 40 suma `T.sensible`;
  - 45 suma `T.tresillo`;
  - 49 suma `T.dacapo`.
- **🔊 en «Lee la melodía»** (`tocarMelodia(barras, boton)`): botón redondo de 44 px junto al título, sin texto (`aria-label` «Escuchar», clase `no-print`). El `AudioContext` se crea con el toque (también `webkitAudioContext`), para que suene en el iPhone. Otro toque para y vuelve a empezar. La negra dura 0,6 s.
- **Entrenador de oído (`oido.html`):** dos ejercicios nuevos, con su ruta:
  - `dinamicas` (`/practica/oido/dinamicas`, lección 47): «p → f» o «f → p», crescendo o diminuendo, legato o staccato;
  - `forma` (`/practica/oido/forma`, lección 49): AB, ABA o AAB.
  - Cada paso de `tocar()` acepta ahora `[notas, duración, volumen, cuánto suena]`.
- **Acordes (`acordes.html`):** el modo `componer` («Acompaña con I, IV y V»; `prepararLeccion('componer')`, lección 52).
  - Muestra una melodía de 4 compases en Do mayor (blanca + dos negras y la redonda final en Do). La blanca está en un solo acorde: Mi → I; Fa o La → IV; Re o Si → V.
  - Debajo de cada compás van los botones I, IV y V. «Revisar» se habilita con los 4 elegidos. La corrección es al final: verde o rojo, y desde la segunda revisión los rojos muestran su acorde y aparece la regla («Mi → I · Fa → IV…»).
  - 🔊 toca la melodía con los acordes elegidos.
  - En pantallas de menos de 460 px van 2 compases por renglón.
- **`leccion.js`:**
  - 52 → `prepararLeccion('componer')`, con sus pasos («Mira la blanca.», «Elige I, IV o V.», «Toca Revisar.»);
  - **las 60 metas son el «Lo logré» del libro en infinitivo**;
  - el `GUIA` de `hojas.html` tiene el mismo objetivo en tercera persona (47 cambiaron).
- **Pruebas:**
  - `hojas_test.js` tiene verificadores para los 7 títulos nuevos (el de «Sigue los signos» simula los saltos): 4800 hojas, 0 errores. `revisar_hojas.js` 12 a 50: 0 hallazgos.
  - En el navegador, a 320, 390 y 1280 px (47, 49, 52 y el 🔊 de la hoja 13): sin errores y nada se sale de la pantalla. Se repite con `node pruebas/probar_practicas_nuevas.js`, que abre su propia ventana de Chrome y necesita `servidor-local.js` en 8010.
- **Bosque:** `copiar_motores.py` corrido. En `App_Bosque`, `Sonido.tocar` acepta el volumen y el largo, y `css/app.css` le da estilo al 🔊 de la hoja.
- **Falta:** que la dueña lo revise y diga «upload».

## Las tres escalas menores en la hoja de la lección 40 (1-dic-2026)
- La lección 40 practica la natural, la armónica y la melódica: `MELODICA`; `T.escalaMayor({ melodica: true })`, que va «Subiendo»; `T.queSubeMelodica` (la 6 y la 7) y `T.queMenor` («¿Qué escala menor es?», con 6 combinaciones distintas de tónica y tipo).
- El tema y la meta de la 40 cambiaron también en el `GUIA` de `hojas.html` y en `leccion.js`; `copiar_motores.py` los pasó al bosque.
- `pruebas/hojas_test.js` comprueba los tres ejercicios nuevos con la teoría de los libros: 6000 hojas, 0 errores. **Publicado el 1-dic-2026.**

## Hojas de práctica (`practica/hojas.html`)

Hojas de teoría para escribir: una por cada semana de la guía de Sprinkloud (48 semanas, ver `Registro_Sprinkloud/guia-teoria-musical.md`). Sirven para resolver en el dispositivo o para imprimir en A4.

- **Poco texto (27-nov-2026, la dueña: «título corto, sin subtítulos, no repetir lo mismo: el usuario se cansa antes de empezar»):**
  - **La hoja:** muestra solo «Etapa · Lección» y el tema. Se quitaron el objetivo de la guía (`g[3]`) y el párrafo de presentación de la página.
  - **Cada ejercicio:** un título corto y los ítems. «Hoja pautada / rayada» se ve solo al imprimir.
  - **Consignas:** casi todas son `null`. Solo quedan las que dan un dato que no está en el título: «Así: Rem», «Así: I, vi», «T-T-S-T-T-T-S», «● = un sonido», «Escalón 1: el más grave · 8: el más agudo», «Pentatónica de Do: …» y «Todos empiezan en Do».
  - **Los ítems no repiten la pregunta del título:** por ejemplo, «2 negras» y no «¿Qué figura sola dura lo mismo que 2 negras?».
  - **Para un ejercicio nuevo:** si hace falta explicar, primero se busca un título más claro.
  - `pruebas/hojas_test.js` usa los títulos nuevos.
- **Libros 1 y 2 sin desfase (27-nov-2026):** cada hoja pide solo lo que el libro ya enseñó.
  - **3:** «¿En qué pulso está el silencio?» (`T.dondeSilencio`).
  - **4 y 5:** sin pentagrama. Usan `T.elegir` («¿Agudo o grave?», «Sol o mi», «¿Sube, baja o se queda igual?») y `T.subeBajaEscalera`.
  - **5, «Escribe la melodía» (27-dic-2026, la dueña):** dice «salta arriba / salta abajo». Con «sube», «empieza en mi, sube» lleva a fa, no a sol.
  - **7:** «Toca donde va la nota» por lugar (`dibujar` con `porLugar`: «Línea 2»).
  - **9:** solo do, re y mi.
  - **11:** `leerNumero` acepta «½», «medio» y «2 y medio».
  - **12 y 14:** sin la blanca con puntillo (`conPuntillo: false`).
  - **13:** 4 compases.
  - **2, 3 y 11:** sin la cifra 4/4 en «Escribe las sílabas» (`cifra: false`).
  - **El dictado de `ritmo.html`:** usa las tarjetas de la lección aunque sean menos de 4.
  - **`leccion.js`:** las metas de 1 a 14 y de la 27 son las del «Lo logré» del libro, y el paso de la lección 1 dice «Tambor en cada pulso».
  - `Registro_Sprinkloud/Guia.js` (la guía de los maestros) no se tocó.
- **Intervalos en dos pasos (27-nov-2026), como en los libros:**
  - En las semanas 27, 28 y 29, «Nombra el intervalo» lleva arriba el ejemplo de su lección (`dosPasos()`, clases `dp-*`): 1 · Notas → el número; 2 · Semitonos → el nombre.
  - Va sin consigna ni subtítulo. La dueña: «solo un título corto y de ahí el ejemplo; tanta letra y explicación cansa».
  - Cada ítem pide notas, semitonos y nombre.
  - El piano virtual (modo «Intervalos») dice también las notas contadas («Sol, La, Si = 3 notas · 4 semitonos»).

**Datos y parámetros**
- `GUIA`: semana, etapa, tema y objetivo. Se copia de `Registro_Sprinkloud/Guia.js`, reemplazando el arreglo que sigue a `/*GUIA*/`. Si cambia la guía, hay que volver a copiarlo.
- Parámetros de la URL:
  - `?semana=N`;
  - `&i=piano|violin`: en piano se agrega la clave de fa;
  - `&v=N`: variante. "Otra hoja" suma 1 y genera otros ejercicios con la misma semilla, así que el mismo enlace muestra siempre la misma hoja.

**Ejercicios**
- Los tipos están en `T`:
  - notas: nombrar, dibujar (se toca el pentagrama), línea o espacio, sube o baja;
  - ritmo: sílabas (Kodály, Takadimi), duración, pulsos que faltan;
  - secuencias de notas, tono o semitono, intervalos;
  - escalas mayor y menor, armaduras, círculo de quintas;
  - triadas, qué acorde es, armonizar, grados, relativas, pentatónica, V7, inversiones;
  - términos.
- `ejerciciosDe(semana, instrumento)` dice qué lleva cada semana.
- **Solo ejercicios que se pueden resolver aquí y revisar** (pedido de la dueña, 23 de octubre de 2026). Se quitaron las preguntas abiertas con renglones ("dibuja un círculo…" en un cuadro de texto) y los pentagramas en blanco, que en el celular no se podían usar.
- **Semanas sin hoja:** `SIN_HOJA = [1, 41, 43, 46, 48, 51]` (antes del 29-oct: 1, 38, 40, 43, 45 y 48) (pulso con el cuerpo, improvisar, dictado melódico, la forma, dos contra tres, componer). No tienen un ejercicio escrito lógico, así que la página muestra un aviso, el selector dice "(sin hoja)" y se ocultan Otra hoja, Imprimir y Revisar. Esas semanas se practican solo con su app. La misma lista está en `Registro_Sprinkloud/maestros/Maestro.html` y `Reporte.html`, que no mandan el enlace de la hoja en esas semanas.
- `el()` aplana los hijos con `flat(Infinity)`. Antes aplanaba un solo nivel, y las secuencias y escalas (semanas 9, 10, 22, 27, 28, 29 y 35) mostraban "[object HTMLSpanElement]" en vez de las notas y los campos.
- La teoría se calcula; no hay respuestas escritas a mano:
  - `arriba(nota, pasos de letra, semitonos)` deletrea bien cada nota;
  - `escala`, `triada` y `tipoGrado` salen de ahí.
- `distintos()` evita repetir preguntas dentro de una hoja.

**Revisar y mostrar respuestas**
- "Revisar" corrige cada respuesta:
  - `leerNota` acepta "re bemol", "Reb", "D♭" y "C#";
  - `leerAcorde` acepta "Rem", "re menor", "Si°" y "Si dim";
  - `leerNumero` acepta "0,5" y "1/2";
  - las sílabas se comparan sin espacios ni guiones.
- "Ver respuestas" muestra las soluciones, para el maestro o la familia.

**Impresión**
- Oculta los controles y muestra "Nombre" y "Fecha".
- Cada ejercicio indica si se escribe en hoja pautada o rayada.
- Los pentagramas y renglones quedan vacíos para escribir a mano.

**Probado (22 de octubre de 2026)**
- Las 48 semanas × 2 instrumentos × 3 variantes se arman sin errores.
- Las 938 soluciones se aceptan y "zzz" se rechaza.
- Sin desborde horizontal a 375 px en ninguna semana.
- El dibujo acierta en la línea o el espacio correcto.

VexFlow le pone ancho en línea al SVG. `pentagrama()` lo quita para que el CSS lo escale.

## Partituras con acordes (`practica/partituras.html`)

App pública (pedido de la dueña, 23 de octubre de 2026) para ver canciones de dos formas: **notas** (los nombres Do, Re, Mi en recuadros por compás, cada uno del ancho de lo que dura) o **partitura** (pentagrama con VexFlow, clave de sol y armadura). Para piano y violín.

**25 de octubre de 2026, por pedido de la dueña:**
- Se quitó el editor ("Escribir o editar la partitura") por ahora; su código está en el historial de git (commit `a33e1ab`). Sin editor tampoco se guarda nada desde la página; la biblioteca de la hoja se sigue leyendo.
- Abre en la vista **Notas**; el botón "Notas | Partitura" va primero.
- Los acordes se ven siempre (se quitó "Con / Sin acordes").
- Solo botones, sin textos alrededor: cada control tiene su nombre en `aria-label` para lectores de pantalla.

**Ver**
- Tonalidad: se transpone desde la tonalidad original con `mover(nota, pasos de letra, semitonos)`, la misma idea que `arriba()` de las hojas, así que cada nota queda bien deletreada; `simplificar()` evita dobles alteraciones. Se mueve hacia el lado más cercano (máximo 6 semitonos).
- Acordes: en letras (C, Am, G7) sobre la nota donde cambian; en el pentagrama son `VF.Annotation`.
- Las alteraciones se dibujan según la armadura y lo que ya se alteró en el compás (`armadura()`, becuadro cuando hace falta).
- Escuchar: WebAudio, melodía en triángulo y el acorde suave por debajo; en la vista de notas se ilumina la que suena.

**Canciones del club** (`CANCIONES`): 28 en total, todas tradicionales o clásicas (dominio público), porque la app es pública.
- 23 de octubre de 2026: 10 en Do mayor y 10 en Sol mayor (infantiles, villancicos y tradicionales).
- 25 de octubre de 2026: 8 clásicas famosas que suenan en películas, series y videojuegos: Para Elisa, En la gruta del rey de la montaña, Quinta sinfonía, Pequeña serenata nocturna, Marcha turca, Greensleeves, Korobéiniki (la música del Tetris) y Marcha fúnebre de Chopin (La menor y Do menor; `leerCancion()` acepta `C`, `G`, `Am` y `Cm`).
- **No van canciones con derechos de autor:** la dueña pidió cumbias argentinas, Disney, bachatas y bandas sonoras, pero publicar sus melodías en una página abierta expone al club a reclamos. Feliz Navidad, Mi burrito sabanero y Cielito lindo (en México los derechos duran 100 años después del autor) tampoco.
- Solo se agregan melodías que se puedan escribir con seguridad; mejor menos y correctas.
- **Todas son covers** (pedido de la dueña, 25 de octubre de 2026): `AUTORES` da el autor original de cada una (`[texto, es una persona]`). La hoja dice "Cover · original de Ludwig van Beethoven" o "Cover · canción tradicional francesa"; las tarjetas de la biblioteca también. Decir "cover" da crédito, pero no da permiso para publicar canciones con derechos de autor: la regla de dominio público sigue.

**Pendiente: covers con derechos de autor en MuseScore** (acordado el 25 de octubre de 2026, por probar). Las canciones con derechos (cumbias, Disney, bachatas, bandas sonoras) no van en esta app. Se arreglan a partir de un audio, se escriben en MusicXML, la dueña los revisa y los sube a una cuenta del club en MuseScore, que tiene licencia con las editoriales. Aquí solo va una sección "Covers del club en MuseScore" con enlaces; para incrustarlos hay que permitir `frame-src` de musescore.com en la CSP.

**SEO de las canciones** (25 de octubre de 2026)
- Cada canción es una página para Google: `seo()` pone título ("Para Elisa – cover fácil para piano y violín | Sprinkloud"; sin "| Sprinkloud" si pasa de 65 caracteres), descripción, canónica, Open Graph y una ficha `MusicComposition` (JSON-LD, con `composer` si el autor es una persona).
- La portada `/practica/partituras` muestra la primera canción pero conserva su dirección y su SEO.
- La canónica y `og:url` no van fijas en el HTML: con una fija, Google tomaría todas las canciones como copias de la portada.
- Las tarjetas de la biblioteca son enlaces (`<a href="/practica/partituras/<id>">`) que Google puede seguir.
- Las 28 canciones están en `sitemap.xml`. Al agregar una canción, sumarla al sitemap.
- Van en el código, en un formato corto: `[Acorde]Nota+octava:duración` (por ejemplo `[G7]B4:8.`), `r` = silencio, `.` = puntillo, `|` separa compases. `leerCancion()` las convierte. `ana` = anacrusa en negras (Cumpleaños feliz, Oh Susana, Cuando los santos…).
- Se abren por su nombre (`/practica/partituras/noche-de-paz`) y salen primero en la biblioteca, aunque la hoja esté vacía o sin conexión. Si un maestro guarda una, queda como copia suya en la hoja.
- Al agregar una, revisar que cada compás sume lo que pide el compás (el primero suma la anacrusa) y que el rango no baje de Sol3, la nota más grave del violín.

**Biblioteca** (hoja "Partituras" de la planilla del sistema)
- La API es el proyecto de maestros de Apps Script (`Registro_Sprinkloud/maestros`, sección 8): `?api=partituras` (lista pública), `?api=partitura&id=` (una) y `POST` con `{accion: "guardarPartitura", clave, partitura}`. El POST va como `text/plain` para no disparar el permiso CORS.
- Guardar exige la clave de un maestro: el maestro pega el enlace de su panel (`?m=...`) una vez y queda en `localStorage` (`sprinkloud-maestro-clave`). Si la clave deja de valer, se borra y se vuelve a pedir.
- Si un maestro guarda una partitura de otro, se guarda como copia suya; la original no cambia.
- El servidor valida todo (listas cerradas de compases, duraciones y tipos de acorde, notas de 0 a 6 con octava 2 a 7, máximo 800 notas) y descarta cualquier campo que no conozca.
- La CSP permite `connect-src` a `script.google.com` y `script.googleusercontent.com` solo por esta app.
- **Píxel de Meta (4-nov-2026)**, al principio de `sitio/app.js`, en todas las páginas que cargan ese archivo. Usa el conjunto de datos «Sprinkloud Dec 25» (`1454418059537261`), el mismo que recibe las compras del sistema de registro.
  - Registra PageView, InitiateCheckout al tocar un enlace `ppls.me` (con plan y valor del primer pago: 40, 74 o 102) y Contact al tocar WhatsApp, también desde Anita (`wa()`).
  - Lo usa la campaña de ventas (`Marketing_Sprinkloud/campana-ventas-nov-2026.md`).
  - La CSP permite `connect.facebook.net` (en script y connect) y `www.facebook.com` (en img y connect).



## 60 lecciones y 5 apps nuevas (29 de octubre de 2026, revisión de la dueña; publicado el 29-oct)
- La guía tiene 60 lecciones en 7 etapas (`leccion.js` `ETAPAS = [6, 8, 13, 10, 9, 6, 8]`): la vieja «Más notas» se separó en 4; la etapa 4 suma el orden de los sostenidos (32), el de los bemoles (33) y las inversiones (36); el círculo de quintas está en la etapa 5 (42); la 6 ya no tiene «Dos contra tres»; la 7 son los modos griegos (53 a 60). Los temas y metas de esas 4 dicen «piano / violín»; `para()` en `leccion.js` y `parteDe()` en `hojas.html` muestran solo lo del instrumento.
- Notas del juego en las 4 nuevas (solo las nuevas): piano 20 líneas de la clave de fa, 21 líneas y espacios, 22 líneas adicionales en clave de sol (la, si, Do central, la, si), 23 líneas adicionales en clave de fa (fa, si, Do central, re, mi); violín 20 cuerda Sol, 21 cuerda Mi (sin Fa♯: el juego usa naturales), 22 líneas adicionales abajo, 23 arriba.
- Hojas nuevas para las lecciones 20 a 23 (distintas en piano y violín); las demás se corrieron +3. `hojas.html` copia la guía de `Registro_Sprinkloud/Guia.js` (el script del 29-oct la regeneró).
- **Piano virtual, modo «Intervalos»:** se marca una tecla y pide un intervalo hacia arriba («Desde Do, toca una 3ª mayor»). Al acertar suenan las dos notas, salen en el pentagrama y cada tecla avanzada, blanca o negra, muestra su número; si se equivoca, dice qué intervalo tocó y muestra la cuenta en rojo. En las lecciones de intervalos (27, 28 y 29) `leccion.js` lo abre con sus intervalos (`INTERVALOS`).
- `oido.html` cita las lecciones por etapa y lección (no por semana).
- **App nueva `practica/armaduras.html`** (en Material, junto al entrenador de oído): 5 ejercicios con botones esponjosos y el pentagrama en papel claro (VexFlow):
  - **Orden de los ♯ / ♭:** tocar las alteraciones en orden; cada acierto aparece en la armadura.
  - **¿Qué tonalidad?:** una armadura y 4 tonalidades mayores.
  - **¿Cuántas alteraciones?:** una tonalidad y de 1 a 7.
  - **Relativa menor.**
  - Debajo de cada respuesta va la regla escrita a mano («Último sostenido Do♯ + un semitono = Re mayor»).
  - `leccion.js` llama `prepararLeccion('sostenidos' | 'bemoles' | 'relativas')` en las lecciones 32, 33 y 41, y deja solo sus ejercicios.
  - Los datos (orden, tonalidades, relativas y `reglaDe`) van entre `const SOSTENIDOS` y `/* ---------- fin de los datos`: la app del bosque los copia.
  - `♯` y `♭` se toman de una fuente de símbolos; si no, Windows pone un emoji azul.
- Hojas: 32 y 33 con el orden (secuencia), «¿En qué tonalidad estoy?» (`T.queTonalidad`, nuevo) y la armadura; la 42 (círculo) suma la relativa menor; 53 a 60 con `T.queModo`, `T.escalaModo` y `T.notaCaracteristica` (solo los modos ya vistos). `SIN_HOJA = [1, 44, 46, 49, 52]`.
- **Auditoría del 29-oct:** «← Volver» (`.barra a`) va en `--pine` (7:1) con 44 px de alto en todas las apps; los pentagramas de armaduras, acordes y modos tienen `role="img"` con su descripción; en «¿Dónde va?» las posiciones ocultas se anuncian como «Lugar N del círculo». `juegos.css` tiene los colores del papel claro (`--papel-tinta`, `--papel-musgo`, `--papel-linea`, `--marca`, `--bien-fondo`, `--mal-fondo`…), que no cambian en modo oscuro.
- **Revisión de animaciones del 29-oct:** el halo del tambor de `ritmo.html` va en `.golpe-ritmo::before` y solo anima `opacity` (`golpe-halo`). Se queda quieto mientras suena el ritmo: `startPlay` le pone `sonando` al `body` y `stopPlay` se lo quita.
- **Apps nuevas** (en Material; estilo común en `practica/juegos.css`; los datos de cada una van entre su primera constante y `/* ---------- fin de los datos`, y la app del bosque los copia):
  - `circulo.html`, **Círculo de quintas**: un círculo que se toca (12 mayores afuera, 12 menores adentro): ¿dónde va?, vecinas (IV y V), relativa menor y los 6 acordes. Pregunta solo por tonalidades que no cruzan Fa♯/Sol♭ (`PREGUNTABLES`).
  - `acordes.html`, **Acordes e inversiones**: los 6 acordes de Do mayor en un pentagrama y con sonido: ¿qué inversión?, ¿qué acorde es? (con la trampa de la nota del bajo) y cómo se escribe con barra.
  - `modos.html`, **Modos griegos**: ¿qué modo es? (por su tecla blanca), su nota característica (en ocre al responder) y de oído (todos desde Do). Con piano (dos octavas): **Formar en el piano** (se elige el modo y al tocar una tecla se forma desde ahí: teclado, pentagrama con sus alteraciones bien escritas y sonido; `modoDesde`) y **Toca el modo** («Toca Sol mixolidio»: sus 8 notas en orden, con la nota característica en ocre). `prepararLeccion(N)` deja solo los N modos aprendidos y abre «Toca el modo».
  - `palabras.html`, **Palabras de música**: la definición y 4 palabras; «Hasta la etapa N»; las que se fallan vuelven. Datos en `palabras-datos.js` (generado por `Libro_Sprinkloud/herramientas/palabras.js`, 98 palabras).

## Las apps van a juego con la guía (23 de octubre de 2026)

Pedido de la dueña: lo que se enseña en la guía tiene que verse igual en las apps.
- **Sílabas en la app de ritmo** (`SILABAS` en `practica/ritmo.html`): cada célula muestra debajo su sílaba, la misma de la guía y de las hojas (`C` en `practica/hojas.html`). Kodály para lo básico (ta = negra, ti-ti = dos corcheas, sh = silencio, ta-a = blanca, ta-i = negra con puntillo) y Takadimi para semicorcheas, tresillos y 6/8 (ta-ka-di-mi, ta di-mi, ta-ka di, ta-ki-da). Se ven en las tarjetas y en la partitura, también en los ritmos latinos. El botón "Sílabas" las oculta y se recuerda en `localStorage`. Si se agrega una célula, hay que darle su sílaba.
- **Tambor para seguir el ritmo** (29 de octubre de 2026) en la app de ritmo, junto a Reproducir: un botón redondo de 52 px con solo el 🥁, sin texto ni explicaciones (pedido de la dueña), esponjoso como los del bosque y con un aro dorado que respira (`golpe-halo`, se apaga con movimiento reducido). Mientras suena, el alumno lo toca en cada nota: `golpeRitmo()` compara el golpe con la nota más cercana con un margen amplio (±220 ms, `VENTANA`; la dueña pidió que fuera flexible) y descuenta lo que tarda el sonido en salir del parlante (`retraso()` = `outputLatency`), porque se toca cuando se OYE la nota. Las notas quedan pintadas hasta volver a reproducir: verde (`golpe-bien`) a tiempo y rojo (`golpe-mal`) si pasó sin golpe; el rojo solo aparece si el alumno está tocando. Antes el verde no se veía porque `.nt.on` lo tapaba. Cuenta al presionar (`pointerdown`), y también vale cualquier tecla mientras suena, Espacio y Enter incluidos (solo Escape, que detiene, y Tab quedan fuera; sin reproducir, Espacio sigue siendo reproducir). No hay marcador ni mensaje al final: el resultado son solo las notas en verde y rojo (pedido de la dueña, 29-oct). Sin reproducir, el tambor solo suena.
- **El tambor en el celular** (13-nov-2026, la dueña: «queda en una posición incómoda»):
  - en pantallas táctiles de menos de 860 px va fijo abajo y al centro, donde llega el pulgar, y mide 76 px;
  - **solo se ve mientras suena el ritmo** (`body.sonando`, que pone `startPlay` y quita `stopPlay`): aparece con el play, incluida la cuenta previa, y se va al parar («que aparezca justo cuando se le da play, para que no estorbe»). En la computadora siempre está;
  - un script al final de `ritmo.html` lo pone 12 px por encima de la fila «Dictado · Rellenar con silencio» (o del pie, si el panel está plegado), así no tapa nada;
  - las tarjetas y el lienzo tienen 96 px de aire abajo.
  - Prueba: `node pruebas/tambor_movil.js`, con el servidor local corriendo. A 360 y a 390 px está centrado y no choca con «¿Qué hago?», la camarita, la fila Dictado ni el pie.
- **Pie de las apps (13-nov-2026):** los enlaces de WhatsApp e Instagram del pie de `ritmo.html`, `piano.html` y `violin.html` abren en ventana nueva (`target="_blank" rel="noopener"`), como manda la regla del 2-nov. Se vio en la revisión de SEO del «upload».
- En la app de ritmo, en pantallas anchas, las opciones pasan a una segunda fila si no entran (`.transport` con `flex-wrap`); antes se salían de la pantalla.
- **Lectura hablada (Dandelot)** en el piano y el violín virtuales (`practica/lectura.js`, compartido): 8 notas del modo elegido, cuenta de 4, un marcador avanza una nota por pulso y el alumno dice los nombres sin parar; "Ver nombres" los muestra en una fila debajo del pentagrama. En el piano, con "Ambas claves" se elige al azar clave de sol o de fa. Se abre con `SprinkloudLectura.abrir({ clave, notas })`.
- **Micrófono** (25 de octubre de 2026): botón "🎤 Micrófono" en la lectura hablada, solo si el navegador tiene reconocimiento de voz (`SpeechRecognition`: Chrome, Edge y Safari; en Firefox no aparece). Al encenderlo se pide el permiso. Durante la lectura escucha en español (el idioma del navegador si es español) y al final marca cada nota con ✓ o ✗.
  - **Se compara por sonido, no por palabras** (25 de octubre de 2026). El reconocedor (Google en Chrome, Apple en el iPhone) está hecho para dictar palabras: la dueña dijo notas y escribió «tosido». `silabas()` parte lo que escribió en sílabas (to · si · do), después de corregir palabras conocidas (`OIDO`: "rey" = re, "me" = mi). `parecido()` compara cada sílaba con una nota por su vocal y su consonante (`SONIDO`: "to" suena como do, "son" como sol). Si la vocal es la misma pero la consonante no, cuenta como error.
  - `alinear()` empareja en orden las 8 notas con las sílabas oídas (la mejor alineación), así que sobra o falta alguna sin desarmar el resto. No mide el momento exacto de cada nota.
  - Se piden 5 interpretaciones (`maxAlternatives`) y `mejorTexto()` se queda con la que mejor calza con el ejercicio.
  - Debajo se ve "Escuché: «…» → to · si · do": lo que oyó y cómo lo partió. Sirve para ajustar `SONIDO` si con voces reales sigue fallando.
  - Si el reconocedor se corta en un silencio, se vuelve a encender (con 250 ms de respiro) hasta que termina la lectura.
  - **Arreglo del 25 de octubre de 2026** (la dueña probó y "no te escuché"): el reconocedor no acepta `es-419` (español de Latinoamérica, común en Chrome) y fallaba en silencio. `idioma()` usa un código con país (`es-EC`, `es-MX`…) o `es-MX`. Cada error tiene su aviso (`AVISOS`: micrófono bloqueado, navegador sin reconocimiento como Brave u Opera, sin micrófono, idioma). Mientras se lee, "Escucho: «…»" muestra lo que oye tal cual, para saber si llega algo. Si oyó palabras pero ninguna nota, lo dice.
  - El reconocimiento lo hace el navegador (en Chrome, con los servidores de Google); la página no guarda ni envía el audio.

## Entrenador de oído (`practica/oido.html`)

Herramienta para el "minuto de oído" de la clase por videollamada. Se comparte en pantalla, con botones grandes y sin librerías externas: el piano está sintetizado con WebAudio, la misma voz de `practica/ritmo.html`.

**Ejercicios** (`MODOS`). Cada uno dice en qué semanas de la guía se usa:
- ¿Sube o baja? (semana 4).
- Intervalos (24 a 26), con nivel "segundas y terceras", "cuartas, quintas y octavas" o "todos", y forma melódica o armónica.
- ¿Mayor o menor? (30 y 35).
- Las 4 triadas (31).
- ¿Tensión o reposo? (33 y 46): una progresión I, IV o vi, V7 que termina en I (reposo) o en V (tensión).

**Cómo funciona**
- Después de responder, un teclado (`teclado()`) muestra qué notas sonaron, con su nombre.
- El marcador lleva aciertos, intentos y racha.
- Se puede abrir en un ejercicio con `?modo=intervalos&nivel=todos`.
- Atajos: espacio = escuchar, Enter = siguiente.
- Guarda el último ejercicio en `localStorage` (`sprinkloud-oido`).

**Probado (22 de octubre de 2026)**
- 75 preguntas: la respuesta correcta coincide con las notas que suenan.
- Sin errores de consola con la CSP.
- Sin desborde a 320, 390 y 1280 px.

## Comprobante de práctica (`practica/comprobante.js`)

Lo cargan las 5 apps de práctica: ritmo, oído, hojas, piano y violín virtuales.

**Minutos de práctica**
- Cuenta los minutos del día solo mientras la persona usa la app: pestaña visible y algún toque, tecla o cambio en el último minuto.
- Se guardan en el dispositivo (`sprinkloud-practica`).

**La camarita**
- Es un botón flotante que arma una imagen PNG de 1080×1350:
  - el nombre del alumno, que se pide una vez y se guarda en `sprinkloud-alumno`;
  - la fecha;
  - los minutos de hoy con una barra hacia la meta de 15;
  - la app y lo que hizo.
- En el celular se comparte con `navigator.share` (WhatsApp). Si no se puede, se guarda la imagen.

**Para que una página lo use**
- Define `window.SprinkloudPractica = { app, detalle(), subir? }` antes de cargar `practica/comprobante.js`.
- `subir` levanta el botón para que no tape controles; `practica/ritmo.html` lo usa en pantallas de 900 px o menos.
- Nada sale del dispositivo.

**Enlaces que abren cada app en su ejercicio:** `/practica/ritmo/3-4` y `/practica/oido/<ejercicio>` (ver "Rutas").

## Modo lección (`practica/leccion.js`, 26 de octubre de 2026)

**Etapa y lección, nunca semana (28 de octubre de 2026, pedido de la dueña).** «Semana 9» estresa al alumno que lleva años de clases. Por eso:
- **Lo que se ve:** la tarjeta, el botón «¿Qué hago?», la hoja, el selector de las hojas y el texto del entrenador de oído dicen «Etapa 2 · Lección 3».
- **Enlaces nuevos:**
  - apps: `?etapa=E&leccion=L`;
  - hojas: `/practica/hojas/<ins>/etapa-E-leccion-L`, y con `?modo=leccion` abren en modo lección.
- **`leccion.js`** pasa de etapa y lección a semana con `ETAPAS = [6, 8, 13, 10, 9, 6, 8]` (antes del 29-oct, `[6, 8, 10, 8, 8, 8]`) (las lecciones de cada etapa en `Registro_Sprinkloud/Guia.js`; si cambian, actualizarlo). **`hojas.html`** lo calcula desde su `GUIA`.
- **Siguen sirviendo:** los enlaces viejos `?semana=N`, `/semana-N?leccion=1` y `?semana=N&i=…`, que están en los libros ya armados y en mensajes enviados. Al abrir una hoja, la dirección se reescribe con la forma nueva.

Se activa cuando el enlace trae `?semana=N`. Lo usan los enlaces del libro (Libro_Sprinkloud), el mensaje de tareas y el panel del maestro, y el reporte de la familia (Registro_Sprinkloud). La dueña lo pidió porque el alumno llegaba a la app sin saber qué hacer: veía notas que todavía no aprendió (líneas adicionales cuando apenas sabía mi y sol) y no sabía para qué sirve la camarita.

**Qué hace:**
- Muestra una tarjeta (`<dialog class="lc">`) con:
  - la semana, el tema y la meta;
  - en piano y violín, las notas que se practican;
  - 3 pasos para esa app;
  - un paso con la camarita: qué hace y que la imagen se le manda a la maestra.
- Al tocar «Empezar» arranca el juego de notas.
- Deja el botón «Semana N · ¿Qué hago?» para volver a ver la tarjeta: abajo a la izquierda, y en la app de ritmo dentro de la fila de Dictado.

**Cómo deja preparada cada app:**
- **Piano y violín:** el modo de juego `leccion` tiene solo las notas vistas hasta esa semana (`notasPiano`, `notasViolin`) y se esconden los botones de modo:
  - semanas 1 a 7: mi y sol;
  - semana 8: + la;
  - semana 9: do-re-mi (en el violín, re, mi, sol y la);
  - semanas 10 a 19: la escala;
  - semana 20: con líneas adicionales y, en el piano, clave de fa;
  - desde la semana 21: todas, el modo normal.
- **Ritmo:**
  - `state.soloCeldas` deja solo las tarjetas de esa semana y esconde las pestañas;
  - fija el compás, el tempo y un ritmo de ejemplo listo para dar play (tabla `R`);
  - la semana 18 abre la cumbia.
- **Oído:** esconde los otros ejercicios.
- **Hojas:** solo la tarjeta.

**Detalles técnicos:**
- Se carga en el `<head>`, sin `defer`, para leer la dirección antes de que `hojas.html` la reescriba. Prepara la app en el evento `load`.
- La tabla `GUIA` (tema y meta) copia la de `Registro_Sprinkloud/Guia.js`. Si la guía cambia, hay que actualizarla aquí y en `hojas.html`.
- Un modo de juego con una sola nota haría un bucle infinito en `generarSiguienteNotaJuego`, así que cada lista tiene por lo menos 2 notas.

**Ritmos latinos** (`LATINOS` en `practica/ritmo.html`):
- salsa (clave 3-2), son (clave 2-3), reggaetón (dembow), cumbia, bachata, bolero;
- habanera y tango, sanjuanito;
- pasillo, vals criollo;
- huapango, son jarocho, joropo.

Están en la pantalla vacía y en la lista "Ritmos latinos…" del banco de tarjetas. Al elegir uno, la app cambia sola al compás que usa.

## Compases en la app de ritmo (`practica/ritmo.html`)

**Compases** (`COMPASES`): el selector "Compás", junto al tempo, ofrece 4/4, 3/4, 2/4 y 6/8.
- Cada compás define su largo y su pulso en negras.
- En 6/8 el pulso es la negra con puntillo: el tempo cuenta esos pulsos y la luz marca 1-2.
- `negraSeg()` convierte el tempo a segundos por negra.
- La cuenta previa es de un compás si tiene 3 o 4 pulsos, y de dos compases si tiene 2.
- Cambiar de compás vacía el ritmo.

**Tarjetas**
- En 6/8 se ven solo las tarjetas de la pestaña `seis`, sin pestañas: tres corcheas, negra con puntillo, negra y corchea, corchea y negra, blanca con puntillo, silencio de negra con puntillo, y silencio de corchea con negra.
- En los demás compases se ocultan las tarjetas más largas que el compás (`visibles()`).
- `beatsLabel` nombra las duraciones en pulsos del compás: en 6/8 la corchea es "⅓ de pulso".
- Los silencios con puntillo dibujan su punto.
- `EXAMPLES` tiene ejemplos por compás.
- El modo Pizza sigue siendo en negras.

## Estrellas del juego (piano y violín)

Mismo código en las dos páginas: 1 estrella con 5 aciertos, 2 con 4 aciertos seguidos y 3 con 6 aciertos seguidos (`contarEstrellas`). Un error corta la racha pero no quita estrellas. Se reinician al iniciar el juego o al cambiar de modo. Entre un acierto y la nota siguiente se ignoran los toques (`esperandoSiguiente`), para que tocar dos veces no cuente doble.

## Pie de página

El mismo en todas las herramientas: solo tres íconos pequeños (18 px, con área de toque de 44 px) de WhatsApp, Instagram y correo, y el copyright. Sin botones grandes ni más enlaces.

## Seguridad

El sitio es público y estático: no tiene servidor, formularios, llaves ni conexión con los sistemas internos (registro, panel de maestros, Meta). Así se mantiene.
- **`vercel.json` envía estos encabezados en cada página:**
  - **CSP:**
    - el código solo puede venir del sitio y de `cdn.jsdelivr.net`, `cdnjs.cloudflare.com` y `cdn.tailwindcss.com`;
    - los estilos, del sitio, de Google Fonts y de cdnjs;
    - la página no puede conectarse a ningún otro servidor (`connect-src 'self'`);
    - no se permiten formularios (`form-action 'none'`), marcos ni que otra página la meta en un marco.
  - HSTS, `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy` y `Permissions-Policy` (sin cámara ni ubicación; el micrófono solo para el propio sitio, `microphone=(self)`, por la lectura hablada).
- **Fotos de stock con guitarras** en `index.html` y `musicband.html` (un cantante con guitarra acústica, un guitarrista eléctrico): el club no enseña guitarra. Pendiente decidir con la dueña si se cambian. Desde el 25 de octubre de 2026 todas las imágenes tienen texto alternativo que describe lo que se ve.
- **Si una herramienta nueva necesita otro CDN, una imagen externa o el micrófono,** hay que agregarlo a la CSP o a `Permissions-Policy`. Si no, el navegador lo bloquea sin avisar.
- **Librerías externas:** siempre con versión fija (nunca `@latest` ni sin versión) y con `integrity` (SRI) y `crossorigin="anonymous"`.
  - El CDN de Tailwind no envía CORS, así que lleva la versión fija pero sin SRI.
  - Para calcular el sello: `curl -sL <url> | openssl dgst -sha384 -binary | openssl base64 -A`.
- **Enlaces externos:** con `target="_blank" rel="noopener noreferrer"`.
- **Archivos fuera del repo:** `.gitignore` deja fuera `.idea/`, `.vscode/` y `src/`. Se quitaron del repo el 22 de octubre de 2026, porque `workspace.xml` tenía rutas de la computadora.
- **Historial revisado el 22 de octubre de 2026:** sin llaves, tokens ni contraseñas.

## SEO

- `robots.txt` y `sitemap.xml` en la raíz. Al agregar o cambiar una página, se suma o se actualiza su `<url>` con su `lastmod` en el sitemap (con la ruta limpia, por ejemplo `/practica/ritmo`).
- Cada herramienta lleva: `<title>` de 60 caracteres como máximo que diga qué es, `description` de 155 como máximo, `link rel="canonical"`, Open Graph y Twitter (`name="twitter:..."`), imagen del mismo dominio, un solo `h1` que describa la herramienta (la marca va aparte) y datos estructurados JSON-LD (`WebApplication` y `BreadcrumbList`). Modelo: `practica/piano.html`.
- Enfocar título, descripción, `h1` y JSON-LD en lo que la gente busca (por ejemplo "aprender figuras musicales y ritmo", no "células rítmicas"). En `practica/ritmo.html` las tarjetas no muestran nombres, pero su `aria-label` describe las figuras (`describirCelula`: "dos corcheas", "negra con puntillo"…) para lectores de pantalla y buscadores.
- El sitio debe estar dado de alta en Google Search Console con el sitemap enviado.

## Probar en local

`node servidor-local.js` desde la raíz del repo y abrir `http://localhost:8010/practica/piano`. Aplica las mismas rutas y encabezados que Vercel; `python -m http.server` no entiende las rutas limpias.

## Cuidado en Windows

El repo tiene `images/Ritmo.jpg` e `images/ritmo.jpg`, que en Windows chocan (el sistema no distingue mayúsculas). Git siempre mostrará `images/Ritmo.jpg` como modificado: no hay que incluirlo en los commits.

## Convenciones

- Idioma: español.
- Commit y push solo cuando la dueña lo pida.

## Historial de cambios

### 22 de octubre de 2026: hojas de práctica, seguridad y SEO

- **Nueva:** `practica/hojas.html`, con las hojas de práctica de las 48 semanas de la guía.
- **Se eliminó `Pentagrama.html`,** por pedido de la dueña. Además estaba rota: sus dos copias de VexFlow daban 404 y usaba `vexflow.Flow`.
- **Seguridad:** `vercel.json`, librerías con versión fija y SRI, y `.gitignore`. Se quitaron `.idea/` y `src/` del repo.
- **Portada:** "Empieza ahora" y "Habla con un asesor" van directo a WhatsApp con el mensaje "Hola, quiero información sobre las clases de música 🎶". Antes iban a beacons.ai, donde estaba el cuestionario.
- **Pie de página:**
  - se arreglaron los enlaces `https://https://wa.me` (tenían el ícono de Twitter);
  - quedaron WhatsApp, Instagram y correo;
  - el copyright dice "Club musical Sprinkloud".
- **Se quitaron:**
  - `fbq('track','Contact')`, que daba error porque el píxel de Meta no está instalado;
  - el formulario comentado de `material.html` (`send.php` no funciona en Vercel).
- **SEO en index, material, metodología y music band:**
  - `lang="es"`;
  - título y descripción enfocados en "clases de piano y violín online";
  - canónica, Open Graph y Twitter con una imagen que existe;
  - JSON-LD: `EducationalOrganization` con los cursos de piano y violín, y `WebSite`.
- **`practica/sonidos-y-notas.html`:** su canónica apuntaba a `tusonidoynotas.com`, así que Google no la mostraba como página del sitio. Además mencionaba guitarra.
- **Probado** con los encabezados de `vercel.json` en un servidor local: las 9 páginas a 1280 y 390 px, sin errores de consola ni desbordes.

### 29 de septiembre de 2026: piano, violín y células rítmicas renovados

Publicado en https://sprinkloud.vercel.app/ (commits `3f6277f` en adelante, en `main`).

**Proyecto**
- Se clonó el repo en `D:\Proyectos_Claude\página_Sprinkloud`, se creó este `CLAUDE.md` y se registró en el índice del workspace.

**Piano (`practica/piano.html`)**
- Modos de juego: clave de Sol (líneas, espacios, líneas adicionales), clave de Fa (lo mismo) y ambas claves.
- El mensaje del juego ya no dice el nombre de la nota: "Toca esta nota en el piano".
- Aspecto de la app de violín: papel crema, musgo y ocre, Fraunces, Caveat y Nunito Sans, tema oscuro y sin emojis.
- Funciona en cualquier dispositivo: el teclado muestra por tramos las teclas que caben, con flechas de octava; el pentagrama se achica con la pantalla.
- Octavas con tinte crema (azulado en los graves, rosado en los agudos) y su nombre encima: "2 octavas abajo" … "Octava central" … "2 octavas arriba".
- En el juego el teclado ya no se mueve solo hacia la nota: el alumno busca la octava.
- Rango de F2 a C6 (26 teclas blancas).
- Orden: "Volver" y la marca Sprinkloud en la misma fila; título corto; mensaje y estrellas; pentagrama y piano primero; al final el panel del juego (modos y acordes). Letras compactas para no hacer scroll.
- SEO: título, descripción, URL canónica, Open Graph, datos estructurados y un `h1` que describe la herramienta.

**Violín (`practica/violin.html`)**
- Aspecto de la app, con los colores de cuerda de la app.
- Modos de juego en clave de Sol: Líneas, Espacios, Líneas adicionales y Todas.
- En celulares el violín se pone vertical (Sol, Re, La, Mi de izquierda a derecha); en computadora es horizontal (Mi arriba, Sol abajo).
- Por defecto solo van en color las notas de la escala de Do mayor en primera posición. "Todas las notas" marca las naturales de la primera posición hasta el 3.er dedo.
- Violín: la misma imagen y las mismas notas pegadas que la app.
- Se corrigieron 9 notas naturales que estaban marcadas como alteradas en `mapaCuerdas`.
- Marca Sprinkloud en la esquina, junto a "Volver", y encabezado compacto.
- La nota que se toca se agranda con el color de su cuerda y un aro oscuro (ya no se pinta de ocre, que se confundía con la cuerda Re); igual en las cuerdas al aire.
- En computadora: pentagrama y juego lado a lado; el violín mantiene su proporción real y en pantallas grandes crecen las notas y sus nombres.
- SEO igual que el piano.

**Piano y violín**
- Estrellas: 1 con 5 aciertos, 2 con 4 aciertos seguidos y 3 con 6 aciertos seguidos, con sonido y animación al ganar cada una.
- Tocar dos veces la misma tecla ya no cuenta doble.
- Pie de página con tres íconos pequeños (WhatsApp, Instagram, correo) y el copyright.

**Células rítmicas (`practica/ritmo.html`)**
- Estilo de la app, marca Sprinkloud en la esquina y pie de página en una línea; la página cabe en la pantalla sin scroll (solo el lienzo se desplaza).
- Células sin nombre: sin sílabas ni etiquetas ni números; las tarjetas solo muestran la figura y su duración, sin flecha (al tocarlas se añade la célula y suena).
- Figuras en negro; la que suena cambia a ocre y el compás toma un tinte ocre muy suave. Sin el rótulo "Compás N".
- Metrónomo y cuenta de 4 tiempos siempre, en cada play y en el dictado. Un solo círculo: reloj en reposo, cuenta 1-2-3-4 y después el pulso.
- Sonido tipo piano para las figuras.
- Controles mínimos: tempo, Repetir y Pizza; basurero en cada compás. Se quitaron Marcar tempo, Metrónomo, Cuenta previa, Deshacer, Vaciar, el basurero general, la barra de estado y las frases de ayuda.
- Más aire junto a los silencios (silencio de corchea + corchea se lee como medio pulso y medio pulso).
- Panel de tarjetas plegable en computadora y en celular.
- Modo pastel (botón celeste): solo las células de un pulso; al elegir una, el lienzo muestra la pizza del club con sus partes (de izquierda a derecha, como el reloj) y con play se pinta en ocre la parte que suena.
- SEO enfocado en "aprender figuras musicales y ritmo", con descripción oculta de las figuras de cada tarjeta para buscadores y lectores de pantalla.

**Sitio**
- Nuevos `robots.txt` y `sitemap.xml` en la raíz.

**Pendiente**
- Dar de alta el sitio en Google Search Console, verificar la propiedad y enviar `sitemap.xml` (lo hace la dueña con su cuenta; si Google entrega un archivo o etiqueta de verificación, se agrega al sitio).
- Las páginas de la plantilla todavía tienen el estilo y el SEO anteriores.

## Cada lección abre el ejercicio de su tema (7-nov-2026, reporte de la dueña)
La dueña encontró que la lección de la pentatónica del libro abría una tarjeta que decía «toca la pentatónica», pero el juego pedía una nota suelta del pentagrama. **La causa:** `leccion.js` trataba toda lección con app «notas» como lectura de notas (`notasPiano`/`notasViolin`), y desde la lección 24 devolvía `null`, así que salía el juego general. Pasaba en 7, 13, 24, 25, 26, 30, 31, 43 y 50, y las apps de 37, 39, 41 y 46 (oído y piano) tampoco practicaban su tema. Se revisaron los 230 enlaces de los libros (60 lecciones × piano y violín, hojas y apps) en el sitio local. El informe está en `Libro_Sprinkloud/revision-enlaces-2026-11-07.md`.
- **`leccion.js`:**
  - `ESPECIAL[app][semana]` dice qué ejercicio abre cada lección del piano y del violín:
    - `escala` (30, 31 y 43);
    - `lineaEspacio` (7);
    - `tono` (26; en el piano es el juego de intervalos con 1 y 2 semitonos, `intervalosTono`);
    - `lectura` (13, 24 y 50: abre la lectura hablada al tocar Empezar).
  - Las otras apps:
    - `MODOS_LECCION`: el ejercicio de modos que pide el libro en cada lección (ver, nota característica u oído);
    - `prepararLeccion('grados')` en acordes para la 37;
    - pasos propios para 6, 19, 47, 48, 49 y 52 (ritmo), 39, 41 y 46 (oído) y modos.
    - `R[47]`, `R[48]` (tempo 60) y `R[49]` (forma ABA).
  - Lecciones 25:
    - piano, las 12 notas de la octava central con sus dos nombres (`[tecla, clave, '#'|'b']`);
    - violín, primera posición con sostenidos y bemoles (`'f/4:#'`, `'b/4:b'`).
  - Violín 10 a 19: la escala de Re con Fa♯ y Do♯.
  - `&i=violin` marca el instrumento en las apps comunes (modos).
  - Temas: 10 «La escala de Do / La escala de Re»; 22 y 23 con «Líneas adicionales abajo/arriba» (en el violín la tarjeta decía solo «abajo»).
- **`practica/escalas.js` (nuevo, lo cargan piano y violín):**
  - `armar(tipo, 'Sol4')` deletrea bien cada nota (mayor, menor natural, pentatónica mayor y menor; las pentatónicas son sus 5 notas, así La menor cabe en el teclado Do4–Sol5);
  - `dibujar(cont, notas, bien)` pinta cada nota en verde o rojo;
  - `corregir(notas, tocadas)` arma el texto «Bien 3 de 5. nota 2: tocaste La, era Sol♯».
- **Corrección al final en toda serie de notas** (pedido de la dueña, 7-nov): no se corta ni se rechaza al primer error. El alumno pone todas las notas y al final se marcan en verde las que están bien y en rojo las que no, con la correcta (borde ocre en la tecla o en el violín, y en el pentagrama). Está en:
  - piano y violín virtuales (escalas): botón «Otra escala» / «Intentar otra escala»;
  - «Toca el modo» de `modos.html`;
  - «Orden de los ♯ / ♭» de `armaduras.html`.
- **Piano** (`prepararLeccion(cfg)`): `juegoLeccion` con `escala` y `lineaEspacio` (botones Línea / Espacio en `#respuestas-juego`). El juego de notas compara la tecla por su altura (`claseDeAltura`): Re♭ y Do♯ son la misma tecla negra, y el pentagrama dibuja ♭.
- **Violín** (`prepararLeccion(cfg)`):
  - `escala`, `tono` («Desde Si, toca un semitono más arriba»: la nota de partida con borde ocre) y `lineaEspacio`;
  - el juego compara por sonido (`midiDeFrec`, `midiDeClave`) y acepta alteraciones.
- **Oído:** ejercicios nuevos, con sus rutas:
  - `progresiones` (`/practica/oido/progresiones`): primero la casa y después I, IV, V o vi;
  - `reposoMenor` (`/reposo-en-menor`): i – iv – V y termina en i o en V;
  - `dictado` (`/dictado-melodico`): 4 notas desde Do; se elige la melodía entre 4 que cambian una nota.
- **Acordes:** «Los 7 acordes de Do» (`grados`, con Si°) y `prepararLeccion`. **Modos:** `prepararLeccion(n, ejercicio, instrumento)`; el modo nuevo sale la mitad de las veces; con el violín, sin «Formar en el piano» ni «Toca el modo».
- **Hojas:**
  - la 10 del violín es la escala de Re (antes pedía la de Do);
  - desbordes a 320 y 360 px corregidos (el selector de lecciones, `.ejercicio` y `.items.medianos` con `minmax(min(290px, 100%), 1fr)`); las 110 hojas caben a 320 px.
- **`lectura.js`:** el pentagrama mide como mínimo 220 px (antes 300, que se salía en 320 px) y los hijos de `.lh-in` tienen `min-width: 0`.
- **Colores** (la dueña: «no quiero que sea empalagoso»): misma estructura, menos crema amarillo y un solo acento.
  - Tokens claros de `juegos.css` y de cada app: `--bg` #F6F0E2 → #F7F5F0, `--surface` #FBF7EE → #FDFCF9, `--surface-2` #EFE6D1 → #EFEBE3, `--line` #DCCFB5 → #E0D9CC, `--ink-2` #6D6152 → #625849 (más contraste) y `--gold-soft` #F1E0BC → #F2EADB. `theme-color` también.
  - El modo elegido en piano y violín va en musgo (antes ocre).
  - Las octavas del piano van en tonos neutros (antes celeste y rosado).
  - La camarita es musgo con ícono claro (antes ocre con blanco, 2,6:1; ahora unos 5:1).
  - El modo oscuro no cambió.
- Probado en el servidor local a 320, 360, 390 y 1280 px: sin errores de consola.

## Planes después de la clase (3-nov-2026)
- Los planes ahora van justo después de «Así es una clase» (el video), y no arriba: la dueña quiere que primero vean la muestra de la clase. Las portadas 5 a 7 son las nuevas, de día.

## Anita en beige y pie pequeño (3-nov-2026)
- **Anita:** fondo beige (`#f6efe2`), mensajitos verdes claros y botones de adentro esponjosos (planes, días, horas, atajos y enviar). La cabecera y el borde siguen verdes.
- **Sin «Tu maestro por WhatsApp»** en los planes: la dueña dijo que sobra. Los términos siguen mencionando la comunicación con el maestro.
- **Pie de página** igual en todas las páginas: íconos de Instagram y WhatsApp (botones redondos, sin subrayado), los enlaces centrados (Material gratis, Privacidad, Términos y condiciones, Trabaja con nosotros) y el ©. Se quitaron el logo, el nombre y la frase. En el celular queda espacio abajo para el botón de Anita.

## Anita sin nombres, de lunes a viernes, y «Trabaja con nosotros» (3-nov-2026)
- **Anita tiene su propio color:** cabecera verde, borde verde y fondo verde muy claro (`--anita-fondo`); su botón es esponjoso verde. La dueña dijo que se confundía con el color de la página.
- **Sin nombres de maestras en la página:** la competencia no tiene que saber cuántos maestros hay. En «Ver horarios» se elige «Clases de piano» o «Clases de violín», y el mensaje a WhatsApp dice solo el instrumento, el día y la hora.
- **Sin sábados:** el calendario muestra de lunes a viernes. Si alguien quiere otro día, Anita lo revisa con la maestra.
- **`trabaja.html` (`/trabaja`):**
  - lo que buscamos: profes que amen enseñar de forma práctica, con las canciones que les gustan a los alumnos, y que sepan explicar a niños;
  - cómo trabajamos: pago por hora de clase, en línea desde su casa, con el método, los libros y la app del club;
  - cómo postular: un video de máximo 2 minutos explicando, como a un niño de 7 años, un acorde mayor (piano) o la escala de do (violín), por WhatsApp (botones «Postular para piano» y «Postular para violín») o por correo.
  - Está en el pie de todas las páginas y en el sitemap. Anita no se abre sola ahí.
- El botón del menú de las páginas interiores ahora es «Pagar mi plan», esponjoso.

## Ajustes de la dueña (3-nov-2026)
- **Sin el botón «Mira cómo es una clase»** en el hero: queda solo «Elegir y pagar mi plan».
- **Las 4 tarjetas debajo del hero llevan palabras, no números** («los números confunden»), cada una con su ícono:
  - «Uno a uno»: aprende con tus canciones favoritas;
  - «Método ágil»: metas cortas, a tu ritmo, y ves tu avance cada semana;
  - «Libro»: cada lección trae su práctica interactiva;
  - «App»: aprende teoría de forma divertida.
- **Lo que incluyen todos los planes** (`.incluido`, en píldoras): clases en vivo, acceso PRO a la app y tu libro digital. Cada plan lo repite en su lista: «App PRO y tu libro digital».

## Tercera versión de la portada (2-nov-2026, noche): pagar primero, botones esponjosos y Anita con planes y horarios
Pedido de la dueña: «lo más importante de la página es que pague».
- **Los planes van arriba**, justo después de las cifras. Antes estaban casi al final.
- **Botones esponjosos** (`.esponja`, con `.esponja-verde` y `.esponja-blanca`): tienen una base más oscura debajo (`--base`) y se hunden al tocarlos.
  - Al final de cada sección hay una fila `.cta-fila` con «Pagar mi plan» (a `#planes`) y «Escríbenos», con ícono de teléfono, que va a WhatsApp.
  - Los botones de pago de los planes, el del menú y el del hero también son esponjosos.
- **Brillo que gira** (`.brilla`): un anillo `conic-gradient` con `@property --giro`. Lo llevan el botón de Anita, el botón principal del hero, el de Melodía y el del cierre. Con movimiento reducido, el anillo queda quieto.
- **Anita** (`sitio/app.js`):
  - **Su botón** es esponjoso y con brillo.
  - **Se abre sola** a los 10 s (`ABRIR_SOLA_MS`), una vez por visita (`sessionStorage` `anita-sola`), con los 3 planes: «¿Empezamos? Elige tu plan y te ayudo a pagar en un minuto». No se abre en `/bienvenida`, ni si la persona ya la tocó.
  - **«Elegir mi plan»** muestra Ritmo, Melodía y Armonía con su precio. Al tocar uno se abre WhatsApp con ese plan para Anita.
  - **«Ver horarios disponibles»** pregunta primero el instrumento: Piano, con Keila Espín, o Violín, con Jova (`INSTRUMENTOS` en `app.js`; dueña, 3-nov). Después un calendario corto: los días de esta semana, o de la próxima si es fin de semana, y las horas libres de cada día. Al elegir una hora se abre WhatsApp con ese día y esa hora.
    - Los horarios salen de la web app de maestros (`API_HORARIOS` = `…/exec?api=horarios`, ver `Registro_Sprinkloud/CLAUDE.md`). Solo trae días y horas, sin nombres.
    - Si no carga, ofrece pedírselos a Anita.
  - El enlace «Ver horarios» de los planes abre a Anita en esa vista (`data-anita="horarios"`).
- **Paisajes de los libros** detrás del texto (`.con-paisaje` y `.paisaje`, en `sitio/img/paisajes/`): son 6 acuarelas de `Libro_Sprinkloud/img/gemini` (1400 px, unos 120 KB cada una).
  - Tienen transparencia y una máscara que las funde con el fondo, y suben despacio al bajar (parallax con `animation-timeline: view()`).
  - Van en el manifiesto, el método, los libros, los pasos, las preguntas y el cierre. En modo oscuro quedan más suaves.
- **Cinta de escenas** (`.cinta`, entre el método y la app): 8 escenas de los libros (560 px) que pasan solas en 70 s. Se detiene al pasar el mouse; con movimiento reducido queda quieta y se desliza a mano.
- **Notas que suben** en el hero (`.notas-flotan`), y la entrada de cada bloque con un poco de desenfoque (`.revela`).

## Página de ventas (`index.html` + `sitio/`, portada desde el 2-nov-2026)
Pedido de la dueña: una página que venda (neuroventas), empresarial y de liderazgo, que no parezca un juego, con los productos (clases, app y libros). Se armó en `propuesta/` y, aprobada el 2-nov, pasó a ser la portada (la carpeta `propuesta/` ya no existe). Vista privada de la propuesta: https://claude.ai/artifact/3aZboesRxSDcuwgfJCB78e
- Conserva del `index` viejo: la verificación de Google Search Console (`google-site-verification`) y el JSON-LD (`EducationalOrganization`, ahora con los 3 planes y sus precios, y `WebSite`).
- Dirección: el marino del logo como color principal y un solo acento, el verde bosque, solo en los botones de compra. Una fuente (Plus Jakarta Sans); SPRINKLOUD en Montserrat, como el logo. Modo claro y oscuro.
- **Segunda versión (2-nov, «se ve plana»; referencia xtratheme.com/landing):** hero marino con corte en diagonal (`clip-path`, variable `--corte`), escena 3D con dos celulares y un libro (`perspective` y `rotateY`, que sigue apenas al mouse en `app.js`), 4 cifras reales en tarjetas montadas sobre el borde del hero, la sección de la app y la historia también en bloques marinos con corte, sombras en capas (`--sombra`, `--sombra-alta`) y elevación al pasar el mouse (solo con `hover: hover`). **Libros en 3D** con CSS (`.libro3d`: tapa, canto de hojas en `::before` y contratapa en `::after`), en un estante con repisa. **Se quitó el zoom** y la imagen de Gemini de la clase (la dueña no la quiso).
- **El método es una lista** (`.lista-metodo`: ícono, título y texto; las 7 etapas en píldoras), sin imágenes: la dueña dijo que el bento con imágenes y texto no se entendía.
- **Anita** (la asistente de IA de WhatsApp del club): burbuja fija abajo a la derecha («¿Te ayudo? Habla con Anita»). El panel tiene su saludo, tres atajos (elegir plan, ver horarios, tengo una pregunta) y un campo para escribir; todo abre WhatsApp con el mensaje listo («Hola Anita, …») y ahí responde ella. No hay chatbot en la página: la conversación vive en WhatsApp, donde ya está el agente.
- Sin Google Analytics por ahora (decisión del 2-nov: no tiene cuenta y no le hace falta). Sin GA4 tampoco hace falta aviso de cookies.
- Orden de venta: promesa y botón «Mira cómo es una clase», cifras, la clase (video de Keila), el problema, el método (lista), la app (4 capturas), los 7 libros, cómo empezar, la fundadora, la historia de Montse, los planes (con «¿Quieres saber tu horario antes de pagar?» y la app sola), preguntas y cierre.
- Íconos Phosphor (MIT) guardados en `vendor/phosphor/style.css` con la fuente en data URI (la CSP del sitio no deja cargar estilos de otros servidores). Solo hay peso regular (no `ph-fill`).
- `img/clase-violin.mp4` (540 px, 4,5 MB, 54 s: Keila explica cómo tomar el arco) con su póster `clase-violin-poster.webp`; el póster también va en la celda «Clases en vivo» del bento.
- `img/keila.webp`: la foto feliz de Keila (camisa amarilla), recortada a 4:5 sin tocar el fondo. La foto seria con fondo cambiado se descartó (perdía parte del cuerpo).
- `img/montse.mp4` (540 px, 5 MB, con permiso de la familia) en la sección de la historia; se carga al tocar play. Los videos van en la página y no incrustados de Instagram (no sacan a la gente de la página; la CSP del sitio bloquea iframes).
- Los botones de los planes llevan a los links de pago de PayPhone, con la inscripción incluida: Ritmo USD 40 (`ppls.me/uibDKQRMd7xbgfIY7EOiw`), Melodía USD 74 (`ppls.me/SRMIn1PCOiiClMDWW05Jw`) y Armonía USD 102 (`ppls.me/NieRjMo9wbMCJ0OXwHrcMw`); montos comprobados en la página de PayPhone. Solo PayPhone en la página (decisión del 2-nov: una sola forma de pago, para no confundir); Wise queda como respaldo por WhatsApp. Los precios son los mismos de Ecuador.
- Antes de publicar: `/impeccable audit` y `review-animations` (regla del workspace).

## Práctica para todos los ejercicios de los libros nuevos (7-nov-2026)
Los 7 libros se rehicieron como teoría autodidacta (`Libro_Sprinkloud/rehacer-practica-2026-11-07.md`). La sección 4 de ese informe listaba los tipos de ejercicio del libro que no tenían práctica. Ahora todos están en las hojas.
- **Tipos nuevos en `T` de `hojas.html`**, generados con la semilla (ítems nuevos en cada hoja) y con la respuesta calculada:
  - ritmo y pulso: `pulsoParejo` (●–●), `metronomo`, `contarSonidos` (y pulsos), `silabaFalta`, `ostinato` (`es`, `medir`, `continuar`), `escalera` (escalones 1 a 8), `figuras` (`sumar`, `caben`, `igual`, `corcheas` y `faltan68` del 6/8), `compasLlena`, `contarEnCompas`, `queFigura`, `llenaCompas`, `ligaduras` (`suma`, `veces`, `tipo`, `esProlongacion`, dibujadas con `StaveTie`), `sincopa`, `dondeEmpieza`, `anacrusa`;
  - notas y lectura: `melodiaDescrita` (sol-mi, paso y salto de 3ª), `contarNotas`, `pasoSalto`, `posicion` (línea/espacio), `vecinaEscala`, `leerMelodia` (2 compases dibujados: nombres y sílabas de cada compás; final, más aguda, más grave; con armadura, la tonalidad y la nota que cambia), `dedoNota` (violín, cuerdas Sol y Mi), `rayitas` (líneas adicionales), `enarmonico`, `queSuena` (alteraciones en el compás, becuadro y armadura, dibujado con ♯ ♭ ♮);
  - teoría: `subirTono`, `notaArriba`, `intervalos` con `extra` (2ª, 4ª y 5ª aumentadas y 5ª disminuida; con la 4ª aumentada sale «Tritono»), `errorEscala`, `escalaMayor` con `armonica`, `cambiaNota`, `gradoDe`, `tonicaDominante`, `reposoTension`, `vfTonalidad`, `progresion` (`acordes`/`romanos`), `relativaMayor`, `vMenor`, `queSube`, `enPentatonica`, `respuestaPentatonica`, `acompanar` (I, IV o V);
  - forma y términos: `ordenar` (dinámicas pp→ff, tempos con Adagio, brillo de los modos y notas de una cuerda), `forma` (letras), `repeticiones` (barras de repetición y casillas: orden de los compases; las casillas se dibujan a mano con `casilla()`, porque la `Volta` de VexFlow 4 salía sin la raya), `queSigno`, `verdaderoFalso` (`VF_FRASES` de las lecciones 1, 3 y 6);
  - modos: `modoDesde` (cualquier modo desde Do, Re, La, Sol… con alteraciones), `queModoDesde` (desde Do), `notaQueBaja`, `mayorMenorModo`.
- **`ejerciciosDe`**: cada lección lleva los tipos de su libro. `SIN_HOJA = []`: **las 60 lecciones tienen hoja** (antes 1, 44, 46, 49 y 52 no tenían). **Falta** quitar esas lecciones de la lista `SIN_HOJA` de `Registro_Sprinkloud/maestros` (Maestro.html y Reporte.html), que no se tocó: hasta entonces el panel no manda el enlace de la hoja en esas 5.
- **Corrección al final** (regla de la dueña): «Revisar» marca todo a la vez, verde o rojo, y **debajo de cada roja pone la respuesta correcta** («✓ …»). Se puede corregir y revisar otra vez, u «Otra hoja». En las series (escalas, modos, órdenes, acordes, ordenar) cada casilla se marca por separado; nunca se corta al primer error.
- Lección 10: la escala de Do también en el violín (do fijo). `leccion.js`: violín 9 = Do, Re, Mi, Sol, La y violín 10 a 19 = la escala de Do. Los temas de `leccion.js` y la `GUIA` de `hojas.html` son los de `Registro_Sprinkloud/Guia.js` v9 (10, 17, 25, 29, 41, 47, 49 y 50). La semana 52 ya decía «I, IV y V» en las tres copias: lo de «I, IV, V y vi» es la lección 39, que sí lo lleva.
- **Más arreglos de la hoja:** los campos y listas miden 44 px; el selector de lección muestra el nombre entero en varias líneas (`#semana-texto`, con el `select` transparente encima); `tonoSemitono` ya no repite Mi-Fa ni Sol-La; `secuencia` no repite los mismos huecos.
- `palabras-datos.js` regenerado: 108 palabras (antes 98).
- **Pruebas** (`pruebas/`, fuera de Vercel):
  - `node pruebas/hojas_test.js [semillas]`: arma 60 lecciones × 2 instrumentos × N semillas sin navegador (DOM mínimo y VexFlow falso) y comprueba que no falle, que no haya ítems vacíos ni repetidos, que cada respuesta guardada se acepte y esté entre las opciones, y recalcula con las funciones de `Libro_Sprinkloud/herramientas/comprobar_soluciones.js` (o con su propia cuenta) las respuestas de 37 tipos. Con 100 semillas: 12 000 hojas, 46 600 respuestas recalculadas, 0 errores. Un error de teoría puesto a propósito (dórico con 6ª menor) lo detecta.
  - `node pruebas/revisar_hojas.js 320,360 1-60 [variantes]`: en Chrome, cada hoja al abrir y después de revisar todo mal: errores de consola, desbordes, texto cortado, selects cortados y alturas de 44 px.
  - `node pruebas/probar_tipos.js [carpeta]`: con clics, 50 hojas con tipos nuevos: mitad bien y mitad mal, revisa, verde/rojo y la correcta debajo, corrige y queda «¡Hoja perfecta!».

## Revisión del libro 1 de piano con la dueña (10-nov-2026)
- **Hoja de la lección 1:** sin `T.metronomo` (las cuentas de pulsos por minuto y por segundo son difíciles para un niño de 8 años). La lección 48 lo conserva.
- **Pasos de la hoja** (`leccion.js`): ya no dicen «toca Imprimir».
- **Ritmo:** los pasos de las lecciones de ritmo (`leccion.js`, `TAMBOR`) y la consigna de `ritmo.html` ya no piden palmear ni tocar el pecho. Ahora se toca el tambor de la pantalla, o cualquier tecla en la computadora, y la app marca si fue a tiempo.
- **Retraso del sonido:**
  - el tambor de `ritmo.html` es un chasquido (ruido filtrado a 1800 Hz) más un cuerpo de 240 → 110 Hz (`sonidoTambor`); antes era un seno de 140 Hz, que casi no se oía en parlantes chicos y parecía llegar tarde;
  - en `ritmo.html`, `piano.html` y `violin.html` el audio usa `latencyHint: 'interactive'` y se despierta con el primer toque o tecla en cualquier parte;
  - el ataque del piano pasó de 40 a 5 ms y el del violín de 80 a 20 ms;
  - con audífonos Bluetooth sigue habiendo un retraso que la página no puede quitar.
- **Lectura de notas** (`generarSiguienteNotaJuego`, piano y violín): con 3 notas o menos puede repetir la misma, pero nunca 3 veces seguidas, y la nota repetida hace un destello. Antes, sol y mi salían siempre alternadas.
- (11-nov) «Dibuja la nota» ya no dice «(en papel, dibuja una redonda)».

## Teclas del piano proporcionadas (15-nov-2026, la dueña: «en mi teléfono las teclas no son proporcionales, el largo con el ancho»)
- **Antes:** el alto del teclado era `clamp(150px, 30vh, 280px)`: en un celular, teclas de 28 px de ancho y 250 de largo.
- **Ahora** (`construirTecladoPiano` en `piano.html`): el alto sale del ancho de la tecla blanca × `PROPORCION_TECLA` = **3,9** (piso 96 px, tope 280). La dueña lo eligió viéndolo en vivo: 5,4 → 4,5 → 3,9 («más cortas», «un poco más»). En un celular de 390 px: 28 × 109 px; en computadora sigue en 280 (el tope).
- Para probar otro valor sin tocar el código: `?proporcion=4.5`.
- **Cómo se revisó en vivo:** un proxy de la sesión en el puerto 8011 reenvía al servidor local (8010) y recarga la página sola cuando cambia un archivo de `practica/`; se abrió en el navegador de Playwright a 390 × 844 y sirve también desde el celular por la IP de la computadora (misma wifi).

## Más teclas en pantallas anchas (17-dic-2026, sin subir; la dueña: «añade unas teclas más al piano porque veo que sí alcanzan unas más; recuerda mantener lo estético y proporcionado»)
- **Antes:** siempre 12 blancas (Do4–Sol5). En la computadora llegaban al tope de 280 px de alto y se ensanchaban: 90 × 280 px (proporción 3,1) de 1280 a 1920, 81 × 280 (3,5) a 1024. En el celular y la tableta ya tenían la proporción 3,9.
- **Ahora** (`ajustarRango` en `piano.html`, llamado desde `blancasVisibles`): se cuentan cuántas blancas de 280 px de alto con la proporción 3,9 (unos 72 px de ancho) caben a lo ancho del teclado. Las que pasen de 12 se suman arriba, una por vez, hasta Do6 (`BLANCAS_EXTRA`: La5, Si5, Do6). Con 15 son dos octavas completas, de Do a Do. `TECLADO_HASTA` y `totalBlancas` pasaron a `let` y se recalculan al cambiar el tamaño de la ventana. El tope (`ALTO_TECLA_MAXIMO` 280) y el piso (`ALTO_TECLA_MINIMO` 96) no cambian, y el teclado sigue en la misma columna de 1100 px.
- **Medido** (`node pruebas/piano_teclado.js [carpeta] [prefijo]`):

| Pantalla | Antes | Ahora |
|---|---|---|
| 320 × 568 | 11 de 12 (con flechas), 24 × 96 | igual |
| 360 × 740 | 12 (Do4–Sol5), 25,5 × 99 | igual |
| 390 × 844 | 12, 28 × 109 | igual |
| 768 × 1024 | 12, 59,5 × 232 | igual |
| 1024 × 600 | 12, 81 × 280 (3,5) | **13 (Do4–La5), 75 × 280 (3,75)** |
| 1280 × 720, 1366 × 768 y 1920 × 1080 | 12, 90 × 280 (3,1) | **15 (Do4–Do6), 72 × 280 (3,9)** |

- Encima del teclado sale «Octava central | 1 octava arriba | 2 arriba» (el Do6 es la octava 5, con su tono neutro `oct-5`). Las negras quedan en la unión de sus blancas.
- **Lo que cambia en el juego:** el acorde de 7 desde Do5 suena en su lugar (Do5 Mi5 Sol5 Si♭5; antes el Si♭ bajaba una octava). En los intervalos y las escalas hay más teclas de partida. Las notas que no caben arriba siguen bajando una octava (`obtenerNotasAcorde`), y la regla del nombre de la nota y `recordarOctava` no cambian.
- **Pruebas:** `piano_teclado.js` mide los 8 tamaños (320, 360, 390, 768, 1024 × 600, 1280 × 720, 1366 × 768, 1920 × 1080) sin fallas: sin scroll de lado, nada se sale, centrado, las negras en su lugar. Prueba también los acordes, el juego, el recordatorio, 40 intervalos y el modo lección (etapa 2-3, semana 28 de intervalos y semana 44 de escalas). Con `PAGINA=/practica/otra.html` mide otra copia. `revision_tamanos.js`: piano sin hallazgos nuevos (los botones de acordes de 34 px a 1280 ya estaban). `sonidos_test.js`: 19/19. Las capturas de antes y después quedaron en `C:\Users\Aby\AppData\Local\Temp\claude\piano-teclas\`.

## Revisión en 7 tamaños de pantalla con impeccable (15-nov-2026, pedido de la dueña)
- **Cómo:** `impeccable live` (config en `.impeccable/live/config.json`: piano, violín y ritmo; la dueña abre las páginas en su navegador con el servidor local en 8010 y ve la barra de Impeccable) más una revisión automática a 320×568, 360×740, 390×844, 740×360 (celular acostado), 768×1024, 1024×768 y 1280×800: scroll horizontal, elementos que se salen, botones de menos de 40 px para el dedo, la insignia de estrellas sobre el pentagrama y el tambor. Prueba: `node pruebas/revision_tamanos.js` (con el servidor local; deja las capturas en `Libro_Sprinkloud/revision-app/tamanos/`). **Ojo:** `impeccable live` inyecta un script en los tres HTML; antes de un commit hay que correr `impeccable live-server stop`, que lo quita.
- **Lo que salió y se arregló:**
  - piano a 320 px: la insignia de estrellas pisaba la primera línea del pentagrama. En celulares angostos (≤ 430 px) la insignia va arriba del pentagrama, pegada a la derecha, en piano y violín;
  - botones para el dedo (`pointer: coarse`): en ritmo, `.tool`, `.chip` y el asa «Tarjetas» pasan de 34–38 a 44 px de alto y el tachito «Borrar el compás» de 36 a 44; en piano, `.btn-modo` y `.btn-acorde` miden 44 × 44 como mínimo (antes 40, y «7» medía 34 de ancho).
- **Lo que queda como está, a propósito:** las filas de opciones de ritmo se desplazan de lado en celulares (es su diseño; «Repetir» aparece cortado al borde como pista de que hay más); los círculos de las notas del violín miden de 29 a 40 px porque siguen el mástil dibujado (agrandarlos los montaría unos sobre otros); el deslizador del tempo mide 24 px de alto pero su perilla es más grande; en computadora, con mouse, los botones de 34–38 px están bien. En el celular acostado (740 × 360) el tambor cubre parte de las tarjetas mientras suena: no hay dónde más ponerlo con 360 px de alto.

## Estrellas solas, cinco y amarillas (15-nov-2026, pedido de la dueña)
- **Piano y violín:** se quitaron «Aciertos · Seguidos» y la explicación «1 estrella: 5 aciertos…». Quedan solo las estrellas, como una píldora en la **esquina superior derecha de la tarjeta del pentagrama** (`.estrellas-juego` dentro de `.contenedor-pentagrama-bloque`, que ahora es `position: relative`). Es lo que el alumno mira mientras juega.
- **Son 5** (antes 3): 3 aciertos, 6 aciertos, 4 seguidos, 6 seguidos y 8 seguidos (`contarEstrellas`). La app no lo explica. Al completarlas: «¡Cinco estrellas!». Las tarjetas «¿Qué hago?» dicen «Junta 5 estrellas» y la camarita «N de 5 estrellas».
- **Color:** amarillo brillante `#F7C948` con borde `#D4961C` (la dueña: «más amarillo para que se vean más brillantes»), en vez del ocre `--gold`.
- Capturas antes/después en `Libro_Sprinkloud/revision-app/estrellas/` (carpeta fuera de git).

## Apps sin explicaciones (14-nov-2026, la dueña: «queremos que todas las apps sean lo más intuitivas posible»)
- **`ritmo.html`:** se quitó la barra `.consigna` («Crea tu ritmo con las tarjetas, dale ▶…») y su CSS. La app se entiende sola; `pruebas/tambor_movil.js` sigue pasando (tambor centrado, sin chocar con nada).
- **Tarjetas «¿Qué hago?» (`leccion.js`, `pasos()`):** cada paso son dos o tres palabras («Toca ▶.», «Tambor 🥁 en cada nota.», «Crea tu ritmo.»). La camarita: «Al final, 📷 y envíala.» y las notas: «Notas de hoy: Do, Re, Mi.». Se mantienen el tema y «Tu meta» de la guía. Los pasos largos de piano, violín, oído, hojas, armaduras, círculo, acordes y modos también se acortaron. `copiar_motores.py` no cambia (copia solo GUIA, notas y ritmos).

## Orden de los ♯ / ♭: se anota y se compara (21-nov-2026, pedido de la dueña; publicado el 21-nov)
- **`armaduras.html`, `nuevaOrden`:** ya no se piden siempre las 7. Cada pregunta pide una cantidad al azar, de 2 a 7 («Toca los 4 primeros sostenidos en orden»); los 7 botones siguen a la vista, así que el alumno elige cuáles y en qué orden.
- **Se anota lo que presiona:** cada toque llena una casilla de la fila «Tu orden» (`#comparar`, `.fila-orden`).
- **Al terminar aparece debajo «El orden»** correcto, casilla por casilla, y las de «Tu orden» quedan en verde o rojo. El pentagrama muestra la armadura con esa cantidad.
- **Sin frase que explique el error** (la dueña: «con la comparación ya queda entendido»): se quitó «Bien 5 de 7. 2º: pusiste…» y la regla «El orden: …». Solo dice «¡Perfecto!» cuando todo está bien.
- El nombre de la fila va arriba de las casillas y la letra se achica con la pantalla: con 7 casillas cabe en 320 px.
- Probado a 390 y 320 px, con sostenidos (etapa 4, lección 5) y bemoles (lección 6), bien y mal: sin errores ni texto cortado.
- **El bosque tiene su propia versión** de este ejercicio (`App_Bosque/js/actividades.js`): se cambió igual el mismo día.

## La hoja y las preguntas sueltas del bosque (8-dic-2026)
- En `practica/hojas.html`, el ejercicio «Toca donde va la nota» (`dibujar`) suma a su campo `limpiar()` (borra lo tocado) y `mostrar()` (dibuja en verde, a la izquierda, dónde iba la nota). En el sitio no cambia nada; lo usa el bosque, que ahora muestra la hoja como preguntas sueltas (ver `App_Bosque/CLAUDE.md`). Las líneas adicionales salen de `lineasPara(k, grupo, color)`.

## Lo nuevo apaga lo anterior (15-dic-2026, publicado)
La dueña: al volver a dar play o al empezar otra cosa, lo anterior seguía sonando y se mezclaba. Regla: lo que empieza apaga lo que sonaba o estaba programado, con un fundido de 40 ms (sin clic). Los efectos cortos (bien, mal, estrella, tambor) siguen yendo directo a los parlantes y no se cortan. Un acorde suena junto.
- **`practica/sonido-comun.js` (nuevo, `window.SprinkloudSonido`):** lo cargan oído, acordes, modos, piano, violín, ritmo, partituras y afinador.
  - `salida(ctx)`: el bus donde va lo que se puede apagar.
  - `callarTodo()`: funde y desconecta el bus, cancela los `luego`, la voz (`speechSynthesis`) y los `<audio>`/`<video>`, y llama lo registrado con `alCallar(fn)`.
  - `luego(ms, fn)`: un `setTimeout` que `callarTodo` cancela.
  - `nota(ctx, t, linea)`: una línea de una nota a la vez (lo que llega a menos de 50 ms es un acorde).
  - `tecla(ctx)`: para pianos y violines virtuales: una tecla nueva apaga la anterior, salvo si se tocan juntas.
- **Por app:** oído, acordes y modos callan todo al escuchar y al pasar a la siguiente (antes se encimaban); piano y violín cortan la nota anterior (sonaban 1,2–1,5 s encima); en el piano, el juego de intervalos va en una línea; ritmo calla al tocar una tarjeta con el ▶ sonando, al volver a dar ▶, en el dictado y al cerrarlo; partituras: ■ Parar funde en vez de cortar de golpe; afinador: escuchar dos veces no duplica.
- **`practica/lectura.js`:** los 12 clics de la cuenta ya programados seguían sonando después de ■ Parar, Otra lectura o Cerrar. Ahora van por un nodo propio que `parar()` funde. Al empezar calla lo del sitio y lo del bosque (`window.Sonido`).
- **`hojas.html`** (hecho después, cuando terminó la revisión del libro 5): carga `sonido-comun.js`; el 🔊 de «Lee la melodía» (`tocarMelodia`) calla lo que sonaba con `callarTodo()` (fundido, sin clic) y sus notas van por `salidaHoja(ac)` (la salida común), así lo que empiece después la apaga. Sin `SprinkloudSonido` (la prueba sin navegador, el bosque) sigue como antes. El parche del bosque en `copiar_motores.py` busca estas líneas nuevas.
- **Pruebas:**
  - `pruebas/contar_sonidos.js`: instrumento que se inyecta antes de cargar la página. Cuenta las fuentes de audio (osciladores y buffers) que todavía tienen camino hasta los parlantes (`window.__sonido`: `marca`, `viejos`, `nuevos`, `sonando`, `pendientes`, `creadasDesde`). `AudioBufferSourceNode` tiene su propio `start`, por eso se envuelve cada prototipo.
  - `node pruebas/sonidos_test.js` (con `servidor-local.js` en 8010; `SITIO=<url>` para otra dirección): 19 casos con clics reales y sin errores de consola (el 19 es el 🔊 de la hoja de la lección 13). Local: 19/19. El sitio publicado: falla en 16.
  - `hojas_test.js` 4800 hojas, 0 errores; `revisar_hojas.js` 0 hallazgos.
