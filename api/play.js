/* La compra de la app en Google Play (18-dic-2026). La app de Android del bosque (App_Bosque_Play) compra con la Digital
   Goods API y manda aquí el comprobante (purchaseToken). Aquí:
   1. se pregunta a Google si la compra es de verdad (Google Play Developer API, purchases.subscriptionsv2), con la cuenta
      de servicio del club (firma RS256, solo con el crypto de Node, sin paquetes);
   2. se anota en el sistema (Registro_Sprinkloud/maestros, 9i, acción playActivar) con el secreto de los avisos; el
      sistema dice a qué cuenta va y devuelve su clave del bosque;
   3. recién entonces se confirma la compra a Google (acknowledge): sin confirmar en 3 días, Google la devuelve. Si algo
      falla antes, no se confirma, y el celular la vuelve a mandar la próxima vez que se abra la app.
   Variables de Vercel: PLAY_CUENTA (el archivo JSON de la cuenta de servicio, completo) y AVISOS_SECRETO (el de avisos). */
const crypto = require('crypto');

const PAQUETE = 'com.sprinkloud.bosque';
const PRODUCTOS = ['app_mensual', 'app_anual'];
const SISTEMA = 'https://script.google.com/macros/s/AKfycbyyS3H2cdaXUz9zj1oilSdmsrF6ANcy0zPkGD4NuZZNUMj7QdO8A29pioM-jYNlf7YL/exec';
const ORIGENES = ['https://sprinkloud.github.io', 'http://localhost:8020'];
// con estos estados la app sigue abierta hasta expiryTime (CANCELED = no se renueva, pero ya está pagada)
const VIGENTES = ['SUBSCRIPTION_STATE_ACTIVE', 'SUBSCRIPTION_STATE_IN_GRACE_PERIOD', 'SUBSCRIPTION_STATE_CANCELED'];
const API = 'https://androidpublisher.googleapis.com/androidpublisher/v3/applications/' + PAQUETE + '/purchases/';

const b64 = x => Buffer.from(x).toString('base64url');
const huella = t => crypto.createHash('sha256').update(String(t)).digest('hex');
const corto = (v, n) => String(v == null ? '' : v).slice(0, n);

/** El permiso de Google para la cuenta de servicio (dura una hora; se guarda mientras la función siga despierta). */
let acceso = null;
async function permisoGoogle(cuenta, ahora = Date.now()) {
  if (acceso && acceso.email === cuenta.client_email && acceso.hasta > ahora + 60000) return acceso.token;
  const iat = Math.floor(ahora / 1000);
  const cuerpo = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' })) + '.' + b64(JSON.stringify({
    iss: cuenta.client_email, scope: 'https://www.googleapis.com/auth/androidpublisher',
    aud: 'https://oauth2.googleapis.com/token', iat, exp: iat + 3600 }));
  const firma = crypto.sign('sha256', Buffer.from(cuerpo), cuenta.private_key);
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', signal: AbortSignal.timeout(8000),
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: cuerpo + '.' + b64(firma) }).toString() });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.access_token) throw new Error('permiso de Google: ' + r.status + ' ' + (d.error || ''));
  acceso = { email: cuenta.client_email, token: d.access_token, hasta: ahora + (Number(d.expires_in) || 3600) * 1000 };
  return acceso.token;
}

function responder(res, codigo, cuerpo) { return res.status(codigo).json(cuerpo); }

module.exports = async (req, res) => {
  const origen = req.headers && req.headers.origin;
  if (ORIGENES.includes(origen)) { res.setHeader('Access-Control-Allow-Origin', origen); res.setHeader('Vary', 'Origin'); }
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    return res.status(204).end();
  }
  if (req.method !== 'POST') return responder(res, 405, { error: 'Solo POST.' });
  const { PLAY_CUENTA, AVISOS_SECRETO } = process.env;
  let cuenta = null;
  try { cuenta = JSON.parse(PLAY_CUENTA || ''); } catch (e) { }
  if (!cuenta || !cuenta.client_email || !cuenta.private_key || !AVISOS_SECRETO) return responder(res, 503, { error: 'La compra todavía no está lista. Intenta más tarde.' });
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
  const token = String(d && d.token || '');
  if (!/^[\w.\-]{20,2000}$/.test(token)) return responder(res, 400, { error: 'No encontramos esa compra en Google Play.' });

  try {
    const permiso = await permisoGoogle(cuenta);
    // 1) ¿es de verdad?
    const r = await fetch(API + 'subscriptionsv2/tokens/' + encodeURIComponent(token), { headers: { Authorization: 'Bearer ' + permiso }, signal: AbortSignal.timeout(8000) });
    if (r.status === 400 || r.status === 404 || r.status === 410) return responder(res, 400, { error: 'No encontramos esa compra en Google Play.' });
    if (!r.ok) throw new Error('Google Play respondió ' + r.status);
    const s = await r.json();
    const item = (s.lineItems || []).find(x => PRODUCTOS.includes(x.productId));
    if (!item || !item.expiryTime) return responder(res, 400, { error: 'Esa compra no es de la app del bosque.' });
    if (s.subscriptionState === 'SUBSCRIPTION_STATE_PENDING') return responder(res, 202, { pendiente: true, error: 'Tu pago está pendiente. Cuando Google lo confirme, abre la app otra vez.' });
    const vigente = VIGENTES.includes(s.subscriptionState) && Date.parse(item.expiryTime) > Date.now();

    // 2) anotarla en el sistema: él decide a qué cuenta va y devuelve su clave
    const local = d.local && typeof d.local === 'object' && JSON.stringify(d.local).length < 60000 ? d.local : null;
    const m = await fetch(SISTEMA, { method: 'POST', signal: AbortSignal.timeout(25000), headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'playActivar', play: true, secreto: AVISOS_SECRETO, huella: huella(token),
        anterior: s.linkedPurchaseToken ? huella(s.linkedPurchaseToken) : '', producto: item.productId, vence: item.expiryTime, vigente,
        pedido: corto(s.latestOrderId, 40), prueba: !!s.testPurchase, pais: corto(s.regionCode, 4),
        k: corto(d.k, 80), nombre: corto(d.nombre, 40), local }) });
    const sis = await m.json().catch(() => null);
    if (!sis || sis.error || !sis.clave) throw new Error('el sistema: ' + (sis && sis.error || m.status));

    // 3) confirmarla a Google, solo ya anotada
    if (vigente && s.acknowledgementState === 'ACKNOWLEDGEMENT_STATE_PENDING') {
      const a = await fetch(API + 'subscriptions/' + item.productId + '/tokens/' + encodeURIComponent(token) + ':acknowledge', { method: 'POST',
        headers: { Authorization: 'Bearer ' + permiso, 'Content-Type': 'application/json' }, body: '{}', signal: AbortSignal.timeout(8000) });
      if (!a.ok) console.error('No se pudo confirmar la compra a Google:', a.status);   // el celular la vuelve a mandar
    }
    return responder(res, 200, { ok: true, clave: sis.clave, vence: sis.vence, vigente: !!sis.vigente, producto: item.productId });
  } catch (e) {
    console.error(e && e.message);
    return responder(res, 502, { error: 'No se pudo revisar la compra. Intenta otra vez en un momento.' });
  }
};
module.exports.huella = huella;
module.exports.permisoGoogle = permisoGoogle;
module.exports._olvidarPermiso = () => { acceso = null; };
