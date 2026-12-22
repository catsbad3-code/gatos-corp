// Gatos Corp · Órdenes de clientes
// ---------- contratos ----------
let tOferta = 3;
function nuevaOferta(vip){
  const deps = Object.keys(DEP).filter(depAbierto); if (!deps.length) return null;
  const d = vip ? vip : azar(deps), D = DEP[d], r = ritmo(d); if (r <= 0) return null;
  const dur = vip ? 30 + Math.random() * 30 : (S.st.hechos < 10 ? 18 + Math.random() * 30 : 30 + Math.random() * 90);
  const w = r * dur, pago = w * D.precio * (1 + 0.1 * nv('proy')) * (0.9 + Math.random() * 0.4) * (vip ? 2.2 : 1) * pagoRep();
  S.sig = (S.sig || 0) + 1;
  const o = { id:S.sig, dep:d, n:azar(D.trabajos), cli:vip ? '⭐ ' + azar(CLIENTES) : azar(CLIENTES), w, pago, plazo:Math.round(dur * 2.2 + 30), exp:vip ? 60 : 90, vip:!!vip };
  S.ofertas.push(o); return o;
}
const activosDe = d => S.activos.filter(c => c.dep === d);
function cambiarRep(v){ S.rep = Math.max(0, Math.min(100, S.rep + v)); }
function aceptar(id, solo){
  const k = S.ofertas.findIndex(o => o.id === id); if (k < 0) return false; const o = S.ofertas[k];
  if (activosDe(o.dep).length >= capacidad(o.dep)){ if (!solo) avisar(`${DEP[o.dep].ico} ${DEP[o.dep].n} ya tiene ${capacidad(o.dep)} contratos. Espera a que terminen.`); return false; }
  S.ofertas.splice(k, 1); S.activos.push(Object.assign(o, { hecho:0, t:o.plazo })); S.st.aceptados++;
  if (!solo) avisar(`✍️ Firmaste: ${o.n} para ${o.cli}`); return true;
}
function trabajarContratos(dt){
  for (const d of Object.keys(DEP)){ const c = activosDe(d)[0]; if (c) c.hecho += ritmo(d) * dt; }
  for (const c of S.activos) c.t -= dt;
  S.activos = S.activos.filter(c => {
    if (c.hecho < c.w) return true;
    const tarde = c.t < 0, pago = c.pago * (tarde ? 0.5 : 1); ganar(pago); S.st.hechos++; cambiarRep(tarde ? -6 : 2);
    avisar(`${tarde ? '⏰' : '✅'} ${c.cli} pagó ${fmt(pago)} monedas por «${c.n}»${tarde ? ' (tarde: la mitad)' : ''}`);
    if (DEP[c.dep].p === S.piso && G){ const rc = $('escena').getBoundingClientRect(); for (let k = 0; k < 8; k++) moneda(rc.left + G.cx + (Math.random() - 0.5) * 80, rc.top + G.oy + G.tw * 2); flotan.push({ x:G.cx, y:G.oy + G.tw * 1.5, t:'+' + fmt(pago), v:1.3 }); }
    return false;
  });
  S.ofertas.forEach(o => o.exp -= dt); S.ofertas = S.ofertas.filter(o => o.exp > 0);
  tOferta -= dt;
  if (tOferta <= 0){ tOferta = (S.st.hechos < 10 ? 9 + Math.random() * 7 : 12 + Math.random() * 16) * MARKETING[S.marketing].ofertas * (1.4 - S.rep / 125); if (S.ofertas.length < 4){ const o = nuevaOferta(); if (o && !(nv('secre') && S.autoAcepta)) avisar(`📩 Nueva orden: ${o.n} (${fmt(o.pago)} monedas)`); } }
  if (nv('secre') && S.autoAcepta) [...S.ofertas].forEach(o => aceptar(o.id, true));
}
