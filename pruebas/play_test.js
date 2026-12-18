/* Prueba de api/play.js (la compra de Google Play) sin internet: Google y el sistema son falsos.
   node pruebas/play_test.js */
const crypto = require('crypto');
const path = require('path');

let ok = 0, mal = 0;
const ver = (nombre, cond, extra) => { if (cond) ok++; else { mal++; console.log('✗', nombre, extra === undefined ? '' : JSON.stringify(extra)); } };

const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', { modulusLength: 2048 });
const CUENTA = { client_email: 'play-bosque@proyecto.iam.gserviceaccount.com', private_key: privateKey.export({ type: 'pkcs8', format: 'pem' }) };
const SECRETO = 'x'.repeat(40);
const TOKEN = 'tokenDePrueba.' + 'a'.repeat(60);
const ANTERIOR = 'tokenAnterior.' + 'b'.repeat(60);
const sha = t => crypto.createHash('sha256').update(t).digest('hex');
const futuro = new Date(Date.now() + 30 * 864e5).toISOString();
const pasado = new Date(Date.now() - 864e5).toISOString();

// ---- Google y el sistema falsos ----
let llamadas = [];
let google = {};          // lo que devuelve subscriptionsv2
let sistema = {};         // lo que devuelve el sistema
let estadoGoogle = 200, estadoAck = 200, estadoToken = 200;
global.fetch = async (url, op = {}) => {
  const u = String(url);
  const c = { url: u, op, cuerpo: op.body };
  llamadas.push(c);
  const resp = (status, json) => ({ ok: status >= 200 && status < 300, status, json: async () => json });
  if (u === 'https://oauth2.googleapis.com/token') {
    const p = new URLSearchParams(op.body);
    const [h, b, f] = p.get('assertion').split('.');
    c.jwt = { h: JSON.parse(Buffer.from(h, 'base64url')), b: JSON.parse(Buffer.from(b, 'base64url')),
      valida: crypto.verify('sha256', Buffer.from(h + '.' + b), publicKey, Buffer.from(f, 'base64url')) };
    return resp(estadoToken, estadoToken === 200 ? { access_token: 'permiso-1', expires_in: 3599 } : { error: 'invalid_grant' });
  }
  if (u.includes('/purchases/subscriptionsv2/tokens/')) return resp(estadoGoogle, google);
  if (u.endsWith(':acknowledge')) return resp(estadoAck, {});
  if (u.startsWith('https://script.google.com/')) { c.datos = JSON.parse(op.body); return resp(200, sistema); }
  throw new Error('URL inesperada ' + u);
};

const play = require(path.join(__dirname, '..', 'api', 'play.js'));

function llamar(metodo, cuerpo, origen = 'https://sprinkloud.github.io') {
  return new Promise(fin => {
    const res = { cab: {}, codigo: 0, setHeader(k, v) { this.cab[k] = v; }, status(c) { this.codigo = c; return this; },
      json(j) { this.cuerpo = j; fin(this); }, end() { fin(this); } };
    play({ method: metodo, headers: { origin: origen }, body: cuerpo }, res);
  });
}
const conVariables = () => { process.env.PLAY_CUENTA = JSON.stringify(CUENTA); process.env.AVISOS_SECRETO = SECRETO; };
const reiniciar = () => {
  llamadas = []; estadoGoogle = 200; estadoAck = 200; estadoToken = 200;
  google = { subscriptionState: 'SUBSCRIPTION_STATE_ACTIVE', acknowledgementState: 'ACKNOWLEDGEMENT_STATE_PENDING',
    latestOrderId: 'GPA.1234-5678-9012-34567', regionCode: 'EC', testPurchase: {},
    lineItems: [{ productId: 'app_mensual', expiryTime: futuro, offerDetails: { basePlanId: 'mensual', offerId: 'prueba-14-dias' } }] };
  sistema = { ok: true, id: 'A-0002', clave: 'claveDelBosque1234567890', vence: futuro.slice(0, 10), vigente: true };
};
const de = parte => llamadas.filter(c => c.url.includes(parte));

