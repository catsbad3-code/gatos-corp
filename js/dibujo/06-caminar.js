// Gatos Corp · Rejilla y rutas: los gatos rodean los muebles
// ---------- rejilla: los gatos caminan rodeando los muebles ----------
const RES = 4; let NC = N * RES;
let rejilla = new Uint8Array(NC * NC), rejK = '';
function revisarRejilla(p, HU){
  const k = p + '|' + HU.map(r => r.map(v => v.toFixed(2)).join(',')).join(';'); if (k === rejK) return; rejK = k;
  rejilla = new Uint8Array(NC * NC); const m = 0.3;
  for (let a = 0; a < NC; a++) for (let b = 0; b < NC; b++){ const ci = (a + 0.5) / RES, cj = (b + 0.5) / RES;
    if (ci < 0.45 || cj < 0.6 || ci > N - 0.35 || cj > N - 0.35) rejilla[a * NC + b] = 1;
    for (const [i, j, si, sj] of HU) if (ci > i - m && ci < i + si + m && cj > j - m && cj < j + sj + m){ rejilla[a * NC + b] = 1; break; } }
  for (const g of gatos) if (!g.sentado) g.ruta = null;
}
const libre = (a, b) => a >= 0 && b >= 0 && a < NC && b < NC && !rejilla[a * NC + b];
const celda = v => Math.max(0, Math.min(NC - 1, Math.floor(v * RES)));
function celdaLibreCerca(a, b){ if (libre(a, b)) return [a, b]; for (let r = 1; r < NC; r++) for (let da = -r; da <= r; da++) for (let db = -r; db <= r; db++){ if (Math.max(Math.abs(da), Math.abs(db)) !== r) continue; if (libre(a + da, b + db)) return [a + da, b + db]; } return [a, b]; }
function buscarRuta(a0, b0, a1, b1){
  const prev = new Int32Array(NC * NC).fill(-1), cola = [a0 * NC + b0]; prev[a0 * NC + b0] = a0 * NC + b0; const fin = a1 * NC + b1;
  for (let q = 0; q < cola.length; q++){ const c = cola[q]; if (c === fin) break; const a = Math.floor(c / NC), b = c % NC;
    for (const [da, db] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]){ const na = a + da, nb = b + db; if (!libre(na, nb)) continue; if (da && db && (!libre(a + da, b) || !libre(a, b + db))) continue; const n = na * NC + nb; if (prev[n] < 0){ prev[n] = c; cola.push(n); } } }
  if (prev[fin] < 0) return null;
  const ruta = []; for (let c = fin; c !== a0 * NC + b0; c = prev[c]) ruta.push([(Math.floor(c / NC) + 0.5) / RES, (c % NC + 0.5) / RES]);
  ruta.reverse();
  const lim = []; for (let k = 0; k < ruta.length; k++){ if (k > 0 && k < ruta.length - 1){ const [a, b] = ruta[k - 1], [c, d] = ruta[k], [e, f] = ruta[k + 1]; if (Math.abs((c - a) * (f - d) - (d - b) * (e - c)) < 1e-6) continue; } lim.push(ruta[k]); }
  return lim;
}
function rutaA(g, a, b){ const r = buscarRuta(celda(g.i), celda(g.j), a, b); g.ruta = r && r.length ? r : null; return !!g.ruta; }
// camina por su ruta; devuelve true cuando llegó
function andar(g, dt){
  if (!g.ruta || !g.ruta.length){ g.ruta = null; return true; }
  const [ti, tj] = g.ruta[0], di = ti - g.i, dj = tj - g.j, l = Math.hypot(di, dj), v = 1.3 * dt * Math.max(0.6, Math.min(1.2, g.hm || 1));
  g.ti = di / (l || 1); g.tj = dj / (l || 1);
  if (l <= v){ g.i = ti; g.j = tj; g.ruta.shift(); } else { g.i += g.ti * v; g.j += g.tj * v; }
  return false;
}
function moverGatos(dt){
  const fel = felicidad(); let fuera = gatos.filter(g => g.sentado && g.estado !== 'silla').length;
  gatos.forEach(g => {
    if (g.maestro && !g.boc && S.alumnos.length && Math.random() < dt * 0.25){ g.boc = ['📖', '✏️', '💡'][Math.floor(Math.random() * 3)]; g.bocT = 2; }
    g.hm = humorGato(g);
    g.bocT -= dt; if (g.bocT <= 0){ g.boc = null; if (Math.random() < dt * 0.22){ const h = humorGato(g); g.boc = Math.random() < 0.4 && !g.cama ? caraHumor(h) : burbuja(h); g.bocT = 1.6; } }
    if (g.sentado){
      if (g.estado === 'silla'){ if (g.cama){ if (!g.boc && Math.random() < dt * 0.3){ g.boc = ['🤒', '🤧', '💤'][Math.floor(Math.random() * 3)]; g.bocT = 2; } return; } g.tDesc -= dt; if (g.tDesc <= 0 && fuera < 2 && g.si !== undefined){
          // se levanta: sale al hueco libre junto a su silla y va a dar una vuelta
          const [a, b] = celdaLibreCerca(celda(g.si), celda(g.sj)); g.i = (a + 0.5) / RES; g.j = (b + 0.5) / RES; g.z = 0;
          for (let t = 0; t < 10 && !g.ruta; t++){ const [c, d] = celdaLibreCerca(Math.floor(Math.random() * NC), Math.floor(Math.random() * NC)); rutaA(g, c, d); }
          if (g.ruta){ g.estado = 'paseo'; g.espera = 0; fuera++; } else g.tDesc = 5;
        } return; }
      if (g.estado === 'ir'){ if (g.si === undefined) return; const [a, b] = celdaLibreCerca(celda(g.si), celda(g.sj)); rutaA(g, a, b); g.estado = 'vuelve'; return; }
      if (g.estado === 'paseo'){ if (g.espera > 0){ g.espera -= dt; if (g.espera <= 0){ const [a, b] = celdaLibreCerca(celda(g.si), celda(g.sj)); rutaA(g, a, b); g.estado = 'vuelve'; } return; } if (andar(g, dt)){ g.espera = 2 + Math.random() * 3; g.boc = ['☕', '♪', '💧'][Math.floor(Math.random() * 3)]; g.bocT = 1.5; } return; }
      if (g.estado === 'vuelve'){ if (andar(g, dt)){ g.estado = 'silla'; g.tDesc = 12 + Math.random() * 25; } return; }
    }
    const ca = celda(g.i), cb = celda(g.j);
    if (!libre(ca, cb)){ const [a, b] = celdaLibreCerca(ca, cb); g.i = (a + 0.5) / RES; g.j = (b + 0.5) / RES; g.ruta = null; }
    if (g.espera > 0){ g.espera -= dt; if (g.espera <= 0){
      for (let t = 0; t < 12 && !g.ruta; t++){ const [a, b] = g.maestro ? celdaLibreCerca(Math.floor((1.2 + Math.random() * 4) * K * RES), Math.floor((1.0 + Math.random() * 1.2) * RES)) : g.cocina ? celdaLibreCerca(Math.floor((0.5 + Math.random() * 4.5) * K * RES), Math.floor((1.3 + Math.random() * 1.0) * RES)) : celdaLibreCerca(Math.floor(Math.random() * NC), Math.floor(Math.random() * NC)); rutaA(g, a, b); }
      if (!g.ruta) g.espera = 1;
    } return; }
    if (andar(g, dt)){ g.espera = 1 + Math.random() * 2.5; if (g.cocina && Math.random() < 0.5){ g.boc = ['🍳', '🥘', '🐟'][Math.floor(Math.random() * 3)]; g.bocT = 1.5; } else if (g.c === GATO.enfermera && PISOS[S.piso].id === 'enfer' && Math.random() < 0.5){ g.boc = '💊'; g.bocT = 1.5; } }
  });
}
