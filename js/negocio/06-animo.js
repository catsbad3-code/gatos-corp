// Gatos Corp · Ánimo de cada gato, su ficha y el día de pago
// cada gato tiene su propio ánimo: el de la empresa + su carácter + lo que hagas con él
const claveG = g => S.piso + '-' + g.k;
const caracter = g => (((g.k * 37 + S.piso * 13) % 9) - 4) * 0.05;
function humorGato(g){ if (g.cama) return 0.55; if (g.jefe) return Math.max(0.9, felicidad()); return Math.max(0.2, Math.min(1.5, felicidad() + caracter(g) + ((S.humor || {})[claveG(g)] || 0))); }
const caraHumor = h => h >= 1.1 ? '😺' : h < 0.8 ? '😿' : '😐';
function causas(){
  const c = [], f = felicidad(), g = Math.max(1, gatosTotal());
  if (S.dobleDias > 0) c.push([+1, '💰', '¡Nos pagaron doble!']);
  if (S.premio > 0) c.push([+1, '🏅', 'Hay empleado del mes']);
  if (S.animo > 0.04) c.push([+1, '🎉', 'Hoy pasó algo bonito']);
  if (descanso() >= g * 1.2) c.push([+1, '🛋️', 'Hay sitio para descansar']);
  if (S.horario === 'corta') c.push([+1, '🌴', 'La semana corta']);
  if (S.pausas === 'largas') c.push([+1, '☕', 'Las pausas largas']);
  if (S.deuda > 0) c.push([-1, '💸', 'No nos han pagado']);
  if (S.diaT >= ALM1 && S.hambre > 0.2) c.push([-1, '🍽️', 'Tengo hambre: no hubo comida para todos']);
  if (S.horario === 'extra') c.push([-1, '🕘', 'Demasiadas horas extra']);
  if (S.pausas === 'cortas') c.push([-1, '⏱️', 'Casi no descansamos']);
  if (descanso() < g) c.push([-1, '🛋️', 'No hay dónde descansar']);
  if (higiene() < 0.6) c.push([-1, '🧹', 'El edificio está sucio']);
  if (totalEnf() >= 2) c.push([-1, '🤒', 'Hay compañeros enfermos']);
  if (S.animo < -0.04) c.push([-1, '😾', 'Algo nos molestó hoy']);
  if (!c.length) c.push([f >= 1 ? 1 : 0, '😐', 'Todo normal']);
  return c;
}
function repartoAnimo(){ const f = felicidad(), n = gatosTotal(), cl = v => Math.max(0, Math.min(1, v)); const fel = Math.round(n * cl((f + 0.2 - 1.1) / 0.4)), tri = Math.round(n * cl((0.8 - (f - 0.2)) / 0.4)); return { fel, tri:Math.min(n - fel, tri), nor:Math.max(0, n - fel - tri) }; }
function rolGato(g){
  const id = PISOS[S.piso].id;
  if (g.jefe) return { n:'Tú, el jefe', id:null };
  if (g.cama) return { n:'Enfermo, descansando', id:null };
  if (g.alumno) return { n:'Alumno de ' + CLASES[g.alumno].n, id:null };
  if (g.maestro) return { n:'Maestro', id:'maestro' };
  if (g.cocina) return { n:'Cocinero', id:'coci' };
  if (id === 'sotano') return { n:'Limpiador', id:'limp' };
  if (id === 'oficina') return { n:'Trader', id:'escr' };
  if (id === 'cafe') return { n:'Almorzando o descansando', id:null };
  if (id === 'enfer') return { n:'Enfermera', id:'enfe' };
  if (id === 'juntas') return { n:'Analista', id:'cafe' };
  if (id === 'server') return { n:'Técnico de servidores', id:null };
  if (id === 'ejec') return { n:'Gestor de fondos', id:'ejec' };
  return { n:'Técnico', id:null };
}
const nombreGato = g => g.jefe ? 'Jefe' : g.nom ? g.nom : NOMBRES[(g.k * 5 + S.piso * 3) % NOMBRES.length];
let fichaG = null;
function fichaGato(g){
  fichaG = g; const h = humorGato(g), r = rolGato(g), cs = causas(), pc = h < 0.8 ? cs.filter(c => c[0] < 0) : cs.filter(c => c[0] >= 0), piensa = (pc[0] || cs[0])[2];
  const sal = r.id ? salarioEmp(r.id) : 0, fel = (S.felicitados || {})[claveG(g)];
  capa(`<canvas data-cara="${g.c}" style="width:64px;height:84px;display:block;margin:0 auto"></canvas><h2>${nombreGato(g)} ${caraHumor(h)}</h2><p style="margin:0">${r.n}${sal ? ` · cobra ${fmt(sal)}/día` : ''}</p>
    <div class="linea" style="display:block;margin:8px 0;text-align:left"><b>Ánimo ${Math.round(h * 100)}%</b>${barraPct(h / 1.4, h < 0.8 ? 'mal' : '')}<small style="display:block;color:var(--tenue);margin-top:4px">💭 «${g.cama ? 'Me siento mal… quiero curarme pronto' : g.jefe ? '¡Esta empresa va a ser enorme!' : piensa}»</small></div>
    ${g.jefe || g.cama ? '' : `<button class="ok" data-gato="fel" ${fel ? 'disabled' : ''}>💬 Felicitarlo${fel ? ' (ya hoy)' : ''}<br><small style="font-size:12px;font-weight:600">Gratis · +15% su ánimo</small></button>
    <button class="ok" data-gato="bono" ${S.bct >= sal + 10 ? '' : 'disabled'}>🎁 Bono personal · ${fmt(sal + 10)}<br><small style="font-size:12px;font-weight:600">+35% su ánimo</small></button>
    ${r.id && nv(r.id) > (r.id === 'escr' ? 0 : 1) ? `<button class="ok" data-gato="fuera" style="background:linear-gradient(180deg,#f3e3cc,#e3cdb0);color:var(--texto)">🚪 Despedirlo<br><small style="font-size:12px;font-weight:600">Ahorras su sueldo · los demás −5%</small></button>` : ''}`}
    <button data-cerrar style="padding:6px;color:var(--tenue)">Cerrar</button>`);
  document.querySelectorAll('#capaC [data-cara]').forEach(cv => caraCanvas(+cv.dataset.cara, cv));
}
function accionGato(a){
  const g = fichaG; if (!g) return; const k = claveG(g), r = rolGato(g); S.humor = S.humor || {}; S.felicitados = S.felicitados || {};
  if (a === 'fel'){ S.humor[k] = (S.humor[k] || 0) + 0.15; S.felicitados[k] = 1; S.animo += 0.01; g.boc = '♥'; g.bocT = 2; avisar(`💬 Felicitaste a ${nombreGato(g)}. ¡Está contento!`); }
  if (a === 'bono'){ const c = (r.id ? salarioEmp(r.id) : 0) + 10; if (S.bct < c) return; S.bct -= c; S.hoy.out += c; S.humor[k] = (S.humor[k] || 0) + 0.35; g.boc = '😺'; g.bocT = 2.5; avisar(`🎁 Bono para ${nombreGato(g)}: ¡muy feliz!`); }
  if (a === 'fuera' && r.id){ S.nv[r.id]--; S.animo -= 0.05; delete S.humor[k]; avisar(`🚪 Despediste a ${nombreGato(g)}. Los demás están preocupados`); $('capa').style.display = 'none'; armarGatos(); pintarVista(); return; }
  fichaGato(g);
}
// tocar un gato en la escena
C.addEventListener('click', e => {
  if (!G) return; const rc = C.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top; let mejor = null, dm = G.tw * 0.75;
  for (const g of gatos){ const [gx, gy] = P(g.i, g.j, g.estado === 'silla' ? (g.z || 0) : 0), d = Math.hypot(x - gx, y - (gy - G.tw * 0.55)); if (d < dm){ dm = d; mejor = g; } }
  if (mejor) fichaGato(mejor);
});
function abrirPago(){
  const P0 = S.pend; if (!P0) return; const t = totalCuentas(P0) + S.deuda, doble = t + P0.sal;
  capa(`<div style="font-size:50px">💰</div><h2>Día de pago</h2><p>Salarios ${fmt(P0.sal)} · otras cuentas ${fmt(totalCuentas(P0) - P0.sal)}${S.deuda ? ` · deuda ${fmt(S.deuda)}` : ''}</p>
    <button class="ok" data-pago="normal" ${S.bct >= t ? '' : 'disabled'}>Pagar normal · ${fmt(t)}<br><small style="font-size:12px;font-weight:600">Contentos: +5% hoy</small></button>
    <button class="ok" data-pago="doble" ${S.bct >= doble ? '' : 'disabled'} style="background:linear-gradient(180deg,#7fd88f,#3aa856)">💰 Pagar doble · ${fmt(doble)}<br><small style="font-size:12px;font-weight:600">¡Muy felices! +15% hoy y +12% durante 2 días</small></button>
    <button class="ok" data-pago="tarde" style="background:linear-gradient(180deg,#f3e3cc,#e3cdb0);color:var(--texto)">Pagar mañana<br><small style="font-size:12px;font-weight:600">Se quedan sin cobrar: tristes y −2 ⭐</small></button>`);
}
function pagar(tipo){
  const P0 = S.pend; if (!P0) return; $('capa').style.display = 'none';
  if (tipo === 'normal') pagarNomina(true);
  if (tipo === 'doble'){ const extra = P0.sal; pagarNomina(true); if (S.bct >= extra){ S.bct -= extra; S.hoy.out += extra; S.animo += 0.1; S.dobleDias = 2; S.st.dobles = (S.st.dobles || 0) + 1; fiesta(120); avisar('💰 ¡Pago doble! Los gatos saltan de alegría'); } }
  if (tipo === 'tarde'){ S.pend = null; S.deuda += totalCuentas(P0); S.impagos++; S.animo -= 0.1; cambiarRep(-2); avisar('😿 Hoy nadie cobró. Los gatos están tristes'); }
  pintarVista();
}
