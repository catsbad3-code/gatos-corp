// Gatos Corp · Asuntos que decide el jefe
// ---------- supervisión: cosas que decide el jefe ----------
let tEvento = 35, tNoticia = 30;
function efecto(dep, f, s){ S.efectos.push({ dep, f, fin:Date.now() + s * 1000 }); }
function nuevoEvento(){
  const deps = Object.keys(DEP).filter(depAbierto); if (!deps.length) return;
  const d = azar(deps), D = DEP[d];
  const tipos = ['aumento', 'dormido', 'idea', 'vip', 'queja', 'rival', 'cumple', 'candidato', 'enfermo', 'inspector']; if (d === 'ofi' || d === 'srv') tipos.push('averia', 'averia'); if (higiene() < 0.6) tipos.push('enfermo', 'inspector');
  if (S.marketing === 'tele') tipos.push('vip', 'vip');
  tipos.push('vacaciones', 'auditoria', 'aire', 'inversor'); if (felicidad() < 0.75) tipos.push('huelga', 'huelga'); if (felicidad() >= 1.1) tipos.push('pizza'); if (d === 'srv' || d === 'ofi') tipos.push('hackeo'); if (abierto(PI.cafe) && nv('coci')) tipos.push('proveedor');
  if (S.socio) tipos.splice(tipos.indexOf('inversor'), 1);
  S.evento = { tipo:azar(tipos), dep:d, t:60, nombre:azar(NOMBRES) };
  avisar(`🔔 Algo pasa en ${PISOS[D.p].n}: toca Supervisar`);
}
function textoEvento(e){
  const D = DEP[e.dep], ing = Math.max(20, ritmo(e.dep) * D.precio * 40);
  if (e.tipo === 'aumento') return { ico:'💸', t:`Los ${D.quien} piden un aumento del 10%.`, s:`Salario actual: ${fmt(salarioDe(e.dep))} monedas por día cada uno.`, op:[['Aceptar', 'Más felices hoy (+10%) y cobran más'], ['Rechazar', 'Se ponen tristes hoy (−10%)']] };
  if (e.tipo === 'dormido') return { ico:'😴', t:`Un gato de ${D.n} se quedó dormido en el trabajo.`, s:'Si no haces nada, el piso trabaja más lento un rato.', op:[['Despertarlo', 'Todo sigue normal'], ['Dejarlo dormir', 'Más felices (+5%), pero trabajan más lento 1 min']] };
  if (e.tipo === 'averia') return { ico:'🔧', t:`Se rompió ${e.dep === 'ofi' ? 'una computadora' : 'un servidor'} en ${PISOS[D.p].n}.`, s:'Sin reparar, el departamento trabaja al 60% durante 2 min.', op:[[`Reparar · ${fmt(ing)}`, 'Pagas y sigue normal', ing], ['Esperar', 'Más lento 2 minutos']] };
  if (e.tipo === 'vip') return { ico:'⭐', t:`Un cliente VIP quiere un trabajo urgente de ${D.n}.`, s:'Paga el doble, pero hay poco tiempo.', op:[['Ver la oferta', 'Llega a tus contratos'], ['No, gracias', 'No pasa nada']] };
  if (e.tipo === 'enfermo') return { ico:'🤒', t:`${e.nombre}, de ${D.n}, se siente mal.`, s:'Si sigue trabajando puede contagiar a otros.', op:[['Mandarlo a descansar', abierto(PI.enfer) ? 'Va a la enfermería' : 'Se va a casa (sigue cobrando)'], ['Que siga trabajando', 'Puede contagiar a 2 compañeros']] };
  if (e.tipo === 'huelga') return { ico:'🪧', t:'¡Los gatos amenazan con hacer huelga!', s:`Están tristes (${Math.round(felicidad() * 100)}%). Piden ganar más.`, op:[['Subir sueldos 10% a todos', 'Vuelven contentos (+15% hoy)'], ['Negarse', 'No trabajan 90 s y −5 ⭐']] };
  if (e.tipo === 'pizza') return { ico:'🍕', t:'Los gatos proponen un viernes de pizza.', s:'Están felices y quieren celebrarlo juntos.', op:[[`Invitar pizza · ${fmt(gatosTotal() * 6 + 20)}`, '+10% felices y +2 ⭐', gatosTotal() * 6 + 20], ['Otro día', 'No pasa nada']] };
  if (e.tipo === 'vacaciones') return { ico:'🏖️', t:`${e.nombre}, de ${D.n}, pide un día de vacaciones.`, s:'Descansar es bueno, pero falta un gato hoy.', op:[['Aprobar', 'Todos +5% felices · el piso un poco más lento 2 min'], ['Negar', 'Se enoja: −5% felicidad hoy']] };
  if (e.tipo === 'hackeo') return { ico:'💻', t:`¡Hackers intentan entrar en ${D.n}!`, s:S.seguro ? 'Tienes seguro: si roban algo, el seguro paga la mitad.' : 'Si entran, pueden robar el 10% de tu saldo.', op:[[`Pagar ciberseguridad · ${fmt(ing * 1.5)}`, 'Los paras a tiempo', ing * 1.5], ['Arriesgarse', 'La mitad de las veces roban']] };
  if (e.tipo === 'auditoria') return { ico:'📑', t:'Llegó una auditoría a revisar las cuentas.', s:S.deuda > 0 || S.impagos ? 'Tienes deudas: puede haber multa.' : 'Tus cuentas están al día.', op:[['Enseñar los libros', S.deuda > 0 ? 'Riesgo de multa' : 'Debería salir bien (+5 ⭐)'], [`Contratar un contable · ${fmt(ing * 0.6)}`, 'Sale bien seguro (+3 ⭐)', ing * 0.6]] };
  if (e.tipo === 'aire') return { ico:'🥵', t:'Se rompió el aire acondicionado.', s:'Hace mucho calor y los gatos trabajan incómodos.', op:[[`Repararlo · ${fmt(ing * 0.8)}`, 'Todo normal', ing * 0.8], ['Esperar', '−10% felicidad hoy']] };
  if (e.tipo === 'proveedor') return { ico:'🚚', t:'El proveedor de comida quiere subir el precio.', s:`Ahora pagas ${S.precioCom || 4} monedas por gato que almuerza.`, op:[['Aceptar el precio', `Pagas ${(S.precioCom || 4) + 2} por gato, comida buena`], ['Cambiar a uno barato', 'Pagas 3 por gato, pero más gatos se enferman']] };
  if (e.tipo === 'inversor') { const m = Math.round(totalCuentas(cuentas()) * 3 + 400); return { ico:'🤵', t:`Un inversor quiere poner ${fmt(m)} monedas en tu empresa.`, s:'A cambio se queda con el 15% de lo que ganes durante 5 días.', op:[['Aceptar el trato', `+${fmt(m)} ahora`], ['No, gracias', 'Te quedas con todo']], m }; }
  if (e.tipo === 'queja') return { ico:'😠', t:`Un cliente se queja de un trabajo de ${D.n}.`, s:'Puedes devolverle algo de dinero o ignorarlo.', op:[[`Devolver ${fmt(ing)}`, 'Queda contento (+3 ⭐)', ing], ['Ignorarlo', 'Habla mal de ti (−8 ⭐)']] };
  if (e.tipo === 'rival') return { ico:'🦍', t:`Ronke Corp quiere llevarse a 2 ${D.quien} con más sueldo.`, s:'Si no haces nada, se van.', op:[['Subirles el sueldo 5%', 'Se quedan'], ['Dejarlos ir', 'Pierdes 2 gatos']] };
  if (e.tipo === 'cumple') return { ico:'🎂', t:`¡Hoy es el cumpleaños de ${e.nombre}, de ${D.n}!`, s:'Una fiesta alegra a todos.', op:[[`Hacer fiesta · ${fmt(nomina() * 0.1 + 20)}`, 'Todos +10% felices hoy', nomina() * 0.1 + 20], ['Solo felicitarlo', 'No pasa nada']] };
  if (e.tipo === 'inspector') return { ico:'🧐', t:'Llegó un inspector de sanidad.', s:`Higiene del edificio: ${Math.round(higiene() * 100)}%.`, op:[['Enseñarle el edificio', higiene() >= 0.7 ? 'Debería salir bien' : 'Puede haber multa'], ['Pedir que vuelva mañana', '−3 ⭐']] };
  if (e.tipo === 'candidato') return { ico:'🌟', t:`${e.nombre} quiere trabajar en ${D.n}. Es un gato estrella.`, s:`Rinde mucho (+8% a ${D.n}), pero cobra como 3 gatos.`, op:[['Contratarlo', `Cobra ${fmt(salarioDe(e.dep) * 3)} por día`], ['No, gracias', 'Se va a otra empresa']] };
  if (e.tipo === 'mes') return { ico:'🏅', t:'¿Quién es el empleado del mes?', s:'El elegido y sus compañeros trabajarán más felices 2 días.', op:e.nombres.map(n => [n, 'Placa en la pared y +10% felicidad']) };
  return { ico:'💡', t:`Un gato de ${D.n} tiene una idea para ganar más.`, s:'Puede salir bien… o no.', op:[['Escuchar', `Quizá ganes ${fmt(ing * 1.5)}`], ['Ahora no', 'No pasa nada']] };
}
function decidir(k){
  const e = S.evento; if (!e) return; const D = DEP[e.dep], tx = textoEvento(e);
  if (e.tipo === 'aumento'){ if (k === 0){ S.aumentos[e.dep] += 0.1; S.animo += 0.1; avisar(`💸 Aumento aprobado para ${D.n}`); } else { S.animo -= 0.1; avisar('😾 No les gustó, pero siguen trabajando'); } }
  if (e.tipo === 'dormido'){ if (k === 0) avisar('⏰ ¡Despierto y a trabajar!'); else { S.animo += 0.05; efecto(e.dep, 0.7, 60); avisar('😴 Lo dejaste descansar'); } }
  if (e.tipo === 'averia'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; avisar('🔧 Reparado'); } else { efecto(e.dep, 0.6, 120); avisar('🐢 Trabajarán más lento hasta que se arregle solo'); } }
  if (e.tipo === 'vip'){ if (k === 0){ const o = nuevaOferta(e.dep); if (o){ tab = 'con'; pintarVista(); avisar('⭐ Oferta VIP en tus contratos'); } } }
  if (e.tipo === 'enfermo'){ const id = D.emp; if (k === 0){ S.enf[id] = enfDe(id) + 1; avisar(`🤒 ${e.nombre} fue a ${abierto(PI.enfer) ? 'la enfermería' : 'casa'} a recuperarse`); } else if (Math.random() < 0.6){ S.enf[id] = Math.min(nv(id) - 1, enfDe(id) + 2); avisar('🤧 ¡Contagió a dos compañeros!'); } else avisar('😅 Esta vez no contagió a nadie'); armarGatos(); }
  if (e.tipo === 'huelga'){ if (k === 0){ Object.keys(S.aumentos).forEach(x => S.aumentos[x] += 0.1); S.animo += 0.15; avisar('🤝 Sueldos +10%. ¡Se acabó la huelga!'); } else { Object.keys(DEP).forEach(x => efecto(x, 0.15, 90)); cambiarRep(-5); S.animo -= 0.05; avisar('🪧 ¡Huelga! Nadie trabaja durante 90 segundos'); } }
  if (e.tipo === 'pizza'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; S.animo += 0.1; cambiarRep(2); fiesta(80); avisar('🍕 ¡Viernes de pizza! Todos felices'); } else avisar('🍕 Será otro día'); }
  if (e.tipo === 'vacaciones'){ if (k === 0){ S.animo += 0.05; efecto(e.dep, 0.85, 120); avisar(`🏖️ ${e.nombre} se fue de vacaciones. ¡Todos contentos!`); } else { S.animo -= 0.05; avisar('😾 No le gustó nada'); } }
  if (e.tipo === 'hackeo'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; avisar('🛡️ Ciberseguridad: los hackers no pudieron entrar'); } else if (Math.random() < 0.5){ let r = Math.round(S.bct * 0.1); if (S.seguro) r = Math.round(r / 2); S.bct -= r; S.hoy.out += r; cambiarRep(-4); avisar(`💀 Los hackers robaron ${fmt(r)} monedas${S.seguro ? ' (el seguro pagó la mitad)' : ''} · −4 ⭐`); } else avisar('😅 Los hackers no lograron entrar'); }
  if (e.tipo === 'auditoria'){ const c = tx.op[1][2]; if (k === 1 && S.bct >= c){ S.bct -= c; S.hoy.out += c; cambiarRep(3); avisar('📑 El contable dejó todo perfecto (+3 ⭐)'); } else if (S.deuda > 0 || S.impagos){ const m = Math.round(Math.max(60, S.deuda * 0.15) * (S.seguro ? 0.5 : 1)); S.deuda += m; cambiarRep(-5); avisar(`🧾 Multa de la auditoría: ${fmt(m)} monedas${S.seguro ? ' (el seguro pagó la mitad)' : ''}`); } else { cambiarRep(5); avisar('✅ Auditoría perfecta (+5 ⭐)'); } }
  if (e.tipo === 'aire'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; avisar('❄️ Aire acondicionado reparado'); } else { S.animo -= 0.1; avisar('🥵 Hace calor… los gatos están molestos'); } }
  if (e.tipo === 'proveedor'){ if (k === 0){ S.precioCom = (S.precioCom || 4) + 2; S.comBarata = false; avisar(`🚚 Comida buena a ${S.precioCom} por gato`); } else { S.precioCom = 3; S.comBarata = true; avisar('🚚 Cambiaste al proveedor barato'); } }
  if (e.tipo === 'inversor'){ if (k === 0){ S.bct += tx.m; S.socio = { dias:5 }; avisar(`🤵 El inversor puso ${fmt(tx.m)} monedas. Se queda con el 15% de lo que ganes 5 días`); fiesta(40); } else avisar('🤵 El inversor se fue'); }
  if (e.tipo === 'queja'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; cambiarRep(3); avisar('🤝 El cliente quedó contento (+3 ⭐)'); } else { cambiarRep(-8); avisar('😠 El cliente habla mal de tu empresa (−8 ⭐)'); } }
  if (e.tipo === 'rival'){ if (k === 0){ S.aumentos[e.dep] += 0.05; avisar('💪 Se quedan contigo'); } else { S.nv[D.emp] = Math.max(1, nv(D.emp) - 2); armarGatos(); avisar('🦍 Dos gatos se fueron a Ronke Corp'); } }
  if (e.tipo === 'cumple'){ const c = tx.op[0][2]; if (k === 0 && S.bct >= c){ S.bct -= c; S.hoy.out += c; S.animo += 0.1; fiesta(80); avisar(`🎉 ¡Fiesta para ${e.nombre}!`); } else avisar('🎂 ¡Feliz cumpleaños!'); }
  if (e.tipo === 'inspector'){ if (k === 0){ if (higiene() >= 0.7 || Math.random() < 0.3){ cambiarRep(4); avisar('✅ Todo en orden. El inspector se fue contento (+4 ⭐)'); } else { const m = Math.max(50, nomina() * 0.2); S.deuda += m; cambiarRep(-4); avisar(`🧾 Multa de sanidad: ${fmt(m)} monedas`); } } else { cambiarRep(-3); avisar('🧐 Volverá otro día (−3 ⭐)'); } }
  if (e.tipo === 'candidato'){ if (k === 0){ S.estrellas[e.dep]++; avisar(`🌟 ${e.nombre} ya trabaja en ${D.n}`); } }
  if (e.tipo === 'mes'){ S.premio = 2; S.st.mes = 1; avisar(`🏅 ${e.nombres[k]} es el empleado del mes. ¡Todos más felices!`); fiesta(60); }
  if (e.tipo === 'idea'){ if (k === 0){ if (Math.random() < 0.7){ const v = Math.max(20, ritmo(e.dep) * D.precio * 60); ganar(v); avisar(`💡 ¡Buena idea! +${fmt(v)} monedas`); fiesta(40); } else avisar('🤷 La idea no funcionó'); } }
  S.st.eventos++; S.evento = null; tEvento = 40 + Math.random() * 50; $('capa').style.display = 'none';
}
function abrirEvento(){
  const e = S.evento; if (!e) return; const tx = textoEvento(e);
  capa(`<div style="font-size:50px">${tx.ico}</div><h2>${e.tipo === 'mes' ? 'Empleado del mes' : PISOS[DEP[e.dep].p].n}</h2><p><b>${tx.t}</b></p><p class="nota">${tx.s}</p>
    ${tx.op.map((o, k) => `<button class="ok" data-decidir="${k}" style="${k ? 'background:linear-gradient(180deg,#f3e3cc,#e3cdb0);color:var(--texto)' : ''}" ${k === 0 && o[2] && S.bct < o[2] ? 'disabled' : ''}>${o[0]}<br><small style="font-size:12px;font-weight:600">${o[1]}</small></button>`).join('')}`);
}
