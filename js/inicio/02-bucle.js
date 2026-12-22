// Gatos Corp · Bucle del juego y arranque
// ---------- bucle ----------
let antes = performance.now(), tUi = 0, tSave = 0;
function bucle(now){
  requestAnimationFrame(bucle);
  const dt = Math.max(0, Math.min(0.1, (now - antes) / 1000)); antes = now;
  if (PAGO.bloqueado || !$('escena').clientHeight) return;
  if (!G || G.cw !== $('escena').clientWidth || G.ch !== $('escena').clientHeight) medir();
  reloj += dt;
  // la empresa trabaja
  trabajarContratos(dt); mercado(dt); escuela(dt);
  if (claveGatos() !== armarGatos.k) armarGatos();
  if (ventaLuz()) ganar(ventaLuz() * dt);
  if (S.pend){ S.pend.t -= dt; if (nv('gere') && S.pend && S.pend.t < 26 && S.bct >= totalCuentas(S.pend) + S.deuda) pagarNomina(false); else if (S.pend.t <= 0) pagarNomina(false); }
  if (nv('gere') && S.imp && S.imp.t < 85 && S.bct >= S.imp.c) pagarImpuestos(false);
  if (nv('gere') && S.evento && S.evento.t < 40 && !['mes', 'inversor', 'candidato'].includes(S.evento.tipo)){ const tx = textoEvento(S.evento), k = tx.op[0][2] && S.bct < tx.op[0][2] ? 1 : (S.evento.tipo === 'auditoria' ? 1 : 0); const t = S.evento.tipo; decidir(k); setTimeout(() => avisar(`🧑‍💼 El gerente decidió por ti (${t})`), 3200); }
  tNoticia -= dt; if (tNoticia <= 0){ tNoticia = 50 + Math.random() * 50; noticia(); }
  if (!S.enAlm && almuerzo()){ S.enAlm = true; const g = Math.max(1, gatosTotal() - totalEnf()); S.comidos = abierto(PI.cafe) ? Math.min(g, Math.floor(comedor())) : g; S.hambre = abierto(PI.cafe) ? 1 - S.comidos / g : 0.25; S.comidaHoy += abierto(PI.cafe) ? S.comidos * (S.precioCom || 4) : 0; avisar(abierto(PI.cafe) ? `🍽️ ¡Hora del almuerzo! Comen ${S.comidos} de ${g} gatos${S.hambre > 0.2 ? ' · faltan cocineros o mesas' : ''}` : '🍽️ Hora del almuerzo: traen comida de casa (abre la cocina para que coman mejor)'); armarGatos(); }
  if (S.enAlm && !almuerzo()){ S.enAlm = false; armarGatos(); }
  if (S.imp){ S.imp.t -= dt; if (S.imp.t <= 0) pagarImpuestos(true); }
  S.diaT += dt; if (S.diaT >= DIA) finDelDia();
  S.efectos = S.efectos.filter(e => e.fin > Date.now());
  if (S.evento){ S.evento.t -= dt; if (S.evento.t <= 0){ const t = S.evento.tipo; decidir(t === 'mes' ? 0 : t === 'rival' ? 1 : 1); avisar('⌛ No decidiste a tiempo'); } }
  else { tEvento -= dt; if (tEvento <= 0) nuevoEvento(); }
  const ab = PISOS.filter((_, k) => abierto(k)).length, li = PISOS.filter((_, k) => listo(k)).length;
  if (ab !== bucle.ab){ bucle.ab = ab; pintarPiso(); }
  if (li > (bucle.li ?? li)){ const k = PISOS.findIndex((_, i) => listo(i) && !(bucle.avis || []).includes(i)); if (k >= 0){ bucle.avis = (bucle.avis || []).concat(k); avisar(`🔓 Ya puedes comprar ${PISOS[k].n} por ${PAGO.activo ? precioReal(itemPiso(k)) : fmt(PISOS[k].precio) + ' monedas'}`); pintarAscensor(); } } bucle.li = li;
  try { moverGatos(dt); dibujar(); } catch (e) { console.error(e); }
  try { pintarFx(dt); } catch (e) {}
  tUi += dt; if (tUi > 0.25){ tUi = 0; actualizar(); tutorial(); pintarAscensor.t = (pintarAscensor.t || 0) + 1; if (pintarAscensor.t % 4 === 0){ pintarAscensor(); if (tab === 'con' && (S.ofertas.length + S.activos.length) !== pintarVista.n){ pintarVista.n = S.ofertas.length + S.activos.length; pintarVista(); } if (tab === 'fin' || tab === 'emp') pintarVista(); } }
  tSave += dt; if (tSave > 5){ tSave = 0; save(); }
}
cargarGatos();
if (S.pend && S.pend.sal === undefined) S.pend = Object.assign(cuentas(), { t:S.pend.t || 30 });
iniciarMercado(); if (!S.meta) nuevaMeta();
try { if (localStorage.getItem('gatoscorp-plegado')) plegar(true); } catch (e) {}
ajustarPanel(); addEventListener('resize', ajustarPanel);
armarGatos(); pintarPiso();
iniciarPagos();
requestAnimationFrame(bucle);
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); else antes = performance.now(); });
window.gc = { get S(){ return S; }, set S(v){ S = v; }, ev:() => nuevoEvento(), of:() => nuevaOferta() };
