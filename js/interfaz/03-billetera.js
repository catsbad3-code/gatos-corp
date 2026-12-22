// Gatos Corp · Billetera: jugar con BCT en Ronin y pagar lo grande con transacciones
// ---------- estado de los pagos (el servidor decide si están encendidos) ----------
const PAGO = { activo:false, bloqueado:false, ocupado:false, catalogo:{}, entrada:null, saldo:0 };
let cuenta = null;
const API = '/api/pagos', COMPRAR_BCT = 'https://app.roninchain.com/swap?outputCurrency=0xf6a884bd1c6812deb9d1529425c470271061b22b';
const K_PEND = 'gatoscorp-pagos-pendientes';
const enteroBct = n => Number(n || 0).toLocaleString('es-ES');
const usdTxt = u => Number(u).toFixed(2).replace('.', ',') + ' US$';
const itemPiso = p => 'piso:' + PISOS[p].id, itemAmp = () => 'amp:' + (nv('amp') + 1), itemRem = p => `rem:${PISOS[p].id}:${S.rem[PISOS[p].id] + 1}`;
const precioReal = item => { const c = PAGO.catalogo[item]; return c ? `${fmt(c.bct)} BCT` : '…'; };
const precioLargo = item => { const c = PAGO.catalogo[item]; return c ? `${enteroBct(c.bct)} BCT <small style="font-size:11px">(≈ ${usdTxt(c.usd)})</small>` : '…'; };
const ERR = { sin_bct:'No tienes suficiente BCT en tu billetera', ya_comprado:'Eso ya lo compraste', red:'La red de Ronin no responde. Prueba otra vez', sin_precio:'No se pudo leer el precio del BCT. Prueba en un minuto', fallida:'La transacción falló en la red: no se cobró el BCT', no_coincide:'Esa transacción no es el pago de esta compra', fuera_de_plazo:'Ese pago no es de esta compra (fecha distinta)', tx_usada:'Esa transacción ya se usó en otra compra', caducada:'Esa compra caducó', despacio:'Demasiados intentos. Espera un minuto', cancelado:'Cancelaste el pago: no se cobró nada', otra_red:'Cambia tu billetera a la red Ronin', sin_wallet:'Abre el juego en el navegador de Ronin Wallet', otra_cuenta:'La billetera cambió de cuenta. Recarga el juego' };
const errTxt = e => ERR[e && e.message] || 'Algo falló. Prueba otra vez';
async function api(datos, post){
  const r = await fetch(post ? API : API + '?' + new URLSearchParams(datos), post ? { method:'POST', headers:{ 'Content-Type':'application/json' }, body:JSON.stringify(datos) } : { cache:'no-store' });
  if (r.status === 404 && !post && datos.accion === 'estado') return { activo:false };   // copia sin servidor
  const d = await r.json(); if (!r.ok) throw new Error(d.error || 'servidor'); return d;
}
const proveedor = () => { const p = (window.ronin && window.ronin.provider) || window.ethereum; return p && p.request ? p : null; };
const dirDe = a => String(a || '').toLowerCase().replace(/^ronin:/, '0x');

// ---------- la puerta: conectar y tener BCT ----------
function puerta(h){ PAGO.bloqueado = !!h; $('puerta').style.display = h ? 'grid' : 'none'; $('puertaC').innerHTML = h || ''; }
const puertaConectar = nota => puerta(`<h2>Gatos Corp</h2><p>Para jugar conecta tu billetera de <b>Ronin</b> con BCT.</p><p class="nota">Necesitas tener al menos ${enteroBct(PAGO.entrada.bct)} BCT (≈ ${usdTxt(PAGO.entrada.usd)}). Entrar no te cobra nada.</p>${nota ? `<p style="color:#d04a5e">${nota}</p>` : ''}
  <button class="ok" data-conectar="1">Conectar billetera</button><p class="nota">Nunca te pediremos tu frase secreta ni tu clave privada.</p>`);
