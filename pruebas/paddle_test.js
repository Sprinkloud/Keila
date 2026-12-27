/* Prueba de api/paddle.js (los avisos de Paddle, 27-dic-2026) sin internet: Paddle y el sistema son falsos.
   node pruebas/paddle_test.js */
const crypto = require('crypto');
const path = require('path');

let ok = 0, mal = 0;
const ver = (nombre, cond, extra) => { if (cond) ok++; else { mal++; console.log('✗', nombre, extra === undefined ? '' : JSON.stringify(extra)); } };

const SECRETO_PADDLE = 'pdl_ntfset_' + 'a'.repeat(30);
const sha = t => crypto.createHash('sha256').update(t).digest('hex');
const futuro = new Date(Date.now() + 30 * 864e5).toISOString();
const pasado = new Date(Date.now() - 864e5).toISOString();
const ahoraTs = () => Math.floor(Date.now() / 1000);
const firmar = (cuerpo, ts = ahoraTs(), secreto = SECRETO_PADDLE) => 'ts=' + ts + ';h1=' + crypto.createHmac('sha256', secreto).update(ts + ':' + cuerpo).digest('hex');

// ---- Paddle y el sistema falsos ----
let llamadas = [], cliente = { data: { id: 'ctm_01prueba', email: 'ana@ejemplo.com', name: 'Ana' } }, estadoCliente = 200, sistema = { ok: true };
global.fetch = async (url, op = {}) => {
  const u = String(url), c = { url: u, op };
  llamadas.push(c);
  const resp = (status, json) => ({ ok: status >= 200 && status < 300, status, json: async () => json });
  if (/^https:\/\/(sandbox-)?api\.paddle\.com\/customers\//.test(u)) return resp(estadoCliente, cliente);
  if (u.startsWith('https://script.google.com/')) { c.datos = JSON.parse(op.body); return resp(200, sistema); }
  throw new Error('URL inesperada ' + u);
};

process.env.PADDLE_SECRETO_AVISOS = SECRETO_PADDLE;
process.env.PADDLE_API = 'pdl_sdbx_apikey_' + 'b'.repeat(30);
process.env.PADDLE_ENTORNO = 'sandbox';
process.env.AVISOS_SECRETO = 's'.repeat(40);
const paddle = require(path.join(__dirname, '..', 'api', 'paddle.js'));

// un pedido de Vercel con el cuerpo crudo (se lee como un stream) y una respuesta falsa
function pedido(cuerpo, encabezados = {}, metodo = 'POST') {
  const trozos = [Buffer.from(cuerpo)];
  return { method: metodo, headers: encabezados, [Symbol.asyncIterator]: async function* () { for (const t of trozos) yield t; } };
}
async function llamar(cuerpo, firma) {
  llamadas = [];
  const r = { estado: 0, json: null, headers: {} };
  const res = { setHeader: (k, v) => { r.headers[k] = v; }, status(s) { r.estado = s; return this; }, json(j) { r.json = j; return this; } };
  await paddle(pedido(cuerpo, firma === null ? {} : { 'paddle-signature': firma === undefined ? firmar(cuerpo) : firma }), res);
  return r;
}
const suscripcion = (extra = {}) => Object.assign({
  id: 'sub_01hv8x0prueba', status: 'active', customer_id: 'ctm_01prueba',
  items: [{ price: { id: 'pri_01mensual', billing_cycle: { interval: 'month', frequency: 1 } } }],
  current_billing_period: { starts_at: new Date().toISOString(), ends_at: futuro },
  scheduled_change: null, custom_data: { acceso: 'c'.repeat(64), pase: 'd'.repeat(32) }
}, extra);
const aviso = (data, tipo = 'subscription.created') => JSON.stringify({ event_id: 'evt_01x', event_type: tipo, occurred_at: new Date().toISOString(), data });

(async () => {
  console.log('1) La firma');
  const cuerpo = aviso(suscripcion());
  ver('una firma buena', paddle.firmaValida(firmar(cuerpo), cuerpo, SECRETO_PADDLE));
  ver('otro secreto, no', !paddle.firmaValida(firmar(cuerpo, ahoraTs(), 'otro'), cuerpo, SECRETO_PADDLE));
  ver('el cuerpo cambiado en un espacio, no', !paddle.firmaValida(firmar(cuerpo), cuerpo + ' ', SECRETO_PADDLE));
  ver('de hace 10 minutos (repetido), no', !paddle.firmaValida(firmar(cuerpo, ahoraTs() - 600), cuerpo, SECRETO_PADDLE));
  ver('sin firma o rara, no', !paddle.firmaValida('', cuerpo, SECRETO_PADDLE) && !paddle.firmaValida('ts=abc;h1=zz', cuerpo, SECRETO_PADDLE) && !paddle.firmaValida(firmar(cuerpo), cuerpo, ''));
  const dos = firmar(cuerpo) + ';h1=' + 'f'.repeat(64);
  ver('con dos h1 (Paddle cambiando el secreto), vale si una es buena', paddle.firmaValida(dos, cuerpo, SECRETO_PADDLE));

  console.log('2) El resumen de una suscripción');
  let r = paddle.resumen(suscripcion());
  ver('activa mensual', r.plan === 'mensual' && r.vence === futuro && r.vigente && r.renueva && r.datos.pase === 'd'.repeat(32), r);
  r = paddle.resumen(suscripcion({ items: [{ price: { billing_cycle: { interval: 'year', frequency: 1 } } }] }));
  ver('anual', r.plan === 'anual');
  r = paddle.resumen(suscripcion({ scheduled_change: { action: 'cancel', effective_at: futuro } }));
  ver('cancelada al final del período: sigue vigente, no se renueva', r.vigente && r.renueva === false, r);
  r = paddle.resumen(suscripcion({ status: 'canceled', canceled_at: pasado }));
  ver('cancelada: vence cuando se canceló y no está vigente', !r.vigente && r.vence === pasado, r);
  r = paddle.resumen(suscripcion({ status: 'past_due' }));
  ver('un pago que falla (past_due): sigue vigente mientras Paddle reintenta', r.vigente);
  r = paddle.resumen(suscripcion({ status: 'paused', paused_at: pasado }));
  ver('en pausa: no vigente', !r.vigente && r.vence === pasado);
  r = paddle.resumen(suscripcion({ custom_data: null }));
  ver('sin custom_data no se cae', r.datos && !r.datos.pase);

  console.log('3) El aviso completo');
  let x = await llamar(cuerpo);
  const env = (llamadas.find(c => c.datos) || {}).datos || {};
  ver('responde 200', x.estado === 200 && x.json.ok, x);
  ver('busca el correo en el Paddle de pruebas', llamadas[0].url === 'https://sandbox-api.paddle.com/customers/ctm_01prueba' && /^Bearer pdl_sdbx/.test(llamadas[0].op.headers.Authorization));
  ver('manda al sistema lo necesario', env.accion === 'webActivar' && env.secreto === 's'.repeat(40) && env.suscripcion === 'sub_01hv8x0prueba' && env.correo === 'ana@ejemplo.com'
    && env.plan === 'mensual' && env.vigente === true && env.renueva === true && env.pase === 'd'.repeat(32) && env.prueba === true, env);
  ver('el código de acceso va solo como huella', env.acceso === sha('c'.repeat(64)) && !JSON.stringify(env).includes('c'.repeat(64)));
  ver('nunca manda la clave de la API ni el secreto de Paddle', !JSON.stringify(env).includes(process.env.PADDLE_API) && !JSON.stringify(env).includes(SECRETO_PADDLE));
  ver('sin caché', x.headers['Cache-Control'] === 'no-store');

  x = await llamar(aviso(suscripcion({ custom_data: { acceso: 'no-es-hex', pase: 'x' } })));
  const env2 = (llamadas.find(c => c.datos) || {}).datos || {};
  ver('un código raro no se manda', x.estado === 200 && env2.acceso === '', env2.acceso);

  console.log('4) Lo que no se anota');
  x = await llamar(cuerpo, null);
  ver('sin firma: 401 y no toca nada', x.estado === 401 && llamadas.length === 0);
  x = await llamar(cuerpo, firmar(cuerpo, ahoraTs(), 'otro-secreto'));
  ver('firma de otro: 401', x.estado === 401 && llamadas.length === 0);
  x = await llamar(aviso({ id: 'txn_01x' }, 'transaction.completed'));
  ver('un aviso que no es de suscripción: 200 sin anotar', x.estado === 200 && x.json.ignorado === 'transaction.completed' && llamadas.length === 0, x);
  x = await llamar('{no es json');
  ver('un cuerpo roto (con firma buena): 400', x.estado === 400);
  const r405 = { estado: 0 }; await paddle({ method: 'GET', headers: {} }, { setHeader() { }, status(s) { r405.estado = s; return this; }, json() { return this; } });
  ver('GET: 405', r405.estado === 405);

  console.log('5) Si algo falla, 500 (Paddle lo reintenta)');
  estadoCliente = 500;
  x = await llamar(cuerpo);
  ver('Paddle no da el cliente: 500, sin llamar al sistema', x.estado === 500 && !llamadas.some(c => c.datos), x);
  estadoCliente = 200; sistema = { error: 'Vas muy rápido.' };
  x = await llamar(cuerpo);
  ver('el sistema responde error: 500', x.estado === 500);
  sistema = { ok: true };
  cliente = { data: { id: 'ctm_01prueba' } };
  x = await llamar(cuerpo);
  ver('el cliente sin correo: 500', x.estado === 500);
  cliente = { data: { id: 'ctm_01prueba', email: 'ana@ejemplo.com' } };

  console.log('6) Sin configurar');
  delete process.env.AVISOS_SECRETO;
  x = await llamar(cuerpo);
  ver('sin las variables: 503', x.estado === 503 && llamadas.length === 0);

  console.log(mal ? '✗ ' + mal + ' de ' + (ok + mal) + ' fallaron' : '✓ ' + ok + ' de ' + ok + ' bien');
  process.exit(mal ? 1 : 0);
})();
