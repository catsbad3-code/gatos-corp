'use strict';
// Gatos Corp · Servidor: catálogo en dólares, precio del BCT y comprobación de pagos en Ronin
const crypto = require('crypto');
const BCT = '0xf6a884bd1c6812deb9d1529425c470271061b22b';
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const RPC = process.env.RONIN_RPC || 'https://api.roninchain.com/rpc';
const R_URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
const R_TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
const dirOk = a => /^0x[0-9a-f]{40}$/.test(a);
const norm = a => String(a || '').trim().toLowerCase().replace(/^ronin:/, '0x');
const TESORERIA = norm(process.env.GC_TESORERIA);

// ---------- precios en DÓLARES (se cobran en BCT al cambio del momento) ----------
const ENTRADA = 0.10;   // BCT que hay que tener en la billetera para jugar (no se cobra)
const PISOS = { sotano:0.10, escuela:0.25, cafe:0.50, enfer:1, juntas:2, server:3, ejec:5, azotea:8 };
const AMPLIAR = [0.25, 0.75, 2];
const REMODELAR = [0.20, 0.50, 1.50];
const CATALOGO = {};
for (const [id, usd] of Object.entries(PISOS)) CATALOGO['piso:' + id] = usd;
AMPLIAR.forEach((usd, k) => { CATALOGO['amp:' + (k + 1)] = usd; });
for (const id of ['oficina', ...Object.keys(PISOS)]) REMODELAR.forEach((usd, k) => { CATALOGO[`rem:${id}:${k + 1}`] = usd; });

class Fallo extends Error { constructor(estado, codigo){ super(codigo); this.estado = estado; } }
const fallo = (e, c) => { throw new Fallo(e, c); };
// sin tesorería y base de datos, los pagos están apagados y el juego va con dinero del juego
const activo = () => dirOk(TESORERIA) && !!R_URL && !!R_TOKEN;

async function redis(...orden){
  const r = await fetch(R_URL, { method:'POST', headers:{ Authorization:'Bearer ' + R_TOKEN, 'Content-Type':'application/json' }, body:JSON.stringify(orden), signal:AbortSignal.timeout(5000) });
  const d = await r.json(); if (d.error) throw new Error('redis: ' + d.error); return d.result;
}
// undefined = el nodo no responde; null = respuesta válida (transacción aún pendiente)
async function rpc(method, params){
  for (let i = 0; i < 2; i++){
    try {
      const r = await fetch(RPC, { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify({ jsonrpc:'2.0', id:1, method, params }), signal:AbortSignal.timeout(4000) });
      const d = await r.json(); if (d && !d.error && 'result' in d) return d.result;
    } catch (e) {}
  }
  return undefined;
}
let dec = null;
async function decimales(){
  if (dec !== null) return dec;
  const r = await rpc('eth_call', [{ to:BCT, data:'0x313ce567' }, 'latest']);
  if (!r || r === '0x') fallo(503, 'red'); const n = Number(BigInt(r)); if (!(n >= 6 && n <= 18)) fallo(503, 'red'); return dec = n;
}
async function saldo(w){
  const r = await rpc('eth_call', [{ to:BCT, data:'0x70a08231' + w.slice(2).padStart(64, '0') }, 'latest']);
  if (!r || r === '0x') fallo(503, 'red'); return BigInt(r);
}
// precio en dólares: el par de Ronin con más liquidez; se guarda 1 minuto y, si falla, vale el último de menos de 1 hora
async function precio(){
  const g = JSON.parse(await redis('GET', 'gc:precio') || 'null');
  if (g && Date.now() - g.t < 60000) return g.p;
  try {
    const r = await fetch('https://api.dexscreener.com/latest/dex/tokens/' + BCT, { signal:AbortSignal.timeout(5000) }), d = await r.json();
    const par = (d.pairs || []).filter(x => x.chainId === 'ronin' && norm(x.baseToken && x.baseToken.address) === BCT && Number(x.priceUsd) > 0)
      .sort((a, b) => ((b.liquidity || {}).usd || 0) - ((a.liquidity || {}).usd || 0))[0];
    if (par){ const p = Number(par.priceUsd); await redis('SET', 'gc:precio', JSON.stringify({ p, t:Date.now() })); return p; }
  } catch (e) {}
  if (g && Date.now() - g.t < 3600000) return g.p;
  fallo(503, 'sin_precio');
}
const enBct = (usd, p) => Math.ceil(usd / p);   // BCT enteros
const compras = async w => (await redis('SMEMBERS', 'gc:compras:' + w)) || [];

