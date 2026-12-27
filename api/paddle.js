/* La suscripción en la web con Paddle (27-dic-2026). Paddle avisa aquí cada cambio de una suscripción (nueva, renovada,
   cancelada, pago que falla). Aquí:
   1. se revisa la firma de Paddle (encabezado Paddle-Signature: ts=…;h1=HMAC-SHA256(secreto, ts + ':' + cuerpo)), con el
      cuerpo tal cual llegó, y que el aviso no tenga más de 5 minutos (así nadie puede repetir uno viejo);
   2. se busca el correo del cliente en Paddle (los avisos de suscripción traen solo su número, ctm_…);
   3. se anota en el sistema (Registro_Sprinkloud/maestros, 9j, acción webActivar) con el secreto de los avisos: el sistema
      decide a qué cuenta del bosque va, pone el vencimiento y manda el correo de bienvenida.
   Si algo falla se responde 500 y Paddle lo vuelve a mandar más tarde (reintenta varias veces durante unos días).
   Variables de Vercel: PADDLE_SECRETO_AVISOS (el secreto del destino de avisos de Paddle), PADDLE_API (la clave de la API,
   solo con permiso de leer clientes), PADDLE_ENTORNO ('sandbox' para las pruebas; vacío = de verdad) y AVISOS_SECRETO. */
const crypto = require('crypto');

const SISTEMA = 'https://script.google.com/macros/s/AKfycbyyS3H2cdaXUz9zj1oilSdmsrF6ANcy0zPkGD4NuZZNUMj7QdO8A29pioM-jYNlf7YL/exec';
const VENTANA_SEG = 300;
// con estos estados la suscripción está pagada (past_due: Paddle sigue intentando cobrar; el bosque sigue abierto)
const VIGENTES = ['active', 'trialing', 'past_due'];
const PLANES = { month: 'mensual', year: 'anual' };

const corto = (v, n) => String(v == null ? '' : v).slice(0, n);
const huella = t => crypto.createHash('sha256').update(String(t)).digest('hex');

/** true si la firma es de Paddle y reciente. firma: el encabezado Paddle-Signature; cuerpo: el texto tal cual llegó. */
function firmaValida(firma, cuerpo, secreto, ahora = Date.now()) {
  if (!firma || !secreto) return false;
  const partes = {};
  String(firma).split(';').forEach(p => { const i = p.indexOf('='); if (i > 0) (partes[p.slice(0, i).trim()] = partes[p.slice(0, i).trim()] || []).push(p.slice(i + 1).trim()); });
  const ts = (partes.ts || [])[0];
  if (!/^\d{9,11}$/.test(ts || '') || Math.abs(ahora / 1000 - Number(ts)) > VENTANA_SEG) return false;
  const esperada = crypto.createHmac('sha256', secreto).update(ts + ':' + cuerpo).digest();
  return (partes.h1 || []).some(h => {
    if (!/^[0-9a-f]{64}$/i.test(h)) return false;
    const b = Buffer.from(h, 'hex');
    return b.length === esperada.length && crypto.timingSafeEqual(b, esperada);
  });
}

/** Lo que el sistema necesita saber de una suscripción de Paddle (data de un aviso subscription.*). */
function resumen(s, ahora = Date.now()) {
  const item = (s.items || []).find(x => x && x.price && x.price.billing_cycle) || {};
  const plan = PLANES[item.price && item.price.billing_cycle && item.price.billing_cycle.interval];
  const periodo = s.current_billing_period || {};
  // cancelada o en pausa: vale hasta cuando terminó; si no, hasta el final del período que está pagado
  const vence = s.status === 'canceled' ? (s.canceled_at || periodo.ends_at) : s.status === 'paused' ? (s.paused_at || periodo.ends_at) : periodo.ends_at;
  const vigente = VIGENTES.includes(s.status) && !!vence && Date.parse(vence) > ahora;
  const renueva = !(s.scheduled_change && s.scheduled_change.action === 'cancel');
  const datos = s.custom_data && typeof s.custom_data === 'object' ? s.custom_data : {};
  return { plan, vence, vigente, renueva, estado: s.status, datos };
}

/* El cuerpo tal cual llegó: la firma se calcula sobre esos bytes. Vercel no lo convierte en objeto (config.bodyParser,
   abajo), así que se lee del pedido mismo. */
async function leerCuerpo(req) {
  const trozos = [];
  for await (const t of req) trozos.push(typeof t === 'string' ? Buffer.from(t) : t);
  return Buffer.concat(trozos).toString('utf8');
}

async function correoDe(cliente, clave, entorno) {
  const base = entorno === 'sandbox' ? 'https://sandbox-api.paddle.com' : 'https://api.paddle.com';
  const r = await fetch(base + '/customers/' + encodeURIComponent(cliente), { headers: { Authorization: 'Bearer ' + clave }, signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('Paddle respondió ' + r.status + ' al pedir el cliente');
  const d = await r.json();
  return { correo: d.data && d.data.email, nombre: d.data && d.data.name };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Solo POST.' });
  const { PADDLE_SECRETO_AVISOS, PADDLE_API, PADDLE_ENTORNO, AVISOS_SECRETO } = process.env;
  if (!PADDLE_SECRETO_AVISOS || !PADDLE_API || !AVISOS_SECRETO) return res.status(503).json({ error: 'Todavía no está configurado.' });
  let cuerpo;
  try { cuerpo = await leerCuerpo(req); } catch (e) { return res.status(400).json({ error: 'Sin cuerpo.' }); }
  if (!firmaValida(req.headers['paddle-signature'], cuerpo, PADDLE_SECRETO_AVISOS)) return res.status(401).json({ error: 'Firma no válida.' });
  let aviso;
  try { aviso = JSON.parse(cuerpo); } catch (e) { return res.status(400).json({ error: 'No se entiende.' }); }
  const tipo = String(aviso.event_type || '');
  if (!tipo.startsWith('subscription.') || !aviso.data || !aviso.data.id) return res.status(200).json({ ok: true, ignorado: tipo });

  try {
    const s = aviso.data, r = resumen(s);
    if (!r.plan || !r.vence) return res.status(200).json({ ok: true, ignorado: 'sin plan' });
    const c = await correoDe(s.customer_id, PADDLE_API, PADDLE_ENTORNO);
    if (!c.correo) throw new Error('el cliente no tiene correo');
    const acceso = /^[0-9a-f]{64}$/.test(String(r.datos.acceso || '')) ? huella(r.datos.acceso) : '';
    const m = await fetch(SISTEMA, { method: 'POST', signal: AbortSignal.timeout(25000), headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ accion: 'webActivar', secreto: AVISOS_SECRETO, suscripcion: corto(s.id, 70), cliente: corto(s.customer_id, 70),
        correo: corto(c.correo, 120), nombre: corto(c.nombre, 40), plan: r.plan, vence: r.vence, vigente: r.vigente, renueva: r.renueva,
        estado: corto(r.estado, 20), ocurrido: corto(aviso.occurred_at, 40), pase: corto(r.datos.pase, 40), acceso,
        prueba: PADDLE_ENTORNO === 'sandbox' }) });
    const sis = await m.json().catch(() => null);
    if (!sis || sis.error || !sis.ok) throw new Error('el sistema: ' + (sis && sis.error || m.status));
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error(e && e.message);
    return res.status(500).json({ error: 'No se pudo anotar. Paddle lo volverá a mandar.' });
  }
};
module.exports.config = { api: { bodyParser: false } };
module.exports.firmaValida = firmaValida;
module.exports.resumen = resumen;
module.exports.huella = huella;