(async () => {
  // 1. sin variables
  delete process.env.PLAY_CUENTA; delete process.env.AVISOS_SECRETO; reiniciar();
  let r = await llamar('POST', { token: TOKEN });
  ver('sin variables: 503', r.codigo === 503, r.codigo);
  ver('sin variables: no llama a nadie', llamadas.length === 0);
  conVariables();

  // 2. CORS y métodos
  r = await llamar('OPTIONS', null);
  ver('OPTIONS 204', r.codigo === 204);
  ver('CORS del bosque', r.cab['Access-Control-Allow-Origin'] === 'https://sprinkloud.github.io');
  r = await llamar('OPTIONS', null, 'https://otro.com');
  ver('otro origen sin CORS', !r.cab['Access-Control-Allow-Origin']);
  r = await llamar('GET', null);
  ver('GET 405', r.codigo === 405);

  // 3. comprobante raro
  reiniciar();
  for (const t of ['', 'corto', 'con espacios ' + 'a'.repeat(30), 'x'.repeat(2001)]) {
    r = await llamar('POST', { token: t });
    ver('comprobante raro 400: ' + t.slice(0, 12), r.codigo === 400);
  }
  ver('comprobante raro: no llama a Google', llamadas.length === 0);

  // 4. compra buena (cuerpo como texto, como lo manda el bosque)
  reiniciar(); play._olvidarPermiso();
  r = await llamar('POST', JSON.stringify({ token: TOKEN, k: 'claveVieja', nombre: 'Luz', local: { semana: 30, malvaviscos: 50 } }));
  ver('compra buena 200', r.codigo === 200, r.cuerpo);
  ver('devuelve la clave del sistema', r.cuerpo && r.cuerpo.clave === sistema.clave && r.cuerpo.vigente === true && r.cuerpo.producto === 'app_mensual');
  const jwt = de('oauth2')[0].jwt;
  ver('firma RS256 válida', jwt && jwt.valida && jwt.h.alg === 'RS256');
  ver('permiso solo de Play', jwt.b.scope === 'https://www.googleapis.com/auth/androidpublisher' && jwt.b.iss === CUENTA.client_email && jwt.b.exp - jwt.b.iat === 3600);
  ver('pregunta por el comprobante', de('subscriptionsv2')[0].url.endsWith('/applications/com.sprinkloud.bosque/purchases/subscriptionsv2/tokens/' + TOKEN)
    && de('subscriptionsv2')[0].op.headers.Authorization === 'Bearer permiso-1');
  const d = de('script.google')[0].datos;
  ver('al sistema: acción y secreto', d.accion === 'playActivar' && d.secreto === SECRETO && d.play === true);
  ver('al sistema: la huella, nunca el comprobante', d.huella === sha(TOKEN) && !JSON.stringify(d).includes(TOKEN));
  ver('al sistema: producto, vence, pedido, prueba, país', d.producto === 'app_mensual' && d.vence === futuro && d.pedido === 'GPA.1234-5678-9012-34567' && d.prueba === true && d.pais === 'EC' && d.vigente === true);
  ver('al sistema: clave, nombre y avance', d.k === 'claveVieja' && d.nombre === 'Luz' && d.local.semana === 30 && d.anterior === '');
  const orden = llamadas.map(c => c.url.includes('script.google') ? 'sistema' : c.url.endsWith(':acknowledge') ? 'ack' : 'otro');
  ver('confirma a Google DESPUÉS de anotar', orden.indexOf('ack') > orden.indexOf('sistema') && orden.includes('ack'), orden);
  ver('confirma el producto correcto', de(':acknowledge')[0].url.endsWith('/purchases/subscriptions/app_mensual/tokens/' + TOKEN + ':acknowledge'));

  // 5. el permiso se reusa
  reiniciar();
  await llamar('POST', { token: TOKEN });
  ver('el permiso de Google se reusa', de('oauth2').length === 0);

  // 6. ya confirmada: no se confirma otra vez
  reiniciar(); google.acknowledgementState = 'ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED';
  r = await llamar('POST', { token: TOKEN });
  ver('ya confirmada: 200 sin acknowledge', r.codigo === 200 && de(':acknowledge').length === 0);

  // 7. renovación con cambio a anual (linkedPurchaseToken)
  reiniciar(); google.linkedPurchaseToken = ANTERIOR; google.lineItems[0].productId = 'app_anual';
  r = await llamar('POST', { token: TOKEN });
  ver('anual: manda la huella anterior', de('script.google')[0].datos.anterior === sha(ANTERIOR) && de('script.google')[0].datos.producto === 'app_anual');
  ver('anual: confirma app_anual', de(':acknowledge')[0].url.includes('/subscriptions/app_anual/'));

  // 8. vencida: se anota (para cerrar la app) pero no se confirma
  reiniciar(); google.subscriptionState = 'SUBSCRIPTION_STATE_EXPIRED'; google.lineItems[0].expiryTime = pasado; sistema.vigente = false;
  r = await llamar('POST', { token: TOKEN });
  ver('vencida: 200 y vigente false', r.codigo === 200 && r.cuerpo.vigente === false && de('script.google')[0].datos.vigente === false);
  ver('vencida: no se confirma', de(':acknowledge').length === 0);

  // 9. cancelada pero pagada hasta el vencimiento: sigue abierta
  reiniciar(); google.subscriptionState = 'SUBSCRIPTION_STATE_CANCELED';
  await llamar('POST', { token: TOKEN });
  ver('cancelada con días pagados: vigente', de('script.google')[0].datos.vigente === true);

  // 10. pendiente
  reiniciar(); google.subscriptionState = 'SUBSCRIPTION_STATE_PENDING';
  r = await llamar('POST', { token: TOKEN });
  ver('pendiente: 202 sin anotar', r.codigo === 202 && r.cuerpo.pendiente && de('script.google').length === 0);

  // 11. Google no la conoce
  for (const e of [400, 404, 410]) {
    reiniciar(); estadoGoogle = e;
    r = await llamar('POST', { token: TOKEN });
    ver('Google ' + e + ': 400', r.codigo === 400 && de('script.google').length === 0);
  }
  reiniciar(); estadoGoogle = 500;
  r = await llamar('POST', { token: TOKEN });
  ver('Google 500: 502', r.codigo === 502);

  // 12. otro producto
  reiniciar(); google.lineItems[0].productId = 'otra_cosa';
  r = await llamar('POST', { token: TOKEN });
  ver('otro producto: 400', r.codigo === 400 && de('script.google').length === 0);

  // 13. el sistema falla: NO se confirma (Google la devolvería si nunca se anota, y el celular reintenta)
  reiniciar(); sistema = { error: 'Secreto incorrecto.' };
  r = await llamar('POST', { token: TOKEN });
  ver('sistema con error: 502 y sin acknowledge', r.codigo === 502 && de(':acknowledge').length === 0);
  ver('el error no muestra detalles internos', !JSON.stringify(r.cuerpo).includes('Secreto'));

  // 14. el acknowledge falla: igual responde bien (el celular vuelve a mandarla mañana)
  reiniciar(); estadoAck = 500;
  r = await llamar('POST', { token: TOKEN });
  ver('acknowledge falla: igual 200', r.codigo === 200 && r.cuerpo.clave);

  // 15. permiso de Google rechazado
  reiniciar(); play._olvidarPermiso(); estadoToken = 400;
  r = await llamar('POST', { token: TOKEN });
  ver('cuenta de servicio rechazada: 502', r.codigo === 502 && de('subscriptionsv2').length === 0);

  // 16. avance demasiado grande no viaja
  reiniciar(); play._olvidarPermiso();
  await llamar('POST', { token: TOKEN, local: { x: 'y'.repeat(70000) } });
  ver('avance enorme: se manda null', de('script.google')[0].datos.local === null);

  console.log(mal ? `play: ${ok}/${ok + mal} (${mal} fallas)` : `play: ${ok}/${ok}`);
  process.exit(mal ? 1 : 0);
})();
