// Gatos Corp · Botones y toques
// ---------- toques ----------
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.piso !== undefined){ S.piso = +d.piso; armarGatos(); pintarPiso(); }
  else if (d.comprarPiso !== undefined){ comprarPiso(+d.comprarPiso); }
  else if (d.tutoSaltar){ saltarTutorial(); }
  else if (d.tab){ tab = d.tab; plegar(false); pintarVista(); }
  else if (d.cuanto){ S.cuanto = d.cuanto === 'max' ? 'max' : +d.cuanto; pintarVista(); }
  else if (d.comprar && pagaBct(M[d.comprar])){ if (cuantos(M.amp)) pagarItem(itemAmp(), 'Ampliar la oficina'); }
  else if (d.comprar){ const m = M[d.comprar], k = cuantos(m), c = costeDe(m, k), antes = hitos(nv(m.id));
    if (k && S.bct >= c){ S.bct -= c; S.hoy.out += c; S.nv[m.id] += k; if ((m.emp || m.id === 'solar') && hitos(nv(m.id)) > antes){ avisar(`⭐ ${m.n}: ¡ahora rinden x2!`); fiesta(40); }
      if (m.emp) avisar(`🤝 Contrataste ${k} ${k > 1 ? 'gatos' : 'gato'} más. Cada uno cobra ${fmt(salarioDe(depDeEmp(m.id)))} monedas por día`);
      if (m.id === 'secre') avisar('📞 La secretaria ya firma los contratos por ti');
      if (m.id === 'arreglo'){ avisar(nv('arreglo') >= 6 ? '🏠 ¡La casa quedó como nueva!' : `🔨 Listo: ${ARREGLOS[nv('arreglo') - 1].toLowerCase()}`); fiesta(40); rejK = ''; }
      if (m.id === 'ropa'){ avisar(`👔 ¡${ROPAS[nv('ropa')]} para todos!`); fiesta(60); }
      if (m.id === 'mueble'){ avisar('🪑 ¡Por fin un escritorio de verdad! Ya puedes contratar a tu primer trader'); fiesta(40); }
      if (m.id === 'amp'){ avisar(`📐 ¡Oficina más grande! Ahora caben ${capOfi() >= 1e9 ? 'todos los' : capOfi()} traders`); fiesta(80); }
      armarGatos(); const r = b.getBoundingClientRect(); fiesta(8, r.left + r.width / 2, r.top); pintarVista(); } }
  else if (d.aceptar){ if (aceptar(+d.aceptar)) pintarVista(); }
  else if (d.rechazar){ S.ofertas = S.ofertas.filter(o => o.id !== +d.rechazar); pintarVista(); }
  else if (d.auto){ S.autoAcepta = !S.autoAcepta; pintarVista(); }
  else if (d.deuda){ pagarDeuda(); pintarVista(); }
  else if (d.nomina){ abrirPago(); }
  else if (d.pago){ pagar(d.pago); }
  else if (d.gato){ accionGato(d.gato); }
  else if (d.horario){ S.horario = d.horario; avisar(`🕘 Horario: ${HORARIOS[S.horario].n}`); pintarVista(); }
  else if (d.pausas){ S.pausas = d.pausas; avisar(`☕ Pausas: ${PAUSAS[S.pausas].n}`); pintarVista(); }
  else if (d.mkSel){ S.mkSel = d.mkSel; pintarVista(); }
  else if (d.mkPct){ S.mkPct = +d.mkPct; pintarVista(); }
  else if (d.mkOp){ abrirPos(S.mkSel, +d.mkOp); }
  else if (d.mkCerrar){ cerrarPos(d.mkCerrar); }
  else if (d.marketing){ S.marketing = d.marketing; avisar(`📣 Publicidad: ${MARKETING[S.marketing].n}`); pintarVista(); }
  else if (d.seguro){ S.seguro = !S.seguro; avisar(S.seguro ? '🛡️ Contrataste el seguro de empresa' : '🛡️ Quitaste el seguro'); pintarVista(); }
  else if (d.clase){ matricular(d.clase); }
  else if (d.curso){ darCurso(d.curso); }
  else if (d.bono){ const c = +d.bono; if (S.bct >= c){ S.bct -= c; S.hoy.out += c; S.animo += 0.15; fiesta(70); avisar('🎁 ¡Bono para todos! Están felices'); pintarVista(); } }
  else if (d.prestamo){ pedirPrestamo(); pintarVista(); }
  else if (d.impuesto){ pagarImpuestos(false); pintarVista(); }
  else if (d.decidir !== undefined) decidir(+d.decidir);
  else if (b.id === 'bMenu'){ plegar(!document.body.classList.contains('plegado')); }
  else if (b.id === 'bJefe'){ if (S.pend) abrirPago(); else if (S.imp) pagarImpuestos(false); else if (S.evento) abrirEvento(); else if (b.dataset.ir){ tab = b.dataset.ir; pintarVista(); } }
  else if (d.cobrar){ const k = +d.cobrar, m = mision(k); if (!S.mh.includes(k) && m.v >= m.meta){ ganar(m.prem); S.mh.push(k); avisar(`✅ Meta cumplida: +${fmt(m.prem)} monedas`); fiesta(50); pintarVista(); } }
  else if (d.bolsa) pedirBolsa();
  else if (d.irBolsa){ const a = accionesPosibles(); const viejo = S; S = Object.assign(nuevo(), { acc:viejo.acc + a, mh:viejo.mh, st:Object.assign(viejo.st, { bolsa:viejo.st.bolsa + 1 }), cuanto:viejo.cuanto, dia:viejo.dia, mk:viejo.mk, noticias:viejo.noticias, mkSel:viejo.mkSel, mkPct:viejo.mkPct, rep:Math.max(50, viejo.rep) }); iniciarMercado(); nuevaMeta(); if (viejo.cartera){ S.cartera = viejo.cartera; aplicarCompras(); } $('capa').style.display = 'none'; armarGatos(); pintarPiso(); fiesta(120); avisar(`🔔 ¡Gatos Corp salió a bolsa! Ahora tienes ${S.acc} acciones`); bucle.ab = 1; }
  else if (b.id === 'bRem') abrirRem();
  else if (d.remodelar && PAGO.activo){ if (S.rem[PISOS[S.piso].id] < 3) pagarItem(itemRem(S.piso), `Remodelar ${PISOS[S.piso].n}`); }
  else if (d.remodelar){ const p = S.piso, id = PISOS[p].id, c = costeRem(p); if (S.rem[id] < 3 && S.bct >= c){ S.bct -= c; S.hoy.out += c; S.rem[id]++; $('capa').style.display = 'none'; fiesta(90); avisar(`🎨 ¡${PISOS[p].n} ahora es ${ESTILOS[S.rem[id]]}! ${QUE_REM[id]}`); rejK = ''; pintarVista(); } }
  else if (d.wallet) abrirWallet();
  else if (d.conectar) conectar();
  else if (d.reintentar) iniciarPagos();
  else if (d.recuperar) recuperarPago(d.recuperar);
  else if (d.cerrar !== undefined) $('capa').style.display = 'none';
  save(); actualizar();
});
function abrirRem(){
  const p = S.piso, id = PISOS[p].id, r = S.rem[id];
  capa(`<div style="font-size:46px">🎨</div><h2>Remodelar ${PISOS[p].n}</h2>
    <div style="display:grid;gap:5px;text-align:left">${[1, 2, 3].map(k => `<div class="linea" style="${k <= r ? 'background:#e6f6e6' : ''}"><span class="e">${k <= r ? '✅' : k === r + 1 ? '🔨' : '🔒'}</span><div class="t"><b>${ESTILOS[k]}</b><small>${QUE_REM[id]} · ${['sin grietas, alfombra y cuadros', 'paredes y suelo nuevos, plantas, +1 contrato a la vez', 'detalles dorados y letrero'][k - 1]}</small></div></div>`).join('')}</div>
    ${r < 3 ? `<button class="ok" data-remodelar="1" ${PAGO.activo || S.bct >= costeRem(p) ? '' : 'disabled'}>Remodelar a ${ESTILOS[r + 1]} · ${PAGO.activo ? precioLargo(itemRem(p)) : fmt(costeRem(p)) + ' monedas'}</button>` : '<p><b>¡Este piso ya es de lujo!</b></p>'}
    <button data-cerrar style="padding:6px;color:var(--tenue)">Cerrar</button>`);
}
function pedirBolsa(){ const a = accionesPosibles();
  capa(`<div style="font-size:50px">🔔</div><h2>Salir a bolsa</h2><p>Vendes la empresa y empiezas de nuevo en el sótano, pero te quedas con <b>${a} acciones</b>.</p><p>Cada acción da <b>+10% a todo</b> para siempre. Las metas cumplidas se guardan.</p><button class="ok" data-ir-bolsa="1">¡Salir a bolsa!</button><button data-cerrar style="padding:6px;color:var(--tenue)">Ahora no</button>`); }
