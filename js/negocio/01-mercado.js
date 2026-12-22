// Gatos Corp · Mercado: ATUN, OVI y MIAU
// ---------- mercado: el jefe opera con el dinero de la empresa ----------
const ACTIVOS = { ATUN:{ n:'Atún Global', ico:'🐟', vol:0.012, p0:100 }, OVI:{ n:'Ovillo Corp', ico:'🧶', vol:0.02, p0:50 }, MIAU:{ n:'Miau Coin', ico:'🪙', vol:0.035, p0:10 } };
const acierto = () => nvEff('cafe') ? Math.min(0.9, 0.55 + 0.05 * nvEff('cafe')) : 0;
function iniciarMercado(){
  if (!S.mk) S.mk = {};
  Object.keys(ACTIVOS).forEach(a => { if (!S.mk[a]){ const A = ACTIVOS[a]; S.mk[a] = { p:A.p0, h:[], tend:0, tt:5 }; for (let k = 0; k < 80; k++) pasoMercado(a, 1); } });
  if (!S.mkSel) S.mkSel = 'ATUN'; if (!S.mkPct) S.mkPct = 0.25;
}
function pasoMercado(a, dt){
  const m = S.mk[a], A = ACTIVOS[a];
  m.tt -= dt; if (m.tt <= 0){ m.tend = [-1, 0, 1][Math.floor(Math.random() * 3)]; m.tt = 15 + Math.random() * 25; const ac = acierto(); m.pron = ac ? (Math.random() < ac ? m.tend : [-1, 0, 1].filter(t => t !== m.tend)[Math.floor(Math.random() * 2)]) : null; }
  const g = (Math.random() + Math.random() + Math.random() - 1.5) * 2;
  m.p = Math.max(A.p0 * 0.2, Math.min(A.p0 * 5, m.p * Math.exp(A.vol * (m.tend * 0.35 + g) * Math.sqrt(dt) * (dt >= 1 ? 1 : 1))));
  m.h.push(m.p); if (m.h.length > 80) m.h.shift();
}
const limiteOp = () => Math.round((120 + 100 * nvEff('escr')) * (1 + 0.25 * nv('compu')) * 2 ** S.rem.oficina * (1 + 0.5 * nvEff('cafe')) * (1 + 0.1 * S.acc));
const enJuego = () => Object.values(S.pos).reduce((a, x) => a + x.cost, 0);
const gananciaPos = (a, x) => x.lado * (S.mk[a].p - x.p0) / x.p0 * x.cost * x.apal;
function abrirPos(a, lado){
  if (S.pos[a]) return avisar('Ya tienes una operación abierta con ' + ACTIVOS[a].n);
  const lib = limiteOp() - enJuego(), c = Math.floor(Math.min(S.bct * S.mkPct, lib));
  if (c < 5) return avisar(lib < 5 ? `📊 Llegaste al límite de ${fmt(limiteOp())}. Contrata traders o compra pantallas` : 'No tienes saldo suficiente');
  S.bct -= c; S.pos[a] = { lado, cost:c, p0:S.mk[a].p, apal:2 };
  S.st.ops++; avisar(`${lado > 0 ? '🟢 Compraste' : '🔴 Vendiste'} ${ACTIVOS[a].n} con ${fmt(c)} monedas`); pintarVista();
}
function cerrarPos(a, solo){
  const x = S.pos[a]; if (!x) return; const g = gananciaPos(a, x), vuelve = Math.max(0, x.cost + g); delete S.pos[a];
  S.bct += vuelve; if (g > 0){ S.total += g; S.hoy.in += g; S.ganImp += g; } else S.hoy.out += -g; S.st.mejorOp = Math.max(S.st.mejorOp, g);
  avisar(`${solo ? '⛔ Cierre automático: ' : ''}${g >= 0 ? '📈 Ganaste' : '📉 Perdiste'} ${fmt(Math.abs(g))} monedas con ${ACTIVOS[a].n}`); if (g > 0) fiesta(20); pintarVista();
}
function mercado(dt){
  mercado.t = (mercado.t || 0) + dt; if (mercado.t < 1) return; mercado.t -= 1;
  Object.keys(ACTIVOS).forEach(a => { pasoMercado(a, 1); const m = S.mk[a], ac = acierto(); if (ac && (m.pron === undefined || m.pron === null)) m.pron = Math.random() < ac ? m.tend : [-1, 0, 1].filter(t => t !== m.tend)[Math.floor(Math.random() * 2)]; if (!ac) m.pron = null; });
  Object.keys(S.pos).forEach(a => { if (gananciaPos(a, S.pos[a]) <= -0.9 * S.pos[a].cost) cerrarPos(a, true); });
}
function lineaSvg(h, w, alto, col){ const mn = Math.min(...h), mx = Math.max(...h), r = mx - mn || 1; return `<svg width="${w}" height="${alto}" viewBox="0 0 ${w} ${alto}" style="display:block"><polyline fill="none" stroke="${col}" stroke-width="1.8" points="${h.map((v, k) => `${(k / (h.length - 1) * w).toFixed(1)},${(alto - 2 - (v - mn) / r * (alto - 4)).toFixed(1)}`).join(' ')}"/></svg>`; }
const cambio = a => { const h = S.mk[a].h; return (h[h.length - 1] / h[Math.max(0, h.length - 31)] - 1) * 100; };
const flecha = t => t > 0 ? '📈 Sube' : t < 0 ? '📉 Baja' : '➡️ Quieto';
// la tele de la sala de trading
function teleBolsa(){
  const h = S.mk.ATUN.h, V = G.V, mn = Math.min(...h), mx = Math.max(...h), r = mx - mn || 1, sube = h[h.length - 1] >= h[0];
  X.strokeStyle = sube ? '#2fd36a' : '#ff6b6b'; X.lineWidth = 1.6; X.beginPath();
  h.forEach((v, k) => { const [x, y] = Q(0, 3.3 - k / (h.length - 1) * 2.2, V * (1.05 + (v - mn) / r * 0.8)); k ? X.lineTo(x, y) : X.moveTo(x, y); }); X.stroke();
  const [x, y] = Q(0, 3.3, V * 1.88); X.save(); X.translate(x, y); X.transform(1, -0.5, 0, 1, 0, 0); X.font = `700 ${Math.round(G.tw * 0.16)}px Fredoka,sans-serif`; X.fillStyle = '#fff'; X.textAlign = 'left'; X.fillText(`🐟 ATUN ${S.mk.ATUN.p.toFixed(1)}`, 0, 0); X.restore();
}
