// Gatos Corp · Día de pago, almuerzo, enfermos e impuestos
// ---------- nómina: el jefe paga los salarios cada día ----------
function finDelDia(){
  const neto = S.hoy.in - S.hoy.out;
  S.st.mejorDia = Math.max(S.st.mejorDia, S.hoy.in); S.ganImp += Math.max(0, neto);
  const socio = S.socio ? Math.round(S.hoy.in * 0.15) : 0;
  S.ayer = { in:S.hoy.in, out:S.hoy.out, neto }; S.hoy = { in:0, out:0 }; S.dia++; S.diaT = 0; S.animo = 0;
  if (S.premio > 0) S.premio--;
  if (S.dobleDias > 0) S.dobleDias--;
  if (S.humor) Object.keys(S.humor).forEach(k => { S.humor[k] *= 0.5; if (Math.abs(S.humor[k]) < 0.02) delete S.humor[k]; }); S.felicitados = {};
  cambiarRep(MARKETING[S.marketing].rep);
  S.pend = Object.assign(cuentas(), { soc:socio, t:30 }); S.comidaHoy = 0;
  if (S.socio){ S.socio.dias--; if (S.socio.dias <= 0){ S.socio = null; setTimeout(() => avisar('🤝 Terminó el trato con el inversor'), 6000); } }
  revisarMeta();
  if ((S.dia - 1) % DIAS_ANIO === 0) setTimeout(() => { const a = anio() - 1; S.st.mejorAnio = Math.max(S.st.mejorAnio || 0, (S.st.ganado || 0) - (S.st.ganadoAnio || 0)); const g = (S.st.ganado || 0) - (S.st.ganadoAnio || 0); S.st.ganadoAnio = S.st.ganado || 0; cambiarRep(5); fiesta(120); capa(`<div style="font-size:54px">🎆</div><h2>¡Gatos Corp cumple ${a} ${a > 1 ? 'años' : 'año'}!</h2><p>Este año la empresa ganó <b>${fmt(g)} monedas</b>.</p><div class="filas" style="text-align:left"><div class="linea"><span class="e">👥</span><div class="t"><b>${gatosTotal()} empleados</b><small>${S.st.hechos} órdenes terminadas en total</small></div></div><div class="linea"><span class="e">⭐</span><div class="t"><b>Reputación ${Math.round(S.rep)}</b><small>Fiesta de aniversario: +5 ⭐</small></div></div></div><button class="ok" data-cerrar>¡A por otro año!</button>`); }, 7000);
  if (S.hambre < 0.05 && gatosTotal() >= 4) S.st.sinHambre = 1;
  // se curan
  let cura = (abierto(PI.enfer) ? nv('cama') + nvEff('enfe') : 0) * (1 + S.rem.enfer), curados = 0;
  Object.keys(S.enf).forEach(id => { let n = enfDe(id); while (n > 0 && (cura > 0 || Math.random() < 0.35)){ if (cura > 0) cura--; n--; curados++; } S.enf[id] = n; });
  // se enferman
  const p0 = 0.012 + (S.comBarata ? 0.012 : 0) + S.hambre * 0.05 + (S.horario === 'extra' ? 0.02 : 0) + (higiene() < 0.6 ? 0.03 : 0) + PAUSAS[S.pausas].enf - 0.006 * Math.min(4, nvEff('enfe'));
  let nuevos = 0;
  ['limp', 'escr', 'coci', 'cafe', 'ejec'].forEach(id => { const n = nvEff(id), m = Math.floor(n * Math.max(0, p0) + Math.random()) ; const k = Math.min(n - (n > 1 ? 1 : n), m); if (k > 0){ S.enf[id] = enfDe(id) + k; nuevos += k; } });
  S.hambre = 0;
  if (nuevos || curados) setTimeout(() => avisar(`🤒 ${nuevos ? nuevos + ' gatos se enfermaron' : ''}${nuevos && curados ? ' · ' : ''}${curados ? curados + ' se curaron' : ''}${nuevos && !abierto(PI.enfer) ? ' · siguen cobrando sin trabajar' : ''}`), 3200);
  if (S.prestamo){ S.prestamo.dias--; if (S.prestamo.dias <= 0){ S.prestamo = null; avisar('🏦 Terminaste de pagar el préstamo'); } }
  if ((S.dia - 1) % 5 === 0 && S.ganImp > 0){ S.imp = { c:Math.round(S.ganImp * 0.1), t:90 }; S.ganImp = 0; }
  if ((S.dia - 1) % 5 === 0 && gatosTotal() >= 3 && !S.evento) S.evento = { tipo:'mes', dep:Object.keys(DEP).filter(depAbierto)[0] || 'ofi', t:60, nombres:[...NOMBRES].sort(() => Math.random() - 0.5).slice(0, 3) };
  avisar(`💰 Terminó el día ${S.dia - 1}: toca para pagar las cuentas`);
}
function pagarNomina(aMano){
  const P0 = S.pend; if (!P0) return; S.pend = null;
  const c = totalCuentas(P0), total = c + S.deuda;
  if (S.bct >= total){ S.bct -= total; S.hoy.out += total; S.deuda = 0; S.impagos = 0; S.st.nominas++; if (aMano){ S.animo += 0.05; fiesta(30); } avisar(`💰 Cuentas pagadas: ${fmt(c)} monedas${aMano ? ' · los gatos están contentos (+5%)' : ''}`); }
  else { S.hoy.out += S.bct; S.deuda = total - S.bct; S.bct = 0; S.impagos++; cambiarRep(-5); avisar(`⚠️ No alcanzó para pagar. Debes ${fmt(S.deuda)} monedas y los gatos están molestos`);
    if (S.impagos >= 2){ const se = []; Object.keys(SAL).filter(id => id !== 'srv').forEach(id => { const n = Math.ceil(nv(id) * 0.1); if (nv(id) > 1 && n){ S.nv[id] -= n; se.push(`${n} ${NOM_EMP[id].toLowerCase()}`); } }); if (se.length){ avisar(`😾 Renunciaron ${se.join(', ')} por no cobrar`); armarGatos(); } } }
  S.media = S.ayer ? (S.media ? S.media * 0.6 + ((S.ayer.in - S.ayer.out - c) / DIA) * 0.4 : (S.ayer.in - S.ayer.out - c) / DIA) : S.media;
}
function pagarImpuestos(tarde){
  const I = S.imp; if (!I) return; S.imp = null;
  const c = tarde ? I.c * 1.5 : I.c;
  if (!tarde && S.bct >= c){ S.bct -= c; S.hoy.out += c; cambiarRep(3); avisar(`🏛️ Impuestos pagados a tiempo: ${fmt(c)} monedas (+3 ⭐)`); }
  else { S.deuda += c; cambiarRep(-10); avisar(`🏛️ Multa de Hacienda: ahora debes ${fmt(c)} monedas más (−10 ⭐)`); }
}
function pedirPrestamo(){ if (S.prestamo) return; const m = Math.round(totalCuentas(cuentas()) * 5 + 200); ganar(m); S.st.ganado -= m; S.total -= m; S.prestamo = { cuota:Math.round(m * 1.15 / 5), dias:5 }; avisar(`🏦 El banco te prestó ${fmt(m)} monedas. Pagarás ${fmt(S.prestamo.cuota)} por día durante 5 días`); }
function pagarDeuda(){ const p = Math.min(S.bct, S.deuda); if (p <= 0) return; S.bct -= p; S.deuda -= p; S.hoy.out += p; if (S.deuda <= 0.5){ S.deuda = 0; S.impagos = 0; avisar('😺 Deuda pagada. Los gatos vuelven a estar tranquilos'); } }