async function iniciarPagos(){
  try { Object.assign(PAGO, await api({ accion:'estado' })); }
  catch (e) { puerta('<h2>Sin conexión</h2><p>No se pudo abrir la tienda de BCT.</p><button class="ok" data-reintentar="1">Probar otra vez</button>'); return; }
  if (!PAGO.activo){ puerta(null); return; }
  const prov = proveedor(); let a = null;
  try { a = prov && (await prov.request({ method:'eth_accounts' }))[0]; } catch (e) {}
  if (prov && prov.on && !iniciarPagos.oye){ iniciarPagos.oye = true; prov.on('accountsChanged', () => { if (!PAGO.ocupado) location.reload(); }); }
  if (a) await entrar(dirDe(a)); else puertaConectar();
}
async function conectar(){
  const prov = proveedor(); if (!prov){ const t = 'Abre el juego en el navegador de Ronin Wallet, o instala su extensión en la computadora.'; return PAGO.activo ? puertaConectar(t) : avisar(t); }
  let a; try { a = (await prov.request({ method:'eth_requestAccounts' }))[0]; } catch (e) { return PAGO.activo ? puertaConectar('No se conectó la billetera.') : avisar('No se pudo conectar la billetera'); }
  if (!a) return; if (PAGO.activo) await entrar(dirDe(a)); else { cuenta = dirDe(a); abrirWallet(); }
}
async function entrar(w){
  let d; try { d = await api({ accion:'cuenta', w }); } catch (e) { return puertaConectar(errTxt(e)); }
  PAGO.saldo = d.saldo;
  if (d.saldo < PAGO.entrada.bct && !d.compras.length){
    return puerta(`<h2>Te falta BCT</h2><p>Tu billetera tiene <b>${enteroBct(d.saldo)} BCT</b> y necesitas ${enteroBct(PAGO.entrada.bct)} para empezar.</p><a class="ok" style="display:block;text-decoration:none" href="${COMPRAR_BCT}" target="_blank" rel="noopener">Conseguir BCT</a><button class="ok" data-conectar="1">Ya tengo, revisar</button>`);
  }
  cuenta = w; cambiarPartida(w); aplicarCompras(d.compras); puerta(null); pintarPiso(); revisarPendientes();
}
// cada billetera tiene su propia partida
function cambiarPartida(w){
  if (S.cartera === w) return;
  if (S.cartera){
    try { localStorage.setItem('gatoscorp-v3-' + S.cartera, JSON.stringify(S)); } catch (e) {}
    let g = null; try { g = JSON.parse(localStorage.getItem('gatoscorp-v3-' + w)); } catch (e) {}
    S = Object.assign(nuevo(), g || {}); iniciarMercado(); if (!S.meta) nuevaMeta(); armarGatos();
  }
  S.cartera = w; save();
}
// lo comprado con BCT es para siempre: también después de salir a bolsa
function aplicarCompras(l){
  PAGO.compras = l || PAGO.compras || [];
  PAGO.compras.forEach(x => { const [t, a, b] = x.split(':');
    if (t === 'piso' && PI[a] !== undefined && !S.pisos.includes(a)) S.pisos.push(a);
    if (t === 'amp'){ S.nv.amp = Math.max(nv('amp'), +a); S.nv.mueble = 1; }
    if (t === 'rem' && S.rem[a] !== undefined) S.rem[a] = Math.max(S.rem[a], +b); });
  rejK = ''; armarGatos(); save();
}

