// Gatos Corp · Dibujar el piso en cada fotograma
// ---------- dibujar el piso ----------
let reloj = 0, flotan = [], vuelan = [], chispas = [];
const nombrePiso = p => PISOS[p].id === 'oficina' ? ['Mi cuarto', 'Oficina pequeña', 'Oficina', 'Sala de trading'][Math.min(3, nv('amp'))] : PISOS[p].n;
const depPiso = () => Object.keys(DEP).find(d => DEP[d].p === S.piso);
function burbuja(fel){ const d = depPiso(); if (d && !activosDe(d).length) return azar(['💤', '?', '💤']); if (fel < 0.75 && Math.random() < 0.5) return '💢'; return azar(['$', '$', '♪', '!', '♥', '☕']); }
function dibujar(){
  const p = S.piso, cerrado = !abierto(p);
  const k = claveFondo(p, cerrado); if (k !== fondoK || !fondo){ fondoK = k; hornear(p, cerrado); }
  X.setTransform(G.d, 0, 0, G.d, 0, 0);
  X.drawImage(fondo, 0, 0, G.W, G.H);
  if (cerrado) return;
  X.textBaseline = 'alphabetic';
  if (PISOS[p].id === 'oficina' && S.mk && nv('amp') >= 2) teleBolsa();
  const L = cosasDelPiso(p); L.sort((a, b) => a.d - b.d).forEach(o => o.f());
  if (PISOS[p].id === 'azotea') baranda();
  if (p <= 1 && !(p === 1 && nivelCasa() < 6 && Math.sin(reloj * 9) * Math.sin(reloj * 1.3) > 0.72)){ const [x, y] = P(0.2, 0.2, G.V * 2.6), [x2, y2] = P(0.2, 0.2, G.V * 2.0); X.strokeStyle = LINEA; X.lineWidth = 1.5; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); const gl = X.createRadialGradient(x2, y2 + 6, 2, x2, y2 + 6, 40); gl.addColorStop(0, '#fff3b0cc'); gl.addColorStop(1, '#fff3b000'); X.fillStyle = gl; X.beginPath(); X.arc(x2, y2 + 6, 40, 0, 7); X.fill(); X.fillStyle = '#fff3b0'; X.strokeStyle = LINEA; X.beginPath(); X.arc(x2, y2 + 6, 5, 0, 7); X.fill(); X.stroke(); }
  const ev = S.evento && DEP[S.evento.dep].p === p ? gatos[0] : null;
  for (const g of gatos){ const b = g === ev ? (Math.floor(reloj * 3) % 2 ? '!' : '🔔') : g.boc; if (b) bocadillo(g.i, g.j, b, g.cama ? -G.tw * 0.35 : g.estado === 'silla' ? (g.z || 0) : 0); }
  X.textAlign = 'center'; X.font = '700 16px Fredoka,sans-serif';
  flotan = flotan.filter(t => { t.v -= 1 / 60; const yy = t.y - (1.3 - t.v) * 34; X.globalAlpha = Math.max(0, Math.min(1, t.v * 2)); X.lineWidth = 3; X.strokeStyle = '#fff'; X.strokeText(t.t, t.x, yy); X.fillStyle = '#2f9a4d'; X.fillText(t.t, t.x, yy); X.globalAlpha = 1; return t.v > 0; });
}
