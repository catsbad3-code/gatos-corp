// Gatos Corp · Fondo, paredes y fachada de cada piso
// ---------- cómo se ve cada piso ----------
const ESTILO = {
  sotano: { paredI:'#e3cfae', paredD:'#efdcbc', suelo:['#b9a68a', '#c2af93'], borde:'#9a8568' },
  oficina:{ paredI:'#9fd3c2', paredD:'#b5e2d3', suelo:['#4f9f9a', '#5aaba5'], borde:'#3b7c78' },
  escuela:{ paredI:'#bcd9ef', paredD:'#cfe5f6', suelo:['#e6bd84', '#dcb075'], borde:'#b98a50', tablas:true },
  cafe:   { paredI:'#f6e3b4', paredD:'#fbeec8', suelo:['#f4f1ea', '#e3ddd2'], borde:'#c9a77a' },
  enfer:  { paredI:'#d4ecf7', paredD:'#e4f3fa', suelo:['#f2f6f8', '#e2eaee'], borde:'#8fb4c6' },
  juntas: { paredI:'#f2cf6a', paredD:'#f8dc86', suelo:['#f0c27a', '#e7b569'], borde:'#c99350', tablas:true },
  server: { paredI:'#41507a', paredD:'#4f5f8c', suelo:['#8a94a6', '#7f899b'], borde:'#5c6578' },
  ejec:   { paredI:'#f09866', paredD:'#f7ac7d', suelo:['#a65a33', '#b2663d'], borde:'#7d4024', tablas:true },
  azotea: { paredI:null, paredD:null, suelo:['#c9c6c0', '#d3d0ca'], borde:'#9a958d' },
};
// paredes y suelos nuevos al remodelar (estilo 2 y 3)
const ESTILO2 = {
  sotano: { paredI:'#d9e6ee', paredD:'#e6f0f5', suelo:['#5aaba5', '#4f9f9a'] },
  oficina:{ paredI:'#cfe3f5', paredD:'#dcecf9', suelo:['#e9e2d6', '#ddd4c5'] },
  escuela:{ paredI:'#d5ead0', paredD:'#e2f2de', suelo:['#c98f5a', '#bc8350'] },
  cafe:   { paredI:'#f5d6dc', paredD:'#fae3e7', suelo:['#e8c49a', '#dcb586'] },
  enfer:  { paredI:'#cfe9e4', paredD:'#def3ef', suelo:['#dfeff7', '#cfe3ee'] },
  juntas: { paredI:'#e6d6f5', paredD:'#efe3fa', suelo:['#c98f5a', '#bc8350'] },
  server: { paredI:'#26304d', paredD:'#2f3a5c', suelo:['#b8c3d6', '#aab6cb'] },
  ejec:   { paredI:'#4b3a5e', paredD:'#5a476f', suelo:['#2f2a3a', '#3a3447'] },
  azotea: { suelo:['#9fd39a', '#8fc78a'] },
};
const limpieza = () => (nv('escoba') + nvEff('limp') + 2 * nv('trapo')) * 2 ** S.rem.sotano;
let fondo = null, fondoK = '';
function claveFondo(p, cerrado){ const id = PISOS[p].id; return [p, N, cerrado, S.rem[id], id === 'oficina' ? nv('arreglo') + '|' + nv('amp') : '', G.W, G.H, id === 'sotano' ? Math.min(N * N, nv('limp') * 8) + '|' + Math.min(25, limpieza()) : '', id === 'juntas' ? Math.min(1, nv('proy')) : '', id === 'server' ? Math.min(3, nv('frio')) : '', id === 'ejec' ? Math.min(2, Math.floor(nv('trofeo') / 3)) : ''].join('|'); }
function hornear(p, cerrado){
  fondo = document.createElement('canvas'); fondo.width = C.width; fondo.height = C.height;
  const c = fondo.getContext('2d'); c.setTransform(G.d, 0, 0, G.d, 0, 0); X = c;
  const { W, H, V } = G, id = PISOS[p].id, rem = S.rem[id], casa = id === 'oficina' ? nivelCasa() : 6, E = casa < 5 ? Object.assign({}, ESTILO.oficina, casa < 4 ? { paredI:'#b3a387', paredD:'#c4b596' } : {}, { suelo:['#96795a', '#a38563'], borde:'#6e553c', tablas:true }) : rem >= 2 ? Object.assign({}, ESTILO[id], ESTILO2[id], { tablas:ESTILO[id].tablas && id !== 'sotano' }) : ESTILO[id];
  const cielo = c.createLinearGradient(0, 0, 0, H); cielo.addColorStop(0, '#bfe0f0'); cielo.addColorStop(1, '#e8f4f8'); c.fillStyle = cielo; c.fillRect(0, 0, W, H);
  let sem = 11 + p; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 9; k++){ const w = W * (0.12 + rnd() * 0.12), x = rnd() * W - w / 2, h = H * (0.25 + rnd() * 0.35), y = H * 0.62 - h;
    c.fillStyle = k % 2 ? '#e6edf1' : '#dbe5ea'; c.strokeStyle = '#b8c6cf'; c.lineWidth = 1.2; c.fillRect(x, y, w, h + H); c.strokeRect(x, y, w, h + H);
    c.fillStyle = '#c3d3dc'; for (let yy = y + 10; yy < H * 0.62; yy += 16) for (let xx = x + 7; xx < x + w - 10; xx += 14) c.fillRect(xx, yy, 7, 9); }
  // la fachada de debajo (el edificio sigue hacia abajo)
  const T = V * 0.28, F = V * 1.3;
  poli([P(0, N, -T - F), P(N, N, -T - F), P(N, N, -T), P(0, N, -T)], p === 0 ? '#bdb2a3' : '#e9dcc9');
  poli([P(N, 0, -T - F), P(N, N, -T - F), P(N, N, -T), P(N, 0, -T)], p === 0 ? '#cfc4b5' : '#f3e8d7');
  if (p > 0) for (let k = 0; k < Math.floor((N - 0.6) / 1.9); k++){ const a = 0.6 + k * 1.9; if (p !== 1 || a > 0.6 + letreroAncho()) poli([P(a, N, -T - F * 0.8), P(a + 1.2, N, -T - F * 0.8), P(a + 1.2, N, -T - F * 0.25), P(a, N, -T - F * 0.25)], '#a9d3e6'); poli([P(N, a, -T - F * 0.8), P(N, a + 1.2, -T - F * 0.8), P(N, a + 1.2, -T - F * 0.25), P(N, a, -T - F * 0.25)], '#b9dcec'); }
  else poli([P(N, 5.6, -T - F), P(N, 7.2, -T - F), P(N, 7.2, -T - F * 0.25), P(N, 5.6, -T - F * 0.25)], '#8a8f96');
  if (p === 1){   // letrero: de cartón al principio y de verdad cuando la casa está arreglada
    const [x, y] = P(0.5, N, -T - F * 0.2), w = G.hw * letreroAncho(), h = F * 0.46, viejo = casa < 6; c.save(); c.translate(x, y); c.transform(1, 0.5, 0, 1, 0, 0); if (viejo) c.rotate(0.03);
    c.fillStyle = viejo ? '#d2a76c' : '#fffaf0'; c.strokeStyle = LINEA; c.lineWidth = 1.5; c.fillRect(0, 0, w, h); c.strokeRect(0, 0, w, h);
    if (viejo){ c.fillStyle = '#f3e9c8cc'; [[-4, -3], [w - 10, -3]].forEach(([a, b]) => c.fillRect(a, b, 14, 7)); }
    c.fillStyle = LINEA; c.textAlign = 'center'; c.textBaseline = 'middle'; let t = Math.round(F * 0.32); do { c.font = `700 ${t}px Fredoka,sans-serif`; } while (c.measureText('GATOS CORP').width > w * 0.84 && --t > 5);
    c.fillText('GATOS CORP', w / 2, h * 0.54); c.restore(); }
  poli([P(0, N, -T), P(N, N, -T), P(N, N, 0), P(0, N, 0)], E.borde);
  poli([P(N, 0, -T), P(N, N, -T), P(N, N, 0), P(N, 0, 0)], E.borde);
  const WH = V * 2.6;
  if (E.paredI){
    poli([P(0, 0), P(0, N), P(0, N, WH), P(0, 0, WH)], cerrado ? '#d8d2ca' : E.paredI);
    poli([P(0, 0), P(N, 0), P(N, 0, WH), P(0, 0, WH)], cerrado ? '#e4dfd8' : E.paredD);
    if (rem >= 2 && !cerrado){ const z = V * 0.45, cz = '#00000022'; poli([P(0, 0), P(0, N), P(0, N, z), P(0, 0, z)], cz, false); poli([P(0, 0), P(N, 0), P(N, 0, z), P(0, 0, z)], cz, false); }
    poli([P(0, 0, WH), P(N, 0, WH), P(N, -0.25, WH), P(-0.25, -0.25, WH), P(-0.25, N, WH), P(0, N, WH)], rem >= 3 && !cerrado ? '#f2c14e' : '#fff5e6');
  }
  const lim = id === 'sotano' ? Math.min(N * N, nv('limp') * 8) : N * N;
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++){
    let col = E.suelo[(i + j) % 2];
    if (E.tablas) col = E.suelo[(i + (j >> 1)) % 2];
    if (id === 'sotano'){ const orden = (N - 1 - i) + (N - 1 - j) * N; if (orden < lim) col = (i + j) % 2 ? '#5aaba5' : '#4f9f9a'; }
    if (cerrado) col = (i + j) % 2 ? '#d3cdc4' : '#ccc6bc';
    c.beginPath(); const a = P(i, j), b = P(i + 1, j), d = P(i + 1, j + 1), e = P(i, j + 1); c.moveTo(...a); c.lineTo(...b); c.lineTo(...d); c.lineTo(...e); c.closePath(); c.fillStyle = col; c.fill(); c.strokeStyle = '#00000018'; c.lineWidth = 1; c.stroke();
  }
  poli([P(0, 0), P(N, 0), P(N, N), P(0, N)], null);
  if (!cerrado && rem >= 1 && id !== 'azotea'){   // alfombra
    const col = { sotano:'#e9c46a', oficina:'#7aa6d6', escuela:'#f2c14e', cafe:'#f29bb0', enfer:'#8fd3c7', juntas:'#b48ad6', server:'#5ac8e6', ejec:'#c0392b' }[id];
    poli([Q(2.2, 5.6, 1), Q(5.8, 5.6, 1), Q(5.8, 7.6, 1), Q(2.2, 7.6, 1)], col); poli([Q(2.5, 5.85, 1.5), Q(5.5, 5.85, 1.5), Q(5.5, 7.35, 1.5), Q(2.5, 7.35, 1.5)], null);
  }
  if (!cerrado && rem >= 1 && id === 'azotea'){ poli([Q(5.2, 4.6, 1), Q(7.6, 4.6, 1), Q(7.6, 7.0, 1), Q(5.2, 7.0, 1)], '#5ab36a'); }
  if (!cerrado && id === 'oficina' && casa < 6) ruina(casa, c); else if (!cerrado && !rem && p > 1 && id !== 'azotea') desgaste(c);
  if (!cerrado) decorarParedes(id, c);
  if (!cerrado && rem >= 1 && ESTILO[id].paredI){   // cuadros en las paredes
    [[0.4, 1.0], [7.0, 7.6]].forEach(([a, b], k) => { enParedI(N - 1.6 + k * 0, N - 0.6, V * 1.1, V * 1.9, '#fff8e8'); });
    enParedI(N - 1.45, N - 0.75, V * 1.25, V * 1.75, ['#f29bb0', '#7aa6d6', '#f7a08a', '#e9c46a', '#e0566a', '#6abf7a', '#b48ad6', '#f2c14e', '#5ac8e6'][PISOS.findIndex(x => x.id === id)]);
  }
  if (!cerrado && rem >= 3 && ESTILO[id].paredI){   // letrero dorado
    const [x, y] = Q(3.2, 0, V * 2.25); c.save(); c.translate(x, y); c.transform(1, -0.5, 0, 1, 0, 0); c.font = `700 ${Math.round(V * 0.4)}px Fredoka,sans-serif`; c.textAlign = 'center'; c.fillStyle = '#f2c14e'; c.strokeStyle = LINEA; c.lineWidth = 3; c.strokeText('★ GATOS CORP ★', 0, 0); c.fillText('★ GATOS CORP ★', 0, 0); c.restore();
  }
  X = XM;
}
// cuadro con dibujo; punto(u, v) da un lugar dentro del cuadro (u de lado a lado, v de abajo hacia arriba)
function cuadro(lado, a, b, z0, z1, tipo){
  const punto = (u, v) => { const t = (a + (b - a) * u) * K, z = z0 + (z1 - z0) * v; return lado === 'I' ? P(0, t, z) : P(t, 0, z); };
  const zona = (u0, u1, v0, v1, col, borde) => poli([punto(u0, v0), punto(u1, v0), punto(u1, v1), punto(u0, v1)], col, !!borde);
  const linea = (pts, col, g = 2) => { X.strokeStyle = col; X.lineWidth = g; X.lineJoin = 'round'; X.beginPath(); pts.forEach((q, k) => k ? X.lineTo(...punto(...q)) : X.moveTo(...punto(...q))); X.stroke(); };
  zona(0, 1, 0, 1, '#c48a50', true); zona(0.06, 0.94, 0.09, 0.91, tipo === 'gato' ? '#f7d774' : tipo === 'pez' ? '#bfe6f5' : '#fffdf6');
  if (tipo === 'barras'){ [0.3, 0.45, 0.38, 0.62, 0.74].forEach((h, k) => zona(0.14 + k * 0.15, 0.25 + k * 0.15, 0.17, h, ['#5a9ad6', '#f2c14e', '#e06a5a', '#6abf7a', '#b48ad6'][k])); linea([[0.18, 0.45], [0.35, 0.6], [0.5, 0.52], [0.65, 0.74], [0.82, 0.84]], '#d04a5e'); }
  if (tipo === 'lista') for (let k = 0; k < 4; k++){ zona(0.14, 0.22, 0.7 - k * 0.17, 0.8 - k * 0.17, ['#6abf7a', '#6abf7a', '#f2c14e', '#e06a5a'][k]); linea([[0.3, 0.75 - k * 0.17], [0.85 - (k % 2) * 0.15, 0.75 - k * 0.17]], '#9aa7b0'); }
  if (tipo === 'gato'){ poli([[0.26, 0.2], [0.2, 0.45], [0.24, 0.85], [0.4, 0.68], [0.6, 0.68], [0.76, 0.85], [0.8, 0.45], [0.74, 0.2]].map(q => punto(...q)), '#d8394a'); [[0.38, 0.45], [0.62, 0.45]].forEach(([u, v]) => { const [x, y] = punto(u, v), r = G.V * 0.09; X.fillStyle = '#fff3dc'; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); linea([[u - 0.05, v], [u + 0.05, v]], '#222', 1.2); linea([[u, v - 0.09], [u, v + 0.09]], '#222', 1.2); }); }
  if (tipo === 'pez') poli([[0.16, 0.5], [0.35, 0.72], [0.6, 0.6], [0.82, 0.78], [0.78, 0.5], [0.82, 0.24], [0.6, 0.4], [0.35, 0.28]].map(q => punto(...q)), '#ff9a5a');
}
// ---------- la casa en ruinas del principio: se arregla con la mejora «Arreglar» ----------
const nivelCasa = () => S.rem.oficina >= 2 ? 6 : nv('arreglo');
const letreroAncho = () => Math.min(4.2, N - 0.8);
// punto de una pared: t a lo largo (de 0 a 8) y z hacia arriba (de 0 a 2.6)
const enPared = lado => (t, z) => lado === 'I' ? Q(0, t, G.V * z) : Q(t, 0, G.V * z);
const raya = (pts, col, g = 1.4) => { X.strokeStyle = col; X.lineWidth = g; X.lineJoin = X.lineCap = 'round'; X.beginPath(); pts.forEach((q, k) => k ? X.lineTo(...q) : X.moveTo(...q)); X.stroke(); };
function grieta(q, t, z, s = 1){ const col = '#6b563f'; raya([[0, 0], [0.18, -0.2], [0.1, -0.42], [0.34, -0.62], [0.28, -0.85]].map(([a, b]) => q(t + a * s, z + b * s)), col, 1.6); raya([[0.1, -0.42], [-0.12, -0.55]].map(([a, b]) => q(t + a * s, z + b * s)), col, 1.1); raya([[0.18, -0.2], [0.42, -0.26]].map(([a, b]) => q(t + a * s, z + b * s)), col, 1.1); }
// trozo de pared sin yeso, con los ladrillos a la vista
function ladrillos(lado, t, z, w, h){
  const q = enPared(lado), F = [[0, 0.3], [0.12, 0.05], [0.4, 0.12], [0.62, 0], [0.95, 0.18], [1, 0.55], [0.86, 0.8], [0.9, 1], [0.5, 0.9], [0.2, 1], [0.08, 0.7]].map(([a, b]) => q(t + a * w, z + b * h));
  poli(F, '#c0714c'); X.save(); X.beginPath(); F.forEach((p, k) => k ? X.lineTo(...p) : X.moveTo(...p)); X.closePath(); X.clip();
  for (let r = 0; r * 0.17 < h; r++){ const y = z + r * 0.17; raya([q(t, y), q(t + w, y)], '#e8cfae', 1.3); for (let a = (r % 2) * 0.2; a < w; a += 0.4) raya([q(t + a, y), q(t + a, y + 0.17)], '#e8cfae', 1.3); }
  X.restore(); poli(F, null);
}
function ruina(n, c){
  const V = G.V, I = enPared('I'), D = enPared('D');
  if (n < 5){   // piso: manchas, tablas partidas y huecos
    [[3.4, 6.3, 0.75], [6.3, 3.0, 0.6], [1.7, 1.4, 0.5]].forEach(([a, b, r]) => { const [x, y] = Q(a, b); c.fillStyle = '#4a331f2e'; c.beginPath(); c.ellipse(x, y, G.tw * r * 0.8, G.tw * r * 0.4, 0, 0, 7); c.fill(); });
    HUECOS.forEach(([a, b]) => { poli([[0, 0.1], [0.5, 0], [0.7, 0.2], [1.1, 0.12], [1.05, 0.5], [0.75, 0.62], [0.4, 0.5], [0.05, 0.6]].map(([x, y]) => Q(a + x, b + y)), '#3a2819'); poli([Q(a + 0.15, b + 0.2), Q(a + 0.95, b + 0.3), Q(a + 0.95, b + 0.4), Q(a + 0.15, b + 0.32)], '#7a5b3c'); });
    [[4.6, 6.6], [6.8, 5.8], [2.2, 4.4], [5.3, 1.3]].forEach(([a, b]) => raya([Q(a, b), Q(a + 0.3, b + 0.12), Q(a + 0.5, b), Q(a + 0.9, b + 0.16)], '#5b4229', 1.4));
  }
  if (n < 4){   // paredes: humedad, ladrillos, papel despegado y grietas
    [['I', 1.3, 1.1], ['I', 5.6, 1.3], ['D', 2.6, 1.2], ['D', 6.9, 0.9]].forEach(([l, t, s]) => { const q = enPared(l); poli([q(t, 2.58), q(t + s, 2.58), q(t + s * 0.85, 1.9), q(t + s * 0.6, 2.1), q(t + s * 0.42, 1.45), q(t + s * 0.2, 2.0)], '#8d7a5688', false); });
    ladrillos('I', 3.3, 0.55, 1.5, 0.95); ladrillos('D', 0.5, 1.25, 1.35, 0.85); ladrillos('D', 7.0, 0.1, 0.9, 0.7);
    grieta(I, 2.4, 2.3, 1.2); grieta(I, 6.7, 1.7); grieta(D, 3.4, 2.4, 1.3); grieta(D, 2.2, 1.0, 0.8);
    poli([D(4.0, 2.58), D(4.45, 2.58), D(4.4, 1.7), D(4.15, 1.45), D(4.05, 1.75)], '#d9c9a4'); poli([D(4.05, 1.75), D(4.15, 1.45), D(4.4, 1.7), D(4.2, 1.85)], '#f0e4c4');
  }
  if (n < 2) [['I', 5.2], ['D', 1.7]].forEach(([l, t]) => { const q = enPared(l); poli([q(t, 2.68), q(t + 1.0, 2.68), q(t + 0.9, 2.35), q(t + 0.65, 2.42), q(t + 0.45, 2.12), q(t + 0.2, 2.36)], '#cbe5f2'); });   // techo roto
  [[I, 1], [D, 1]].forEach(([q]) => { for (let k = 1; k < 4; k++) raya([q(0, 2.58 - k * 0.22), q(k * 0.12, 2.58 - k * 0.12), q(k * 0.24, 2.58)], '#ffffffaa', 1); raya([q(0, 2.58), q(0.42, 2.1)], '#ffffffaa', 1); });   // telarañas
  // tendedero con ropa vieja
  raya([I(4.9, 2.3), I(6.2, 2.12), I(7.6, 2.3)], LINEA, 1.4);
  [[5.2, '#8fb0c9'], [6.0, '#d98b7a'], [6.8, '#9aa86a']].forEach(([t, col], k) => { const z = 2.2 - (k === 1 ? 0.07 : 0); poli([I(t, z), I(t + 0.6, z), I(t + 0.72, z - 0.25), I(t + 0.55, z - 0.3), I(t + 0.55, z - 0.72), I(t + 0.38, z - 0.62), I(t + 0.24, z - 0.75), I(t + 0.06, z - 0.66), I(t + 0.06, z - 0.3), I(t - 0.1, z - 0.25)], col); poli([I(t + 0.2, z - 0.35), I(t + 0.4, z - 0.35), I(t + 0.4, z - 0.52), I(t + 0.2, z - 0.52)], '#f2d79a'); });
}
// ventana rota: vidrio partido y tablas clavadas
function ventanaRota(){
  const D = enPared('D'); poli([D(5.4, 1.95), D(5.9, 1.5), D(5.7, 1.35), D(6.3, 1.1), D(6.05, 1.65), D(6.4, 1.9)], '#5d7482');
  raya([D(5.9, 1.5), D(5.1, 1.2)], '#fff', 1.2); raya([D(6.05, 1.65), D(6.8, 1.45)], '#fff', 1.2);
  [[4.6, 1.75, 1.35], [4.65, 1.1, 1.62]].forEach(([a, z0, z1]) => { poli([D(a, z0), D(a, z0 + 0.2), D(7.25, z1 + 0.2), D(7.25, z1)], '#c08a52'); [[a + 0.15, z0 + 0.1], [7.1, z1 + 0.1]].forEach(([t, z]) => { const [x, y] = D(t, z); X.fillStyle = '#5a3d2b'; X.beginPath(); X.arc(x, y, 1.5, 0, 7); X.fill(); }); });
}
// los demás pisos también empiezan un poco gastados, hasta la primera remodelación
function desgaste(c){
  c.save(); c.globalAlpha = 0.5; grieta(enPared('I'), 7.2, 2.3); grieta(enPared('D'), 0.6, 2.4, 0.9); grieta(enPared('D'), 7.4, 1.0, 0.7);
  [[2.6, 7.0], [6.4, 6.2], [4.8, 1.6]].forEach(([a, b]) => raya([Q(a, b), Q(a + 0.3, b + 0.14), Q(a + 0.5, b), Q(a + 0.85, b + 0.18)], '#4a331f', 1.3)); c.restore();
}
function decorarParedes(id, c){
  const pI = (a, b, z0, z1, col) => enParedI(a * K, b * K, z0, z1, col), pD = (a, b, z0, z1, col) => enParedD(a * K, b * K, z0, z1, col), vD = (a, b) => ventanaD(a * K, b * K);
  const V = G.V, WH = V * 2.6;
  if (id === 'sotano'){
    const manchas = Math.max(0, 1 - limpieza() / 25);
    if (manchas > 0){ c.globalAlpha = manchas * 0.75; [[1.2, 1.4, 0.9], [4.5, 1.9, 0.7], [6.6, 1.2, 1.1]].forEach(([a, z, s]) => poli([Q(a, 0, WH - V * 0.1), Q(a + s, 0, WH - V * 0.1), Q(a + s * 0.7, 0, WH - V * z), Q(a + s * 0.3, 0, WH - V * (z + 0.4))], '#c7a77c', false)); [[2, 1.6, 0.8], [5.5, 1.2, 1]].forEach(([a, z, s]) => poli([Q(0, a, WH - V * 0.1), Q(0, a + s, WH - V * 0.1), Q(0, a + s * 0.6, WH - V * z), Q(0, a + s * 0.2, WH - V * (z + 0.5))], '#bf9e72', false)); c.globalAlpha = 1; }
    vD(5, 7);
  } else if (id === 'oficina'){
    if (nv('amp') >= 2){ pI(0.9, 3.5, V * 0.85, V * 2.15, '#2b2f3a'); pI(1.0, 3.4, V * 0.95, V * 2.05, '#141a24'); cuadro('I', 4.2, 5.6, V * 1.0, V * 1.9, 'gato'); } else if (nivelCasa() >= 6) cuadro('I', 2.6, 4.4, V * 1.0, V * 1.9, nv('amp') ? 'barras' : 'gato'); vD(4.8, 7); if (nivelCasa() < 3) ventanaRota();
  } else if (id === 'escuela'){
    // pizarrón con repisa para las tizas
    pD(1.1, 4.7, V * 0.8, V * 2.25, '#c48a50'); pD(1.22, 4.58, V * 0.92, V * 2.13, '#2f6b55'); pD(1.4, 1.75, V * 0.8, V * 0.86, '#fff'); pD(1.9, 2.15, V * 0.8, V * 0.86, '#f7a08a');
    const tiza = (pts, col = '#f4fff6', g = 2) => { c.strokeStyle = col; c.lineWidth = g; c.lineJoin = 'round'; c.beginPath(); pts.forEach(([a, z], k) => { const q = Q(a, 0, V * z); k ? c.lineTo(...q) : c.moveTo(...q); }); c.stroke(); };
    tiza([[1.5, 1.95], [1.5, 1.1], [2.8, 1.1]]); tiza([[1.6, 1.25], [1.85, 1.45], [2.05, 1.35], [2.3, 1.7], [2.45, 1.6], [2.75, 1.95]], '#ffe08a');
    tiza([[3.15, 1.35], [3.1, 1.65], [3.15, 1.95], [3.35, 1.8], [3.6, 1.8], [3.8, 1.95], [3.85, 1.65], [3.8, 1.35], [3.15, 1.35]], '#ffb3a6'); tiza([[3.3, 1.62], [3.4, 1.62]]); tiza([[3.55, 1.62], [3.65, 1.62]]); tiza([[4.05, 1.85], [4.4, 1.85]]); tiza([[4.05, 1.65], [4.4, 1.65]]); tiza([[4.05, 1.45], [4.3, 1.45]]);
    vD(5.3, 7.3); cuadro('I', 1.4, 2.7, V * 1.1, V * 1.95, 'lista'); cuadro('I', 3.3, 4.6, V * 1.1, V * 1.95, 'gato'); cuadro('I', 5.2, 6.4, V * 1.1, V * 1.95, 'barras');
  } else if (id === 'cafe'){
    vD(5.2, 7.4); for (let k = 0; k < 6; k++) pD(0.8 + k * 0.7, 1.45 + k * 0.7, V * 0.75, V * 1.3, k % 2 ? '#ffffff' : '#bfe3f0'); cuadro('I', 2, 3.4, V * 1.2, V * 1.9, 'pez');
    const [x, y] = Q(0, 5.4, V * 1.7); c.fillStyle = '#fff'; c.strokeStyle = LINEA; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, G.tw * 0.32, G.tw * 0.36, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - G.tw * 0.22); c.moveTo(x, y); c.lineTo(x + G.tw * 0.15, y + 2); c.stroke();
  } else if (id === 'enfer'){
    vD(5, 7); pD(1.4, 2.6, V * 1.2, V * 2.2, '#ffffff'); pD(1.85, 2.15, V * 1.35, V * 2.05, '#e0566a'); pD(1.55, 2.45, V * 1.55, V * 1.85, '#e0566a');
    pI(3.2, 4.6, V * 1.1, V * 1.9, '#eaf6ff'); poli([Q(0, 3.3, V * 1.5), Q(0, 3.7, V * 1.5), Q(0, 3.85, V * 1.75), Q(0, 4.0, V * 1.3), Q(0, 4.15, V * 1.5), Q(0, 4.5, V * 1.5)], null, true);
  } else if (id === 'juntas'){
    cuadro('I', 1.2, 2.4, V * 1.1, V * 1.9, 'lista'); cuadro('I', 2.8, 4, V * 1.1, V * 1.9, 'gato'); vD(5, 7);
    if (nv('proy')){ cuadro('D', 1.2, 3.8, V * 0.8, V * 2.2, 'barras'); }
    else cuadro('D', 2, 3.6, V * 1.0, V * 2.0, 'lista');
  } else if (id === 'server'){
    for (let k = 0; k < Math.min(3, nv('frio')); k++) { const a = 1 + k * 2.2; pD(a, a + 1.6, V * 1.6, V * 2.2, '#e9eef5'); for (let q = 0; q < 3; q++) enParedD((a + 0.15) * K, (a + 1.45) * K, V * (1.67 + q * 0.09), V * (1.71 + q * 0.09), '#9fb0c4'); }
    pI(5, 6.2, V * 1.2, V * 2.0, '#2c3655');
  } else if (id === 'ejec'){
    vD(5, 7); cuadro('I', 1, 2.2, V * 1.2, V * 2.0, 'gato'); cuadro('I', 2.6, 3.8, V * 1.2, V * 2.0, 'barras');
  }
}