// ---------- pagar ----------
const pendientes = () => { try { return JSON.parse(localStorage.getItem(K_PEND)) || []; } catch (e) { return []; } };
const guardarPend = l => { try { localStorage.setItem(K_PEND, JSON.stringify(l)); } catch (e) {} };
const quitarPend = id => guardarPend(pendientes().filter(x => x.id !== id));
async function enRonin(prov){
  const lee = async () => Number(await prov.request({ method:'eth_chainId' }));
  if (await lee() === 2020) return;
  try { await prov.request({ method:'wallet_switchEthereumChain', params:[{ chainId:'0x7e4' }] }); } catch (e) {}
  if (await lee() !== 2020) throw new Error('otra_red');
}
async function pagarItem(item, nombre){
  if (PAGO.ocupado) return; PAGO.ocupado = true; let c = null;
  try {
    if (pendientes().some(x => x.w === cuenta && x.item === item && x.tx)){ avisar('Ese pago ya está en camino. Lo estoy revisando'); return revisarPendientes(); }
    const prov = proveedor(); if (!prov) throw new Error('sin_wallet');
    capa(`<h2>${nombre}</h2><p>Preparando el pago…</p>`);
    await enRonin(prov);
    if (dirDe((await prov.request({ method:'eth_accounts' }))[0]) !== cuenta) throw new Error('otra_cuenta');
    c = await api({ accion:'cotizar', w:cuenta, item }, true);
    capa(`<h2>${nombre}</h2><p><b>${enteroBct(c.bct)} BCT</b> (≈ ${usdTxt(c.usd)})</p><p>Aprueba la transacción en tu billetera. También paga un poco de RON de gas.</p>`);
    guardarPend(pendientes().concat({ id:c.id, w:cuenta, item, nombre, t:Date.now() }));
    let tx; try { tx = await prov.request({ method:'eth_sendTransaction', params:[c.tx] }); }
    catch (e) { if (e && (e.code === 4001 || /reject|denied|cancel/i.test(e.message || ''))){ quitarPend(c.id); throw new Error('cancelado'); } throw e; }
    guardarPend(pendientes().map(x => x.id === c.id ? { ...x, tx } : x));
    capa(`<h2>${nombre}</h2><p>Pago enviado. Esperando a la red de Ronin…</p><p class="nota">Puedes seguir jugando: la compra llega sola.</p><button class="ok" data-cerrar>Seguir jugando</button>`);
    revisarPendientes();
  } catch (e) { $('capa').style.display = 'none'; avisar(errTxt(e)); }
  finally { PAGO.ocupado = false; }
}
let tPend = 0;
async function revisarPendientes(){
  clearTimeout(tPend); let sigue = false;
  for (const x of pendientes().filter(x => x.w === cuenta && x.tx)){
    try {
      const r = await api({ accion:'confirmar', id:x.id, tx:x.tx }, true);
      if (r.pendiente){ sigue = true; continue; }
      quitarPend(x.id); aplicarCompras(r.compras); $('capa').style.display = 'none'; fiesta(90);
      if (x.item.startsWith('piso:')) S.piso = PI[x.item.slice(5)];
      armarGatos(); pintarPiso(); avisar(r.repetida ? 'Pagaste dos veces lo mismo. Quedó apuntado para que el dueño te lo devuelva' : `🎉 ¡Pago recibido! ${x.nombre}`);
      api({ accion:'cuenta', w:cuenta }).then(d => { PAGO.saldo = d.saldo; actualizar(); }).catch(() => {});
    } catch (e) {
      if (['fallida', 'no_coincide', 'fuera_de_plazo', 'tx_usada', 'caducada'].includes(e.message)){ if (e.message === 'fallida') quitarPend(x.id); else guardarPend(pendientes().map(y => y.id === x.id ? { ...y, tx:null } : y)); avisar(errTxt(e)); }
      else sigue = true;
    }
  }
  if (sigue) tPend = setTimeout(revisarPendientes, 5000);
}
function recuperarPago(id){
  const tx = ($('txRec-' + id).value.match(/0x[0-9a-fA-F]{64}/) || [])[0]; if (!tx) return avisar('Pega el código de la transacción (empieza por 0x)');
  guardarPend(pendientes().map(x => x.id === id ? { ...x, tx:tx.toLowerCase() } : x)); $('capa').style.display = 'none'; avisar('Revisando tu pago…'); revisarPendientes();
}
function abrirWallet(){
  const pen = pendientes().filter(x => x.w === cuenta && Date.now() - x.t < 7 * 864e5);
  capa(`<h2>👛 Billetera</h2>
    <p>${cuenta ? `Conectada: <b>${cuenta.slice(0, 6)}…${cuenta.slice(-4)}</b>` : 'Billetera sin conectar'}</p>
    ${PAGO.activo ? `<p>Tienes <b>${enteroBct(PAGO.saldo)} BCT</b> · compras hechas: ${(PAGO.compras || []).length}</p>
    ${pen.map(x => x.tx ? `<p class="nota">⏳ ${x.nombre}: pago en camino</p>` : `<div class="linea" style="display:block;text-align:left"><small>¿Pagaste «${x.nombre}» y no llegó? Pega el código de la transacción:</small><input id="txRec-${x.id}" placeholder="0x…" style="width:100%;box-sizing:border-box;margin:4px 0"><button class="btnN" data-recuperar="${x.id}">Revisar pago</button></div>`).join('')}
    <a class="ok" style="display:block;text-decoration:none" href="${COMPRAR_BCT}" target="_blank" rel="noopener">Conseguir BCT</a>
    <p class="nota">Los pisos, ampliar la oficina y remodelar se pagan con BCT de tu billetera. Las monedas que ganas jugando son del juego: no son BCT y todavía no se pueden retirar.</p>` : `${cuenta ? '' : '<button class="ok" data-conectar="1">Conectar billetera</button>'}<p class="nota">Los pagos con BCT están apagados. Ahora todo se compra con monedas del juego.</p>`}
    <p class="nota">Nunca te pediremos tu frase secreta ni tu clave privada.</p>
    <button data-cerrar style="padding:6px;color:var(--tenue)">Cerrar</button>`);
}
