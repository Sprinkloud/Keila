/* Avisos del bosque (16-dic-2026): manda las notificaciones Web Push a los celulares de los alumnos.
   Quién recibe qué lo decide el proyecto de maestros (Registro_Sprinkloud/maestros, sección 9g), que llama aquí cada hora con
   la lista. Apps Script no puede firmar ES256 ni cifrar AES-GCM: eso se hace aquí, solo con el crypto de Node (sin paquetes).
   - Firma VAPID (RFC 8292): JWT ES256 con la llave privada del club.
   - Cifrado aes128gcm (RFC 8291 y 8188) del texto con las llaves del celular.
   Variables de Vercel: AVISOS_SECRETO (el mismo que guarda maestros), VAPID_PUBLICA y VAPID_PRIVADA (base64url). */
const crypto = require('crypto');

const b64 = b => Buffer.from(b).toString('base64url');
const deB64 = s => Buffer.from(String(s || '').replace(/=+$/, ''), 'base64url');
const ASUNTO = 'https://sprinkloud.vercel.app';

/** La llave privada VAPID como objeto de Node (de los 32 bytes de «d» y los 65 de la pública). */
function llaveVapid(publica, privada) {
  const pub = deB64(publica);
  return crypto.createPrivateKey({ format: 'jwk', key: { kty: 'EC', crv: 'P-256', d: b64(deB64(privada)), x: b64(pub.subarray(1, 33)), y: b64(pub.subarray(33, 65)) } });
}

/** El encabezado Authorization de VAPID para el servidor de avisos de ese celular. */
function vapid(endpoint, publica, llave) {
  const aud = new URL(endpoint).origin;
  const cuerpo = b64(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' +
    b64(JSON.stringify({ aud, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: ASUNTO }));
  const firma = crypto.sign('sha256', Buffer.from(cuerpo), { key: llave, dsaEncoding: 'ieee-p1363' });
  return 'vapid t=' + cuerpo + '.' + b64(firma) + ', k=' + publica;
}

/** Cifra el texto para un celular (aes128gcm, un solo registro). */
function cifrar(texto, p256dh, auth) {
  const uaPub = deB64(p256dh), secreto = deB64(auth);
  if (uaPub.length !== 65 || secreto.length !== 16) throw new Error('llaves del celular inválidas');
  const ecdh = crypto.createECDH('prime256v1');
  const asPub = ecdh.generateKeys();
  const compartido = ecdh.computeSecret(uaPub);
  const info = Buffer.concat([Buffer.from('WebPush: info\0'), uaPub, asPub]);
  const ikm = Buffer.from(crypto.hkdfSync('sha256', compartido, secreto, info, 32));
  const sal = crypto.randomBytes(16);
  const cek = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: aes128gcm\0'), 16));
  const nonce = Buffer.from(crypto.hkdfSync('sha256', ikm, sal, Buffer.from('Content-Encoding: nonce\0'), 12));
  const c = crypto.createCipheriv('aes-128-gcm', cek, nonce);
  const cifrado = Buffer.concat([c.update(Buffer.concat([Buffer.from(texto), Buffer.from([2])])), c.final(), c.getAuthTag()]);
  const rs = Buffer.alloc(4); rs.writeUInt32BE(4096);
  return Buffer.concat([sal, rs, Buffer.from([asPub.length]), asPub, cifrado]);
}

/** Un aviso a un celular. Devuelve el código del servidor de avisos (201 = entregado; 404 y 410 = ya no existe). */
async function mandar(a, publica, llave) {
  let url;
  try { url = new URL(a.endpoint); } catch (e) { return 400; }
  if (url.protocol !== 'https:') return 400;
  const cuerpo = cifrar(JSON.stringify({ titulo: String(a.titulo || '').slice(0, 80), texto: String(a.texto || '').slice(0, 160), etiqueta: String(a.etiqueta || 'bosque').slice(0, 20) }), a.p256dh, a.auth);
  const r = await fetch(a.endpoint, { method: 'POST', body: cuerpo, signal: AbortSignal.timeout(8000), headers: {
    Authorization: vapid(a.endpoint, publica, llave), 'Content-Encoding': 'aes128gcm', 'Content-Type': 'application/octet-stream',
    TTL: '14400', Urgency: 'normal' } });
  return r.status;
}

function igual(a, b) { const x = Buffer.from(String(a || '')), y = Buffer.from(String(b || '')); return x.length === y.length && crypto.timingSafeEqual(x, y); }

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Solo POST.' });
  const { AVISOS_SECRETO, VAPID_PUBLICA, VAPID_PRIVADA } = process.env;
  if (!AVISOS_SECRETO || !VAPID_PUBLICA || !VAPID_PRIVADA) return res.status(503).json({ error: 'Sin configurar.' });
  let d = req.body;
  if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { d = null; } }
  if (!d || !igual(d.secreto, AVISOS_SECRETO)) return res.status(401).json({ error: 'No autorizado.' });
  const avisos = Array.isArray(d.avisos) ? d.avisos.slice(0, 300) : [];
  const llave = llaveVapid(VAPID_PUBLICA, VAPID_PRIVADA);
  const resultados = [];
  for (let i = 0; i < avisos.length; i += 20) {   // de 20 en 20, para no abrir cientos de conexiones a la vez
    const lote = await Promise.all(avisos.slice(i, i + 20).map(a => mandar(a, VAPID_PUBLICA, llave).catch(() => 0)));
    lote.forEach(estado => resultados.push({ estado }));
  }
  return res.status(200).json({ ok: true, resultados });
};
module.exports.cifrar = cifrar;
module.exports.vapid = vapid;
module.exports.llaveVapid = llaveVapid;
