// Gatos Corp · Pestañas, tarjetas, avisos y monedas
// ---------- interfaz ----------
let tab = 'per';
function pintarAscensor(){
  const evP = S.evento ? DEP[S.evento.dep].p : -1;
  $('ascensor').innerHTML = PISOS.map((P0, k) => k).reverse().map(k => `<button data-piso="${k}" class="${abierto(k) ? '' : 'cerrado'} ${S.piso === k ? 'sel' : ''} ${listo(k) || k === evP ? 'nuevo' : ''}" aria-label="${PISOS[k].n}${abierto(k) ? '' : ' (cerrado)'}" title="${PISOS[k].n}">${icono(abierto(k) ? IM_PISO[PISOS[k].id] : 'candado')}</button>`).join('');
}
function caraCanvas(c, cv){ const g = cv.getContext('2d'); cv.width = 80; cv.height = 104; if (!hojaLista()) return; g.imageSmoothingQuality = 'high'; g.drawImage(IMG.pj, spX(c, 0) + 26, spY(c), 211, 274, 0, 0, 80, 104); }
const caraMej = m => m.id === 'ropa' ? ropaJefe(Math.min(2, nv('ropa') + 1)) : m.id === 'escr' && !nv('ropa') ? GATO.naranjaRoto : m.pj;
function txtMej(m){
  if (m.id === 'arreglo') return nv('arreglo') < 6 ? `${ARREGLOS[nv('arreglo')]} · trading +5%` : 'La casa quedó como nueva';
  if (m.id === 'ropa') return nv('ropa') < 2 ? `${ROPAS[nv('ropa') + 1]} · trading +10%` : '¡Todos elegantes!';
  if (m.emp){ const d = depDeEmp(m.id), un = M[m.id].base * 2 ** hitos(nv(m.id)) * extra[m.id]() * remDe(m.id) * multi(); const enf = enfDe(m.id), cab = m.id === 'escr' && capOfi() < 1e9 ? ` · caben ${capOfi()}` : ''; return `+${fmt(un * DEP[d].precio)} monedas/s · cobra ${fmt(salarioDe(d))}/día${cab}${enf ? ` · 🤒${enf}` : ''}`; }
  if (m.staff){ const enf = enfDe(m.id); return `${m.txt} · ${fmt(salarioEmp(m.id))}/día${enf ? ` · 🤒${enf}` : ''}`; }
  if (m.id === 'solar') return `+${fmt(450 * 2 ** hitos(nv('solar')) * 2 ** S.rem.azotea)} monedas/s cada uno`;
  return m.txt;
}
function barraPct(v, c = ''){ return `<div class="barra ${c}"><i style="width:${Math.max(0, Math.min(100, v * 100))}%"></i></div>`; }
function pintarVista(){
  const v = $('vista'), p = S.piso;
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('sel', b.dataset.tab === tab));
  if (tab === 'per'){
    if (!abierto(p)){ v.innerHTML = `<div class="titulo"><b>🔒 ${PISOS[p].n}</b><span class="chip">${PAGO.activo ? precioReal(itemPiso(p)) : fmt(PISOS[p].precio) + ' monedas'}</span></div><p style="margin:0;color:var(--tenue)">Este piso hay que comprarlo. Necesitas que la empresa gane ${fmt(PISOS[p].abre)} monedas en total${p >= 2 ? ` y tener ${PISOS[previoDe(p)].n}` : ''}. Luego lo compras con el botón del piso.</p>`; return; }
    const lista = MEJ.filter(m => m.p === p);
    v.innerHTML = `<div class="titulo"><b>Equipo · ${nombrePiso(p)}</b><div class="cuanto">${[1, 10, 'max'].map(c => `<button data-cuanto="${c}" class="${S.cuanto === c ? 'sel' : ''}">${c === 'max' ? 'Máx' : 'x' + c}</button>`).join('')}</div></div>
      <div class="mejoras" style="--n:${Math.min(3, lista.length)}">${lista.map(m => { const n = nv(m.id), sig = HITOS.find(h => h > n), ant = [0, ...HITOS].filter(h => h <= n).pop();
        return `<div class="mej"><div class="arriba"><div class="ic">${m.pj !== undefined ? `<canvas data-cara="${caraMej(m)}"></canvas>` : icono(m.id)}</div><span class="nv" data-nv="${m.id}"></span></div><b title="${m.n}">${m.c}</b>
        <small data-txt="${m.id}">${txtMej(m)}</small>${m.emp || m.id === 'solar' ? `<div class="hito" title="Al nivel ${sig}: rinden x2"><i style="width:${sig ? (n - ant) / (sig - ant) * 100 : 100}%"></i></div>` : ''}
        <button class="comprar" data-comprar="${m.id}"><span class="mon"></span><span data-precio="${m.id}"></span></button></div>`; }).join('')}</div>${PISOS[p].id === 'escuela' ? vistaEscuela() : ''}`;
    v.querySelectorAll('[data-cara]').forEach(cv => caraCanvas(+cv.dataset.cara, cv));
  }
  else if (tab === 'con'){
    const of = S.ofertas.map(o => { const D = DEP[o.dep], lleno = activosDe(o.dep).length >= capacidad(o.dep);
      return `<div class="linea" style="${o.vip ? 'border-color:#f2c14e;background:#fff8dc' : ''}"><span class="e">${icono(IM_EMP[D.emp])}</span><div class="t"><b>${o.n}</b><small>${o.cli} · paga <b style="color:var(--verde2)">${fmt(o.pago)}</b> · plazo ${tiempo(o.plazo)} · se va en <span data-exp="${o.id}">${Math.ceil(o.exp)}s</span></small></div><button class="btnN" data-aceptar="${o.id}" ${lleno ? 'disabled' : ''}>${lleno ? 'Lleno' : 'Firmar'}</button><button class="btnX" data-rechazar="${o.id}" aria-label="Rechazar">✕</button></div>`; });
    const ac = S.activos.map((c, k) => { const D = DEP[c.dep], primero = activosDe(c.dep)[0] === c;
      return `<div class="linea"><span class="e">${icono(IM_EMP[D.emp])}</span><div class="t"><b>${c.n}</b><small>${c.cli} · ${fmt(c.pago)} · <span data-t="${c.id}">${primero ? (c.t > 0 ? 'quedan ' + tiempo(c.t) : '⏰ tarde') : 'en espera'}</span></small><div class="barra verde"><i data-pr="${c.id}" style="width:${Math.min(100, c.hecho / c.w * 100)}%"></i></div></div></div>`; });
    v.innerHTML = `<div class="titulo"><b>Órdenes de clientes</b>${nv('secre') ? `<button class="btnN ${S.autoAcepta ? '' : 'btnM'}" data-auto="1" style="padding:3px 9px;font-size:12px">📞 Secretaria: ${S.autoAcepta ? 'firma sola' : 'apagada'}</button>` : '<small style="color:var(--tenue)">Una secretaria los firmaría sola</small>'}</div>
      <div class="filas">${ac.length ? `<small style="color:var(--tenue)">En curso</small>${ac.join('')}` : ''}${of.length ? `<small style="color:var(--tenue)">Ofertas nuevas</small>${of.join('')}` : `<p style="margin:4px 0;color:var(--tenue)">No hay ofertas ahora. Los clientes llegan solos cada poco.</p>`}</div>`;
  }
  else if (tab === 'mer'){
    const a = S.mkSel, A = ACTIVOS[a], m = S.mk[a], ac = acierto(), lib = Math.max(0, limiteOp() - enJuego());
    const fila = k => { const c = cambio(k); return `<button class="linea mkA ${k === a ? 'sel' : ''}" data-mk-sel="${k}"><span class="e">${ACTIVOS[k].ico}</span><div class="t"><b>${k} <span data-mkp="${k}">${S.mk[k].p.toFixed(2).replace('.', ',')}</span></b><small data-mkc="${k}" style="color:${c >= 0 ? 'var(--verde2)' : '#d04a5e'}">${c >= 0 ? '+' : ''}${c.toFixed(1).replace('.', ',')}%</small></div><span data-mks="${k}">${lineaSvg(S.mk[k].h.slice(-40), 64, 26, c >= 0 ? '#2f9a4d' : '#d04a5e')}</span></button>`; };
    const pos = Object.keys(S.pos).map(k => { const x = S.pos[k], g = gananciaPos(k, x); return `<div class="linea"><span class="e">${x.lado > 0 ? '🟢' : '🔴'}</span><div class="t"><b>${ACTIVOS[k].n} · ${x.lado > 0 ? 'compra' : 'venta'} de ${fmt(x.cost)}</b><small data-mkg="${k}" style="color:${g >= 0 ? 'var(--verde2)' : '#d04a5e'}">${g >= 0 ? 'Ganas +' : 'Pierdes −'}${fmt(Math.abs(g))} monedas</small></div><button class="btnN" data-mk-cerrar="${k}">Cerrar</button></div>`; });
    v.innerHTML = `<div class="titulo"><b>Mercado</b><span class="chip">Límite ${fmt(lib)} de ${fmt(limiteOp())}</span></div>
      <div class="filas">
        ${(S.noticias || []).length ? `<div class="linea" style="display:block;background:#fffbe8"><b>📰 Noticias</b>${S.noticias.map(n => `<small style="display:block;color:var(--tenue)">${n.dir > 0 ? '📈' : '📉'} <b>${n.a}</b> · ${n.t}</small>`).join('')}</div>` : ''}
        <div class="mkLista">${Object.keys(ACTIVOS).map(fila).join('')}</div>
        <div class="linea" style="display:block"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px"><b>${A.ico} ${A.n}</b><span class="chip">${ac ? `📊 Analistas (${Math.round(ac * 100)}%): ${m.pron === undefined || m.pron === null ? '…' : flecha(m.pron)}` : '📊 Sin analistas: no hay pronóstico'}</span></div>
          <div data-mkg2="${a}" style="margin:4px 0">${lineaSvg(m.h, 300, 40, cambio(a) >= 0 ? '#2f9a4d' : '#d04a5e').replace('width="300"', 'width="100%" preserveAspectRatio="none"')}</div>
          <div class="cuanto" style="width:100%;margin-bottom:5px">${[0.1, 0.25, 0.5].map(p => `<button style="flex:1;padding:4px 2px" data-mk-pct="${p}" class="${S.mkPct === p ? 'sel' : ''}">${Math.round(p * 100)}% · ${fmt(Math.floor(Math.min(S.bct * p, lib)))}</button>`).join('')}</div>
          <div style="display:flex;gap:6px"><button class="btnN" style="flex:1;background:#2f9a4d" data-mk-op="1" ${S.pos[a] ? 'disabled' : ''}>🟢 Comprar (sube)</button><button class="btnN" style="flex:1;background:#d04a5e" data-mk-op="-1" ${S.pos[a] ? 'disabled' : ''}>🔴 Vender (baja)</button></div>
          <small style="color:var(--tenue)">Si aciertas ganas, si fallas pierdes. Más traders y pantallas = más límite. Más analistas = mejores pronósticos.</small></div>
        ${pos.length ? `<small style="color:var(--tenue)">Operaciones abiertas</small>${pos.join('')}` : ''}
      </div>`;
  }
  else if (tab === 'fin'){
    const filas = Object.keys(SAL).filter(id => nv(id)).map(id => { const d = depDeEmp(id), e = enfDe(id); return `<div class="linea"><span class="e">${icono(IM_EMP[id])}</span><div class="t"><b>${NOM_EMP[id]}: ${nv(id)} × ${fmt(salarioEmp(id))}</b><small>= ${fmt(nv(id) * salarioEmp(id))} monedas por día${d && S.aumentos[d] ? ` · aumento +${Math.round(S.aumentos[d] * 100)}%` : ''}${e ? ` · 🤒 ${e} enfermos (cobran igual)` : ''}</small></div></div>`; });
    filas.push(`<div class="linea"><span class="e">🍽️</span><div class="t"><b>Comida de hoy: ${fmt(S.comidaHoy || 0)} monedas</b><small>${abierto(PI.cafe) ? `4 monedas por gato que almuerza · comedor para ${Math.floor(comedor())}` : 'Abre la cocina para dar de comer a los gatos'}</small></div></div>`);
    v.innerHTML = `<div class="titulo"><b>Finanzas · Día ${S.dia}</b><span class="chip">Nómina en <span data-dia>${tiempo(DIA - S.diaT)}</span></span></div>
      <div class="filas">
        ${S.pend ? `<div class="linea" style="border-color:#f2c14e;background:#fff8dc"><span class="e">💰</span><div class="t"><b>Cuentas del día: ${fmt(totalCuentas(S.pend))} monedas</b><small>Salarios ${fmt(S.pend.sal)} · alquiler ${fmt(S.pend.alq)}${S.pend.pub ? ' · publicidad ' + fmt(S.pend.pub) : ''}${S.pend.pre ? ' · banco ' + fmt(S.pend.pre) : ''}${S.pend.com ? ' · comida ' + fmt(S.pend.com) : ''}${S.pend.seg ? ' · seguro ' + fmt(S.pend.seg) : ''}${S.pend.soc ? ' · socio 15% ' + fmt(S.pend.soc) : ''}</small></div><button class="btnN" data-nomina="1">Pagar</button></div>` : ''}
        ${S.imp ? `<div class="linea" style="border-color:#5a9ad6;background:#e8f2ff"><span class="e">🏛️</span><div class="t"><b>Impuestos: ${fmt(S.imp.c)} monedas</b><small>10% de lo que ganaste en 5 días. Si no pagas a tiempo: multa</small></div><button class="btnN" data-impuesto="1">Pagar</button></div>` : ''}
        <div class="linea"><span class="e">📅</span><div class="t"><b>Hoy: +${fmt(S.hoy.in)} entró · −${fmt(S.hoy.out)} salió</b><small>Al terminar el día pagas ${fmt(totalCuentas(cuentas()))}: salarios ${fmt(nomina())} · alquiler ${fmt(alquiler())}${MARKETING[S.marketing].coste() ? ' · publicidad ' + fmt(MARKETING[S.marketing].coste()) : ''}${S.prestamo ? ' · banco ' + fmt(S.prestamo.cuota) : ''}${S.comidaHoy ? ' · comida ' + fmt(S.comidaHoy) : ''}${S.seguro ? ' · seguro ' + fmt(costeSeguro()) : ''}${ventaLuz() ? ` · la azotea vende luz por ${fmt(ventaLuz())}/s` : ''}</small><div class="barra"><i data-diab style="width:${S.diaT / DIA * 100}%"></i></div></div></div>
        ${S.deuda > 0 ? `<div class="linea" style="border-color:#e0566a;background:#ffe9ec"><span class="e">⚠️</span><div class="t"><b>Debes ${fmt(S.deuda)} monedas</b><small>Los gatos trabajan peor. Si no pagas otro día, algunos renuncian.</small></div><button class="btnN" data-deuda="1">Pagar</button></div>` : ''}
        ${S.ayer ? `<div class="linea"><span class="e">${S.ayer.neto >= 0 ? '📈' : '📉'}</span><div class="t"><b>Ayer ganaste ${fmt(S.ayer.neto)} monedas</b><small>Entró ${fmt(S.ayer.in)} · pagaste ${fmt(S.ayer.out)}</small></div></div>` : ''}
        <div class="linea"><span class="e">🏦</span><div class="t"><b>${S.prestamo ? `Préstamo: ${S.prestamo.dias} días de ${fmt(S.prestamo.cuota)}` : 'Pedir un préstamo al banco'}</b><small>${S.prestamo ? 'Se paga solo con las cuentas de cada día' : `Te dan ${fmt(Math.round(totalCuentas(cuentas()) * 5 + 200))} y devuelves un 15% más en 5 días`}</small></div>${S.prestamo ? '' : '<button class="btnN" data-prestamo="1">Pedir</button>'}</div>
        <div class="linea"><span class="e">🏛️</span><div class="t"><b>Impuestos cada 5 días</b><small>Faltan ${5 - ((S.dia - 1) % 5)} días · llevas ${fmt(S.ganImp)} de ganancia</small></div></div>
        ${filas.join('')}
      </div>`;
  }
  else if (tab === 'jef'){
    const seg = (grupo, obj, clave) => `<div class="cuanto" style="width:100%">${Object.keys(obj).map(k => `<button style="flex:1;padding:5px 2px" data-${grupo}="${k}" class="${S[clave] === k ? 'sel' : ''}">${obj[k].n}</button>`).join('')}</div>`;
    const bono = Math.round(nomina() * 0.25 + 30);
    v.innerHTML = `<div class="titulo"><b>Decisiones del jefe</b><span class="chip">⭐ Reputación ${Math.round(S.rep)}</span></div>
      <div class="filas">
        ${(() => { const a = repartoAnimo(), cs = causas(); return `<div class="linea" style="display:block"><b>😺 Ánimo del equipo: ${Math.round(felicidad() * 100)}%</b><div style="display:flex;gap:10px;font-weight:700;margin:3px 0">😺 ${a.fel} felices <span>😐 ${a.nor}</span> <span>😿 ${a.tri} tristes</span></div>${cs.slice(0, 4).map(c => `<small style="display:block;color:${c[0] > 0 ? 'var(--verde2)' : c[0] < 0 ? '#d04a5e' : 'var(--tenue)'}">${c[1]} ${c[2]}</small>`).join('')}<small style="display:block;color:var(--tenue)">Toca un gato en la escena para hablar con él</small></div>`; })()}
        <div class="linea" style="display:block"><b>🕘 Horario de trabajo</b>${seg('horario', HORARIOS, 'horario')}<small style="color:var(--tenue)">${HORARIOS[S.horario].t}</small></div>
        <div class="linea" style="display:block"><b>☕ Pausas para descansar</b>${seg('pausas', PAUSAS, 'pausas')}<small style="color:var(--tenue)">${PAUSAS[S.pausas].t}</small></div>
        <div class="linea"><span class="e">🧼</span><div class="t"><b>Higiene ${Math.round(higiene() * 100)}% · 🤒 ${totalEnf()} enfermos</b><small>${higiene() < 0.6 ? 'Edificio sucio: contrata limpiadores en el sótano' : 'Limpio. Pocos enfermos si comen bien y descansan'}${abierto(PI.enfer) ? '' : ' · la enfermería se abre con ' + fmt(PISOS[PI.enfer].abre)}</small></div></div>
        <div class="linea" style="display:block"><b>📣 Publicidad</b>${seg('marketing', MARKETING, 'marketing')}<small style="color:var(--tenue)">${MARKETING[S.marketing].t}${S.marketing !== 'nada' ? ` · cuesta ${fmt(MARKETING[S.marketing].coste())} al día` : ''}</small></div>
        ${S.meta ? `<div class="linea"><span class="e">🎯</span><div class="t"><b>Meta de la junta: ganar ${fmt(S.meta.obj)}</b><small>${fmt(avanceMeta())} de ${fmt(S.meta.obj)} · quedan ${Math.max(0, S.meta.fin - S.dia)} días · premio: 10% y +6 ⭐</small>${barraPct(avanceMeta() / S.meta.obj)}</div></div>` : ''}
        <div class="linea"><span class="e">🛡️</span><div class="t"><b>Seguro de empresa ${S.seguro ? '(activo)' : ''}</b><small>${fmt(costeSeguro() || Math.round(nomina() * 0.04 + 25))} al día · paga la mitad de robos y multas</small></div><button class="btnN ${S.seguro ? 'btnM' : ''}" data-seguro="1">${S.seguro ? 'Quitar' : 'Contratar'}</button></div>
        ${Object.keys(DEP).filter(depAbierto).map(d => `<div class="linea"><span class="e">🎓</span><div class="t"><b>Curso para ${DEP[d].quien} ${nivelCurso(d) ? '· nivel ' + nivelCurso(d) : ''}</b><small>+10% a ${DEP[d].n} para siempre${nivelCurso(d) ? ` (ya +${nivelCurso(d) * 10}%)` : ''}</small></div><button class="btnN" data-curso="${d}" ${S.bct >= costeCurso(d) ? '' : 'disabled'}>${fmt(costeCurso(d))}</button></div>`).join('')}
        ${S.socio ? `<div class="linea"><span class="e">🤵</span><div class="t"><b>Socio inversor</b><small>Se lleva el 15% de lo que ganes · quedan ${S.socio.dias} días</small></div></div>` : ''}
        <div class="linea"><span class="e">🎁</span><div class="t"><b>Dar un bono a todos</b><small>Todos +15% felices hoy</small></div><button class="btnN" data-bono="${bono}" ${S.bct >= bono ? '' : 'disabled'}>${fmt(bono)}</button></div>
        <div class="linea"><span class="e">⭐</span><div class="t"><b>Reputación ${Math.round(S.rep)}/100</b><small>Los clientes pagan x${pagoRep().toFixed(2).replace('.', ',')}. Sube con trabajos a tiempo, impuestos y publicidad. Baja con retrasos, quejas y deudas.</small>${barraPct(S.rep / 100)}</div></div>
        ${Object.keys(DEP).some(d => S.estrellas[d]) ? `<div class="linea"><span class="e">🌟</span><div class="t"><b>Gatos estrella</b><small>${Object.keys(DEP).filter(d => S.estrellas[d]).map(d => `${DEP[d].n}: ${S.estrellas[d]}`).join(' · ')}</small></div></div>` : ''}
      </div>`;
  }
  else if (tab === 'emp'){
    const acc = accionesPosibles();
    const mis = visibles().map(k => { const m = mision(k), ok = m.v >= m.meta;
      return `<div class="linea"><span class="e">${ok ? '✅' : '📋'}</span><div class="t"><b>${m.t}</b><small>Premio: ${fmt(m.prem)} monedas</small>${barraPct(m.v / m.meta)}</div><button class="btnN" data-cobrar="${k}" ${ok ? '' : 'disabled'}>Cobrar</button></div>`; });
    v.innerHTML = `<div class="titulo"><b>Gatos Corp · ${S.mh.length} metas cumplidas</b><span class="chip">📈 ${S.acc} acciones</span></div>
      <div class="filas">${mis.join('')}
      <div class="linea"><span class="e">🔔</span><div class="t"><b>Salir a bolsa</b><small>${S.total >= 1e6 ? `Empiezas de cero y ganas ${acc} acciones (+${acc * 10}% para siempre)` : `Se abre cuando la empresa gane 1M (${fmt(S.total)})`}</small></div><button class="btnN" data-bolsa="1" ${S.total >= 1e6 && acc > 0 ? '' : 'disabled'}>Salir</button></div>
      <button class="btnN btnM" data-wallet="1">👛 Wallet</button></div>`;
  }
  actualizar();
}
// el próximo piso para comprar (el sótano cuenta si aún no lo tienes)
const siguientePiso = () => { const k = PISOS.findIndex((x, i) => i >= 2 && !abierto(i)); return !abierto(0) && (k < 0 || listo(0)) ? 0 : k; };
const cerradoK = () => [S.piso, listo(S.piso), S.bct >= PISOS[S.piso].precio, Math.floor(S.total / Math.max(1, PISOS[S.piso].abre) * 20)].join('|');
function textoCerrado(p){
  const P0 = PISOS[p], prev = previoDe(p), falta = Math.max(0, P0.abre - S.total);
  const req = !abierto(prev) ? `Primero compra <b>${PISOS[prev].n}</b>.` : falta > 0 ? `La empresa tiene que ganar <b>${fmt(P0.abre)} monedas</b> en total (faltan ${fmt(falta)}).` : '✅ Ya cumples lo necesario.';
  return `<b>🔒 ${P0.n}</b><p style="margin:0 0 6px">${req}</p><div class="barra"><i id="cerrB"></i></div>
    <button class="ok" data-comprar-piso="${p}" style="margin-top:8px;width:100%" ${listo(p) && (PAGO.activo || S.bct >= P0.precio) ? '' : 'disabled'}>Comprar el piso · ${PAGO.activo ? precioLargo(itemPiso(p)) : fmt(P0.precio) + ' monedas'}</button>`;
}
function pintarPiso(){
  const p = S.piso, cerr = $('cerrado');
  if (!abierto(p)){ cerr.style.display = 'block'; cerr.innerHTML = textoCerrado(p); pintarPiso.k = cerradoK(); } else cerr.style.display = 'none';
  $('bRem').style.display = abierto(p) ? '' : 'none';
  $('nombrePiso').textContent = nombrePiso(p);
  const sig = siguientePiso();
  $('prox').style.display = sig >= 0 && abierto(p) ? 'block' : 'none';
  if (sig >= 0) $('prox').innerHTML = `<div class="fila"><span>${icono(IM_PISO[PISOS[sig].id])} Próximo: ${PISOS[sig].n}</span></div><div class="barra"><i id="proxB"></i></div><small id="proxT" style="display:block"></small>`;
  pintarAscensor(); pintarVista();
}
function estadoPiso(){
  if (S.pend) return { t:`💰 Pagar cuentas · ${fmt(totalCuentas(S.pend))}`, jefe:true };
  if (S.imp) return { t:`🏛️ Pagar impuestos · ${fmt(S.imp.c)} · ${Math.ceil(S.imp.t)}s`, jefe:true };
  if (S.evento) return { t:`🔔 Supervisar · ${PISOS[DEP[S.evento.dep].p].n}`, jefe:true };
  const id = PISOS[S.piso].id, d = depPiso();
  if (!abierto(S.piso)) return null;
  if (d){ if (!nv(DEP[d].emp) && d !== 'ofi') return { t:`👀 Contrata ${DEP[d].quien} abajo` }; const c = activosDe(d)[0]; return c ? { t:`${DEP[d].ico} ${c.n} · ${Math.floor(c.hecho / c.w * 100)}%`, pr:c.hecho / c.w } : { t:'💤 Sin órdenes · ve a Órdenes', tab:'con' }; }
  if (id === 'sotano') return { t:`🧹 Higiene del edificio: ${Math.round(higiene() * 100)}%` };
  if (id === 'escuela'){ const t = S.alumnos.map(faltaClase); return t.length ? { t:`🎓 ${t.length} de ${sitiosEsc()} alumnos · gradúa en ${tiempo(Math.min(...t))}` } : { t:'🎒 Matricula a un gato principiante', tab:'per' }; }
  if (id === 'cafe') return almuerzo() ? { t:`🍽️ Almuerzo: comen ${S.comidos} de ${Math.max(1, gatosTotal() - totalEnf())} gatos` } : { t:`🍳 Almuerzo en ${tiempo(((ALM0 - S.diaT) + DIA) % DIA)} · comida para ${Math.floor(comedor())}` };
  if (id === 'enfer') return { t:`🤒 ${totalEnf()} enfermos · 🛏️ ${nv('cama')} · 🩺 ${nv('enfe')}` };
  if (id === 'juntas') return { t:`📊 Analistas: aciertan ${Math.round(acierto() * 100)}% · +${Math.round((multi() / felicidad() - 1) * 100)}% a todo` };
  if (id === 'azotea') return { t:`☀️ Vendes luz: +${fmt(ventaLuz())}/s` };
  return null;
}
function actualizar(){
  $('saldoN').innerHTML = `${fmt(S.bct)} <small>monedas</small>`;
  $('porS').innerHTML = `Año ${anio()} · Día ${(S.dia - 1) % DIAS_ANIO + 1} · ⏱ ${tiempo(DIA - S.diaT)}`;
  const fel = felicidad(); $('felC').textContent = `${fel >= 1 ? '😺' : fel >= 0.75 ? '😐' : '😾'} ${Math.round(fel * 100)}%`; $('felC').classList.toggle('mal', fel < 0.75);
  $('multi').textContent = `👥 ${gatosTotal()}${totalEnf() ? ' · 🤒' + totalEnf() : ''}`; $('repC').textContent = `⭐ ${Math.round(S.rep)}`;
  $('turbo').style.display = S.deuda > 0 ? '' : 'none'; if (S.deuda > 0) $('turbo').textContent = `⚠️ −${fmt(S.deuda)}`;
  const e = estadoPiso(), b = $('bJefe');
  if (e){ b.style.display = ''; b.classList.toggle('jefe', !!e.jefe); b.innerHTML = `<span>${e.t}</span>${e.pr !== undefined ? `<i style="width:${e.pr * 100}%"></i>` : ''}`; b.dataset.ir = e.tab || ''; } else b.style.display = 'none';
  { const id = PISOS[S.piso].id, r = S.rem[id]; $('bRem').innerHTML = `🎨 ${ESTILOS[r]} ${'★'.repeat(r)}${'☆'.repeat(3 - r)}`; $('bRem').classList.toggle('puede', r < 3 && !PAGO.activo && S.bct >= costeRem(S.piso)); }
  document.querySelectorAll('[data-comprar]').forEach(b => { const m = M[b.dataset.comprar], k = cuantos(m);
    if (!k){ b.disabled = true; b.querySelector('[data-precio]').textContent = m.id === 'amp' && !nv('mueble') && nv('amp') < 3 ? 'Sin escritorio' : m.id === 'escr' ? 'Amplía' : 'Listo'; return; }
    if (pagaBct(m)){ b.disabled = false; b.querySelector('[data-precio]').textContent = precioReal(itemAmp()); return; }
    const c = costeDe(m, k); b.disabled = S.bct < c; b.querySelector('[data-precio]').textContent = (k > 1 ? `x${k} ` : '') + fmt(c); });
  document.querySelectorAll('[data-nv]').forEach(e => { const m = M[e.dataset.nv]; e.textContent = m.emp ? `${nv(m.id)} 🐱` : `Nv ${nv(m.id)}${m.max ? '/' + m.max : ''}`; });
  document.querySelectorAll('[data-txt]').forEach(e => e.textContent = txtMej(M[e.dataset.txt]));
  document.querySelectorAll('[data-pr]').forEach(e => { const c = S.activos.find(x => x.id === +e.dataset.pr); if (c) e.style.width = Math.min(100, c.hecho / c.w * 100) + '%'; });
  document.querySelectorAll('[data-t]').forEach(e => { const c = S.activos.find(x => x.id === +e.dataset.t); if (c && activosDe(c.dep)[0] === c) e.textContent = c.t > 0 ? 'quedan ' + tiempo(c.t) : '⏰ tarde'; });
  document.querySelectorAll('[data-exp]').forEach(e => { const o = S.ofertas.find(x => x.id === +e.dataset.exp); if (o) e.textContent = Math.ceil(o.exp) + 's'; });
  document.querySelectorAll('[data-dia]').forEach(e => e.textContent = tiempo(DIA - S.diaT)); document.querySelectorAll('[data-diab]').forEach(e => e.style.width = S.diaT / DIA * 100 + '%');
  document.querySelectorAll('[data-cobrar]').forEach(b => { const m = mision(+b.dataset.cobrar); b.disabled = m.v < m.meta; });
  actualizarEscuela();
  const sig = siguientePiso();
  if (sig >= 0 && $('proxB')){ const P0 = PISOS[sig], ok = S.total >= P0.abre; $('proxB').style.width = Math.min(100, ok ? (PAGO.activo ? 100 : S.bct / P0.precio * 100) : S.total / P0.abre * 100) + '%'; $('proxT').textContent = ok ? (PAGO.activo ? `🔓 ¡Cómpralo! ${precioReal(itemPiso(sig))}` : S.bct >= P0.precio ? `🔓 ¡Ya puedes comprarlo! (${fmt(P0.precio)})` : `Ahorra ${fmt(P0.precio)} para comprarlo`) : `Gana ${fmt(P0.abre)} en total`; }
  if ($('cerrB')) $('cerrB').style.width = Math.min(100, S.total / Math.max(1, PISOS[S.piso].abre) * 100) + '%';
  if (!abierto(S.piso) && pintarPiso.k !== cerradoK()){ $('cerrado').innerHTML = textoCerrado(S.piso); pintarPiso.k = cerradoK(); }
  if (tab === 'mer' && S.mk && actualizar.mk !== S.mk.ATUN.h.length + '|' + S.mk.ATUN.p){ actualizar.mk = S.mk.ATUN.h.length + '|' + S.mk.ATUN.p;
    Object.keys(ACTIVOS).forEach(k => { const c = cambio(k), col = c >= 0 ? '#2f9a4d' : '#d04a5e'; const e1 = document.querySelector(`[data-mkp="${k}"]`); if (e1) e1.textContent = S.mk[k].p.toFixed(2).replace('.', ',');
      const e2 = document.querySelector(`[data-mkc="${k}"]`); if (e2){ e2.textContent = `${c >= 0 ? '+' : ''}${c.toFixed(1).replace('.', ',')}%`; e2.style.color = c >= 0 ? 'var(--verde2)' : '#d04a5e'; }
      const e3 = document.querySelector(`[data-mks="${k}"]`); if (e3) e3.innerHTML = lineaSvg(S.mk[k].h.slice(-40), 64, 26, col);
      const e4 = document.querySelector(`[data-mkg2="${k}"]`); if (e4) e4.innerHTML = lineaSvg(S.mk[k].h, 300, 40, col).replace('width="300"', 'width="100%" preserveAspectRatio="none"');
      const e5 = document.querySelector(`[data-mkg="${k}"]`); if (e5 && S.pos[k]){ const g = gananciaPos(k, S.pos[k]); e5.textContent = `${g >= 0 ? 'Ganas +' : 'Pierdes −'}${fmt(Math.abs(g))} monedas`; e5.style.color = g >= 0 ? 'var(--verde2)' : '#d04a5e'; } });
    if (S.mk[S.mkSel].pron !== actualizar.pron){ actualizar.pron = S.mk[S.mkSel].pron; pintarVista(); } }
  const pin = (id, t) => { $(id).style.display = t ? '' : 'none'; $(id).textContent = t; };
  pin('pinCon', S.ofertas.length || ''); pin('pinMer', Object.keys(S.pos).length || ''); pin('pinFin', S.deuda > 0 || S.pend || S.imp ? '!' : ''); pin('pinEmp', listas() || (S.total >= 1e6 && accionesPosibles() > 0 ? '!' : ''));
}
function avisar(t){ const a = $('aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(avisar.t); avisar.t = setTimeout(() => a.classList.remove('ver'), 3000); }
function capa(h){ $('capaC').innerHTML = h; $('capa').style.display = 'grid'; }
// abrir o plegar el menú (se recuerda en este navegador)
function plegar(v){ document.body.classList.toggle('plegado', v); $('bMenu').innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${v ? 'M4 6h16M4 12h16M4 18h16' : 'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7'}"/></svg>`; $('bMenu').title = v ? 'Abrir el menú' : 'Más espacio para el cuarto'; try { localStorage.setItem('gatoscorp-plegado', v ? '1' : ''); } catch (e) {} ajustarPanel(); if (G) G.cw = -1; }
function ajustarPanel(){ const h = innerHeight; if (innerWidth > innerHeight * 1.25){ medir && G && (G.cw = -1); return; } $('vista').style.setProperty('--alto', Math.max(170, Math.min(206, h * 0.26)) + 'px'); }

// monedas que vuelan al saldo
const FX = $('fx'), FC = FX.getContext('2d');
function moneda(x, y){ if (vuelan.length < 30) vuelan.push({ x, y, t:0 }); }
function pintarFx(dt){
  const d = Math.min(2.5, devicePixelRatio || 1);
  if (FX.width !== Math.round(innerWidth * d) || FX.height !== Math.round(innerHeight * d)){ FX.width = Math.round(innerWidth * d); FX.height = Math.round(innerHeight * d); }
  FC.setTransform(d, 0, 0, d, 0, 0); FC.clearRect(0, 0, innerWidth, innerHeight);
  const r = document.querySelector('#cab .mon').getBoundingClientRect(), tx = r.left + r.width / 2, ty = r.top + r.height / 2;
  vuelan = vuelan.filter(v => { v.t += dt; const k = Math.min(1, v.t / 0.7), e = k * k * (3 - 2 * k), x = v.x + (tx - v.x) * e, y = v.y + (ty - v.y) * e - Math.sin(k * Math.PI) * 50, s = 22 - k * 8; if (IMG.mon.naturalWidth) FC.drawImage(IMG.mon, x - s / 2, y - s / 2, s, s); return k < 1; });
  chispas = chispas.filter(c => { c.v -= dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy += 600 * dt; FC.globalAlpha = Math.max(0, c.v); FC.fillStyle = ['#ff8a3d', '#4fbf6a', '#f2c14e', '#5aa6c8'][Math.abs(Math.floor(c.x)) % 4]; FC.fillRect(c.x, c.y, 6, 4); FC.globalAlpha = 1; return c.v > 0; });
}
function fiesta(n, x = innerWidth / 2, y = innerHeight * 0.4){ for (let k = 0; k < n; k++) chispas.push({ x, y, vx:(Math.random() - 0.5) * 420, vy:-Math.random() * 420, v:1.2 }); }
