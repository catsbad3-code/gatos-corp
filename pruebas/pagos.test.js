'use strict';
// Pruebas de pagos con una blockchain y una base de datos de mentira:  node --test pruebas/
const test = require('node:test'), assert = require('node:assert');
const T = '0x' + 'aa'.repeat(20), W = '0x' + '11'.repeat(20), OTRO = '0x' + '22'.repeat(20), D18 = 10n ** 18n;
process.env.GC_TESORERIA = T; process.env.UPSTASH_REDIS_REST_URL = 'http://redis'; process.env.UPSTASH_REDIS_REST_TOKEN = 'x';
const db = new Map(), cadena = {}; let saldo = 10n ** 9n * D18, ts = null;
const R = { GET:k => db.get(k) ?? null, SET:(k, v, ...o) => { if (o.includes('NX') && db.has(k)) return null; db.set(k, v); return 'OK'; },
  SMEMBERS:k => [...(db.get(k) || [])], SISMEMBER:(k, v) => +(db.get(k) || new Set()).has(v), SADD:(k, v) => { const s = db.get(k) || new Set(); db.set(k, s); if (s.has(v)) return 0; s.add(v); return 1; },
  LPUSH:(k, v) => { const l = db.get(k) || []; l.unshift(v); db.set(k, l); return l.length; }, INCR:k => { db.set(k, (db.get(k) || 0) + 1); return db.get(k); }, EXPIRE:() => 1 };
global.fetch = async (u, o) => { let r;
  if (u === 'http://redis'){ const [c, ...a] = JSON.parse(o.body); r = { result:R[c](...a) }; }
  else if (String(u).includes('dexscreener')) r = { pairs:[{ chainId:'ronin', baseToken:{ address:N.BCT }, priceUsd:'0.00001', liquidity:{ usd:500 } }, { chainId:'bsc', baseToken:{ address:N.BCT }, priceUsd:'9' }] };
  else { const { method, params } = JSON.parse(o.body);
    r = { result: method === 'eth_call' ? (params[0].data === '0x313ce567' ? '0x12' : '0x' + saldo.toString(16)) : method === 'eth_getTransactionReceipt' ? cadena[params[0]] ?? null : { timestamp:'0x' + Math.floor((ts ?? Date.now()) / 1000).toString(16) } }; }
  return { json:async () => r }; };
const N = require('../api/_nucleo.js');
const pad = a => '0x' + a.slice(2).padStart(64, '0');
let n = 0; const pago = (de, a, bct, extra = {}) => { const h = '0x' + String(++n).padStart(64, '0'); cadena[h] = { status:'0x1', blockNumber:'0x1', logs:[{ address:N.BCT, topics:[N.TRANSFER, pad(de), pad(a)], data:'0x' + (BigInt(bct) * D18).toString(16), ...extra.log }], ...extra.rc }; return h; };
const falla = (p, c) => assert.rejects(p, e => e.message === c);

test('el precio en dólares se pasa a BCT', async () => { const e = await N.estado(); assert.equal(e.catalogo['piso:escuela'].bct, 25000); });
test('compra correcta, repetible y transacción de un solo uso', async () => {
  const c = await N.cotizar(W, 'piso:escuela'); assert.equal(c.tx.to, N.BCT); assert.equal(c.tx.data.length, 138);
  const h = pago(W, T, c.bct), r = await N.confirmar(c.id, h); assert.deepEqual(r.compras, ['piso:escuela']);
  assert.equal((await N.confirmar(c.id, h)).ok, true); assert.equal(db.get('gc:ventas').length, 1);
  await falla(N.cotizar(W, 'piso:escuela'), 'ya_comprado');
  const c2 = await N.cotizar(W, 'piso:sotano'); await falla(N.confirmar(c2.id, h), 'tx_usada');
});
test('rechaza pagos falsos', async () => {
  const c = await N.cotizar(W, 'piso:cafe');
  await falla(N.confirmar(c.id, pago(W, T, c.bct - 1)), 'no_coincide');
  await falla(N.confirmar(c.id, pago(OTRO, T, c.bct)), 'no_coincide');
  await falla(N.confirmar(c.id, pago(W, OTRO, c.bct)), 'no_coincide');
  await falla(N.confirmar(c.id, pago(W, T, c.bct, { log:{ address:OTRO } })), 'no_coincide');
  await falla(N.confirmar(c.id, pago(W, T, c.bct, { rc:{ status:'0x0' } })), 'fallida');
  ts = Date.now() - 3600000; await falla(N.confirmar(c.id, pago(W, T, c.bct)), 'fuera_de_plazo'); ts = null;
  assert.deepEqual(await N.confirmar(c.id, '0x' + 'f'.repeat(64)), { pendiente:true });
});
test('pago doble de lo mismo queda apuntado para devolverlo', async () => {
  const a = await N.cotizar(W, 'amp:1'), b = await N.cotizar(W, 'amp:1');
  await N.confirmar(a.id, pago(W, T, a.bct)); assert.equal((await N.confirmar(b.id, pago(W, T, b.bct))).repetida, true); assert.equal(db.get('gc:repetidas').length, 1);
});
test('sin BCT suficiente o artículo inventado', async () => { saldo = 1n; await falla(N.cotizar(W, 'piso:azotea'), 'sin_bct'); await falla(N.cotizar(W, 'constructor'), 'no_existe'); });