async function estado(){
  if (!activo()) return { activo:false };
  const p = await precio();
  return { activo:true, precio:p, entrada:{ usd:ENTRADA, bct:enBct(ENTRADA, p) }, catalogo:Object.fromEntries(Object.entries(CATALOGO).map(([k, usd]) => [k, { usd, bct:enBct(usd, p) }])) };
}
async function cuenta(w){
  const [s, d, c] = await Promise.all([saldo(w), decimales(), compras(w)]);
  return { saldo:Number(s / 10n ** BigInt(d)), compras:c };
}
// prepara el pago: precio cerrado y transferencia lista para firmar
async function cotizar(w, item){
  if (!Object.hasOwn(CATALOGO, item)) fallo(400, 'no_existe');
  if (await redis('SISMEMBER', 'gc:compras:' + w, item)) fallo(409, 'ya_comprado');
  const [p, d, s] = await Promise.all([precio(), decimales(), saldo(w)]);
  const bct = enBct(CATALOGO[item], p), monto = BigInt(bct) * 10n ** BigInt(d);
  if (s < monto) fallo(400, 'sin_bct');
  const id = crypto.randomBytes(12).toString('hex');
  await redis('SET', 'gc:cot:' + id, JSON.stringify({ w, item, usd:CATALOGO[item], bct, monto:String(monto), a:TESORERIA, t:Date.now() }), 'EX', 7 * 86400);
  return { id, bct, usd:CATALOGO[item], tx:{ from:w, to:BCT, value:'0x0', data:'0xa9059cbb' + TESORERIA.slice(2).padStart(64, '0') + monto.toString(16).padStart(64, '0') } };
}
// comprueba el pago en la blockchain y entrega la compra. Se puede repetir sin cobrar ni entregar dos veces.
async function confirmar(id, tx){
  if (!/^[0-9a-f]{24}$/.test(id) || !/^0x[0-9a-f]{64}$/.test(tx)) fallo(400, 'datos');
  const c = JSON.parse(await redis('GET', 'gc:cot:' + id) || 'null'); if (!c) fallo(404, 'caducada');
  const rc = await rpc('eth_getTransactionReceipt', [tx]);
  if (rc === undefined) fallo(503, 'red');
  if (rc === null) return { pendiente:true };
  if (rc.status !== '0x1') fallo(400, 'fallida');
  const dir = t => '0x' + String(t || '').slice(-40).toLowerCase();
  let total = 0n;
  for (const l of rc.logs || []){ const t = l.topics || [];
    if (norm(l.address) === BCT && String(t[0]).toLowerCase() === TRANSFER && dir(t[1]) === c.w && dir(t[2]) === c.a) total += BigInt(l.data); }
  if (total < BigInt(c.monto)) fallo(400, 'no_coincide');
  const bl = await rpc('eth_getBlockByNumber', [rc.blockNumber, false]); if (!bl) fallo(503, 'red');
  const ts = Number(BigInt(bl.timestamp)) * 1000;
  if (ts < c.t - 30000 || ts > c.t + 86400000) fallo(400, 'fuera_de_plazo');
  // cada transacción sirve para una sola compra
  const nueva = await redis('SET', 'gc:tx:' + tx, id, 'NX');
  if (!nueva && await redis('GET', 'gc:tx:' + tx) !== id) fallo(409, 'tx_usada');
  const entro = await redis('SADD', 'gc:compras:' + c.w, c.item);
  if (nueva) await redis('LPUSH', entro ? 'gc:ventas' : 'gc:repetidas', JSON.stringify({ w:c.w, item:c.item, bct:c.bct, usd:c.usd, tx, t:Date.now() }));
  return { ok:true, item:c.item, repetida:!!nueva && !entro, compras:await compras(c.w) };
}
async function limite(ip){ const k = `gc:lim:${ip}:${Math.floor(Date.now() / 60000)}`, n = await redis('INCR', k); if (n === 1) await redis('EXPIRE', k, 90); if (n > 60) fallo(429, 'despacio'); }

module.exports = { estado, cuenta, cotizar, confirmar, limite, activo, norm, dirOk, Fallo, CATALOGO, BCT, TRANSFER };
