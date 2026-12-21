// Gatos Corp · Fondo, paredes y fachada de cada piso
// ---------- cómo se ve cada piso ----------
const ESTILO = {
  sotano: { paredI:'#e3cfae', paredD:'#efdcbc', suelo:['#b9a68a', '#c2af93'], borde:'#9a8568' },
  oficina:{ paredI:'#9fd3c2', paredD:'#b5e2d3', suelo:['#4f9f9a', '#5aaba5'], borde:'#3b7c78' },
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
  cafe:   { paredI:'#f5d6dc', paredD:'#fae3e7', suelo:['#e8c49a', '#dcb586'] },
  enfer:  { paredI:'#cfe9e4', paredD:'#def3ef', suelo:['#dfeff7', '#cfe3ee'] },
  juntas: { paredI:'#e6d6f5', paredD:'#efe3fa', suelo:['#c98f5a', '#bc8350'] },
  server: { paredI:'#26304d', paredD:'#2f3a5c', suelo:['#b8c3d6', '#aab6cb'] },
  ejec:   { paredI:'#4b3a5e', paredD:'#5a476f', suelo:['#2f2a3a', '#3a3447'] },
  azotea: { suelo:['#9fd39a', '#8fc78a'] },
};
const limpieza = () => (nv('escoba') + nvEff('limp') + 2 * nv('trapo')) * 2 ** S.rem.sotano;
let fondo = null, fondoK = '';
function claveFondo(p, cerrado){ const id = PISOS[p].id; return [p, N, cerrado, S.rem[id], G.W, G.H, id === 'sotano' ? Math.min(N * N, nv('limp') * 8) + '|' + Math.min(25, limpieza()) : '', id === 'juntas' ? Math.min(1, nv('proy')) : '', id === 'server' ? Math.min(3, nv('frio')) : '', id === 'ejec' ? Math.min(2, Math.floor(nv('trofeo') / 3)) : ''].join('|'); }
function hornear(p, cerrado){
  fondo = document.createElement('canvas'); fondo.width = C.width; fondo.height = C.height;
  const c = fondo.getContext('2d'); c.setTransform(G.d, 0, 0, G.d, 0, 0); X = c;
  const { W, H, V } = G, id = PISOS[p].id, rem = S.rem[id], E = rem >= 2 ? Object.assign({}, ESTILO[id], ESTILO2[id], { tablas:ESTILO[id].tablas && id !== 'sotano' }) : ESTILO[id];
  const cielo = c.createLinearGradient(0, 0, 0, H); cielo.addColorStop(0, '#bfe0f0'); cielo.addColorStop(1, '#e8f4f8'); c.fillStyle = cielo; c.fillRect(0, 0, W, H);
  let sem = 11 + p; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;
  for (let k = 0; k < 9; k++){ const w = W * (0.12 + rnd() * 0.12), x = rnd() * W - w / 2, h = H * (0.25 + rnd() * 0.35), y = H * 0.62 - h;
    c.fillStyle = k % 2 ? '#e6edf1' : '#dbe5ea'; c.strokeStyle = '#b8c6cf'; c.lineWidth = 1.2; c.fillRect(x, y, w, h + H); c.strokeRect(x, y, w, h + H);
    c.fillStyle = '#c3d3dc'; for (let yy = y + 10; yy < H * 0.62; yy += 16) for (let xx = x + 7; xx < x + w - 10; xx += 14) c.fillRect(xx, yy, 7, 9); }
  // la fachada de debajo (el edificio sigue hacia abajo)
  const T = V * 0.28, F = V * 1.3;
  poli([P(0, N, -T - F), P(N, N, -T - F), P(N, N, -T), P(0, N, -T)], p === 0 ? '#bdb2a3' : '#e9dcc9');
  poli([P(N, 0, -T - F), P(N, N, -T - F), P(N, N, -T), P(N, 0, -T)], p === 0 ? '#cfc4b5' : '#f3e8d7');
  if (p > 0) for (let k = 0; k < Math.floor((N - 0.6) / 1.9); k++){ const a = 0.6 + k * 1.9; poli([P(a, N, -T - F * 0.8), P(a + 1.2, N, -T - F * 0.8), P(a + 1.2, N, -T - F * 0.25), P(a, N, -T - F * 0.25)], '#a9d3e6'); poli([P(N, a, -T - F * 0.8), P(N, a + 1.2, -T - F * 0.8), P(N, a + 1.2, -T - F * 0.25), P(N, a, -T - F * 0.25)], '#b9dcec'); }
  else poli([P(N, 5.6, -T - F), P(N, 7.2, -T - F), P(N, 7.2, -T - F * 0.25), P(N, 5.6, -T - F * 0.25)], '#8a8f96');
  if (p === 1){ const [x, y] = P(0.5, N, -T - F * 0.2); c.save(); c.translate(x, y); c.transform(1, 0.5, 0, 1, 0, 0); c.fillStyle = '#fffaf0'; c.strokeStyle = LINEA; c.lineWidth = 1.5; c.fillRect(0, 0, G.hw * Math.min(4.2, N - 0.8), F * 0.42); c.strokeRect(0, 0, G.hw * Math.min(4.2, N - 0.8), F * 0.42); c.fillStyle = LINEA; c.font = `700 ${Math.round(F * 0.3)}px Fredoka,sans-serif`; c.textAlign = 'center'; c.fillText('GATOS CORP', G.hw * 2.1, F * 0.32); c.restore(); }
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
    const col = { sotano:'#e9c46a', oficina:'#7aa6d6', cafe:'#f29bb0', enfer:'#8fd3c7', juntas:'#b48ad6', server:'#5ac8e6', ejec:'#c0392b' }[id];
    poli([Q(2.2, 5.6, 1), Q(5.8, 5.6, 1), Q(5.8, 7.6, 1), Q(2.2, 7.6, 1)], col); poli([Q(2.5, 5.85, 1.5), Q(5.5, 5.85, 1.5), Q(5.5, 7.35, 1.5), Q(2.5, 7.35, 1.5)], null);
  }
  if (!cerrado && rem >= 1 && id === 'azotea'){ poli([Q(5.2, 4.6, 1), Q(7.6, 4.6, 1), Q(7.6, 7.0, 1), Q(5.2, 7.0, 1)], '#5ab36a'); }
  if (!cerrado) decorarParedes(id, c);
  if (!cerrado && rem >= 1 && ESTILO[id].paredI){   // cuadros en las paredes
    [[0.4, 1.0], [7.0, 7.6]].forEach(([a, b], k) => { enParedI(N - 1.6 + k * 0, N - 0.6, V * 1.1, V * 1.9, '#fff8e8'); });
    enParedI(N - 1.45, N - 0.75, V * 1.25, V * 1.75, ['#f29bb0', '#7aa6d6', '#e9c46a', '#e0566a', '#6abf7a', '#b48ad6', '#f2c14e', '#5ac8e6'][PISOS.findIndex(x => x.id === id)]);
  }
  if (!cerrado && rem >= 3 && ESTILO[id].paredI){   // letrero dorado
    const [x, y] = Q(3.2, 0, V * 2.25); c.save(); c.translate(x, y); c.transform(1, -0.5, 0, 1, 0, 0); c.font = `700 ${Math.round(V * 0.4)}px Fredoka,sans-serif`; c.textAlign = 'center'; c.fillStyle = '#f2c14e'; c.strokeStyle = LINEA; c.lineWidth = 3; c.strokeText('★ GATOS CORP ★', 0, 0); c.fillText('★ GATOS CORP ★', 0, 0); c.restore();
  }
  X = XM;
}
function decorarParedes(id, c){
  const pI = (a, b, z0, z1, col) => enParedI(a * K, b * K, z0, z1, col), pD = (a, b, z0, z1, col) => enParedD(a * K, b * K, z0, z1, col), vD = (a, b) => ventanaD(a * K, b * K);
  const V = G.V, WH = V * 2.6;
  if (id === 'sotano'){
    const manchas = Math.max(0, 1 - limpieza() / 25);
    if (manchas > 0){ c.globalAlpha = manchas * 0.75; [[1.2, 1.4, 0.9], [4.5, 1.9, 0.7], [6.6, 1.2, 1.1]].forEach(([a, z, s]) => poli([Q(a, 0, WH - V * 0.1), Q(a + s, 0, WH - V * 0.1), Q(a + s * 0.7, 0, WH - V * z), Q(a + s * 0.3, 0, WH - V * (z + 0.4))], '#c7a77c', false)); [[2, 1.6, 0.8], [5.5, 1.2, 1]].forEach(([a, z, s]) => poli([Q(0, a, WH - V * 0.1), Q(0, a + s, WH - V * 0.1), Q(0, a + s * 0.6, WH - V * z), Q(0, a + s * 0.2, WH - V * (z + 0.5))], '#bf9e72', false)); c.globalAlpha = 1; }
    vD(5, 7);
  } else if (id === 'oficina'){
    if (nv('amp') >= 2){ pI(0.9, 3.5, V * 0.85, V * 2.15, '#2b2f3a'); pI(1.0, 3.4, V * 0.95, V * 2.05, '#141a24'); pI(4.2, 5.6, V * 1.0, V * 1.9, '#fff8e8'); } else if (nv('amp') === 1) pI(2.5, 5.0, V * 1.0, V * 1.9, '#fff8e8'); vD(4.8, 7);
  } else if (id === 'cafe'){
    vD(5.2, 7.4); for (let k = 0; k < 6; k++) pD(0.8 + k * 0.7, 1.45 + k * 0.7, V * 0.75, V * 1.3, k % 2 ? '#ffffff' : '#bfe3f0'); pI(2, 3.4, V * 1.2, V * 1.9, '#fff3d6');
    const [x, y] = Q(0, 5.4, V * 1.7); c.fillStyle = '#fff'; c.strokeStyle = LINEA; c.lineWidth = 2; c.beginPath(); c.ellipse(x, y, G.tw * 0.32, G.tw * 0.36, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - G.tw * 0.22); c.moveTo(x, y); c.lineTo(x + G.tw * 0.15, y + 2); c.stroke();
  } else if (id === 'enfer'){
    vD(5, 7); pD(1.4, 2.6, V * 1.2, V * 2.2, '#ffffff'); pD(1.85, 2.15, V * 1.35, V * 2.05, '#e0566a'); pD(1.55, 2.45, V * 1.55, V * 1.85, '#e0566a');
    pI(3.2, 4.6, V * 1.1, V * 1.9, '#eaf6ff'); poli([Q(0, 3.3, V * 1.5), Q(0, 3.7, V * 1.5), Q(0, 3.85, V * 1.75), Q(0, 4.0, V * 1.3), Q(0, 4.15, V * 1.5), Q(0, 4.5, V * 1.5)], null, true);
  } else if (id === 'juntas'){
    pI(1.2, 2.4, V * 1.1, V * 1.9, '#ffffff'); pI(2.8, 4, V * 1.1, V * 1.9, '#ffffff'); vD(5, 7);
    if (nv('proy')){ pD(1.2, 3.8, V * 0.8, V * 2.2, '#fbfbfb'); poli([Q(1.6, 0, V * 1.1), Q(2.2, 0, V * 1.5), Q(2.8, 0, V * 1.3), Q(3.4, 0, V * 1.9)], null); }
    else pD(2, 3.6, V * 1.0, V * 2.0, '#ffffff');
  } else if (id === 'server'){
    for (let k = 0; k < Math.min(3, nv('frio')); k++) pD(1 + k * 2.2, 2.6 + k * 2.2, V * 1.6, V * 2.2, '#e9eef5');
    pI(5, 6.2, V * 1.2, V * 2.0, '#2c3655');
  } else if (id === 'ejec'){
    vD(5, 7); pI(1, 2.2, V * 1.2, V * 2.0, '#f8e7c7'); pI(2.6, 3.8, V * 1.2, V * 2.0, '#f8e7c7');
  }
}
