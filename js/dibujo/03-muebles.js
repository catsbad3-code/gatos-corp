// Gatos Corp · Muebles (cada uno guarda su espacio en r)
// ---------- muebles (cada uno guarda el espacio que ocupa en r) ----------
const MAD = ['#f3c98b', '#e0ad66', '#c99350'], MADO = ['#8a5a3a', '#6e4429', '#5c381f'];
// ---------- ayudas para dibujar ----------
// caras de frente: fj mira abajo a la izquierda, fi mira abajo a la derecha
// (los detalles llevan una línea fina para que no se vean cargados)
const cara = (pts, c, b) => { poli(pts, c, false); if (b){ X.strokeStyle = LINEA + 'cc'; X.lineWidth = Math.max(0.6, G.tw * 0.014); X.stroke(); } };
const fj = (i0, i1, j, z0, z1, c, b = true) => cara([P(i0, j, z0), P(i1, j, z0), P(i1, j, z1), P(i0, j, z1)], c, b);
const fi = (i, j0, j1, z0, z1, c, b = true) => cara([P(i, j0, z0), P(i, j1, z0), P(i, j1, z1), P(i, j0, z1)], c, b);
const sombra = (i, j, si, sj) => poli([P(i + 0.08, j + sj), P(i + si, j + sj + 0.1), P(i + si + 0.14, j + sj + 0.1), P(i + si + 0.14, j + 0.05), P(i + si, j)], '#00000020', false);
// cilindro de radio r (en casillas); luz a la izquierda y sombra a la derecha
function cil(i, j, z, r, h, tapa, claro, oscuro){
  const [x, y] = P(i, j, z), rx = r * G.tw * 0.707, ry = rx / 2; X.strokeStyle = LINEA; X.lineWidth = 1.2;
  const lado = () => { X.beginPath(); X.moveTo(x - rx, y - h); X.lineTo(x - rx, y); X.ellipse(x, y, rx, ry, 0, Math.PI, 0, true); X.lineTo(x + rx, y - h); X.ellipse(x, y - h, rx, ry, 0, 0, Math.PI); X.closePath(); };
  lado(); X.fillStyle = claro; X.fill(); X.save(); X.clip(); X.fillStyle = oscuro; X.fillRect(x + rx * 0.35, y - h - ry, rx, h + ry * 3); X.restore(); lado(); X.stroke();
  if (tapa){ X.beginPath(); X.ellipse(x, y - h, rx, ry, 0, 0, 7); X.fillStyle = tapa; X.fill(); X.stroke(); }
}
// hoja de planta: a es la inclinación (0 = hacia arriba)
function hoja(x, y, a, l, w, c, borde = true){
  X.save(); X.translate(x, y); X.rotate(a); X.beginPath(); X.moveTo(0, 0); X.bezierCurveTo(-w * 1.3, -l * 0.3, -w, -l * 0.75, 0, -l); X.bezierCurveTo(w, -l * 0.75, w * 1.3, -l * 0.3, 0, 0); X.fillStyle = c; X.fill();
  if (borde){ X.strokeStyle = '#2f5a38'; X.lineWidth = 1.2; X.stroke(); X.strokeStyle = '#ffffff55'; X.lineWidth = 1; X.beginPath(); X.moveTo(0, -l * 0.12); X.lineTo(0, -l * 0.8); X.stroke(); } X.restore();
}
function maceta(x, y, u, V, [claro, oscuro]){
  const a = u * 0.21, b = u * 0.15, h = V * 0.5; X.strokeStyle = LINEA; X.lineWidth = 1.3; const f = () => { X.beginPath(); X.moveTo(x - a, y - h); X.lineTo(x - b, y); X.quadraticCurveTo(x, y + b * 0.7, x + b, y); X.lineTo(x + a, y - h); X.quadraticCurveTo(x, y - h + a * 0.9, x - a, y - h); X.closePath(); };
  f(); X.fillStyle = claro; X.fill(); X.save(); X.clip(); X.fillStyle = oscuro; X.fillRect(x + a * 0.35, y - h * 1.2, a, h * 2); X.restore(); f(); X.stroke();
  X.beginPath(); X.moveTo(x - a * 1.1, y - h); X.quadraticCurveTo(x, y - h + a, x + a * 1.1, y - h); X.lineTo(x + a * 1.1, y - h * 0.78); X.quadraticCurveTo(x, y - h * 0.78 + a, x - a * 1.1, y - h * 0.78); X.closePath(); X.fillStyle = claro; X.fill(); X.stroke();
}
function mesa(i, j, si, sj, z, col){   // tablero con cuatro patas
  const V = G.V, g = V * 0.1; [[0.05, 0.05], [si - 0.17, 0.05], [0.05, sj - 0.17], [si - 0.17, sj - 0.17]].forEach(([a, b]) => caja(i + a, j + b, 0, 0.12, 0.12, z - g, ...col)); caja(i, j, z - g, si, sj, g, ...col);
}
const taza = (i, j, z) => { cil(i, j, z, 0.06, G.V * 0.14, '#7a4a2a', '#ffffff', '#d8d0c4'); };
function vapor(i, j, z){ const [x, y] = P(i, j, z); X.fillStyle = '#ffffff90'; for (let k = 0; k < 3; k++){ const t = (reloj * 0.5 + k / 3) % 1; X.globalAlpha = 1 - t; X.beginPath(); X.arc(x + Math.sin(t * 6 + k) * 3, y - t * G.tw * 0.45, 1.5 + t * 3.5, 0, 7); X.fill(); } X.globalAlpha = 1; }
// silla con patas y respaldo para gatos que se sientan de espaldas ('atras') o de frente
const MESAC = ['#e9bd7c', '#a8713d', '#c48a50'];
function sillaPatas(i, j, z, col, atras, gato){
  const V = G.V, g = V * 0.08; sombra(i, j, 0.5, 0.5);
  if (!atras) caja(i, j - 0.08, z, 0.5, 0.08, V * 0.45, ...col);
  [[0.02, 0.02], [0.4, 0.02], [0.02, 0.4], [0.4, 0.4]].forEach(([a, b]) => caja(i + a, j + b, 0, 0.08, 0.08, z - g, ...MESAC)); caja(i, j, z - g, 0.5, 0.5, g, ...col);
  if (gato) gato(); if (atras) caja(i, j + 0.48, z - g, 0.5, 0.08, V * 0.32, ...col);
}
// mesita baja delante de los sofás: revista, taza y platito
const mesaCentro = (i, j, largo) => ({ r:[i, j, 0.6, largo], d:i + j + 0.35 + largo / 2, f:() => { const V = G.V, z = V * 0.34; sombra(i, j, 0.6, largo); mesa(i, j, 0.6, largo, z, MESAC); poli([P(i + 0.12, j + 0.12, z + 1), P(i + 0.42, j + 0.12, z + 1), P(i + 0.42, j + 0.4, z + 1), P(i + 0.12, j + 0.4, z + 1)], '#7cc4e8'); taza(i + 0.35, j + largo - 0.22, z); if (largo > 1.2) taza(i + 0.2, j + largo * 0.55, z); } });
// pupitre de la escuela con cuaderno; el alumno mira al pizarrón
function pupitre(i, j, gato){
  const V = G.V, z = V * 0.46, L = []; L.r = [i, j, 0.95, 1.2];
  L.push({ d:i + j + 0.7, f:() => { sombra(i, j, 0.95, 0.6); mesa(i, j, 0.95, 0.6, z, MESAC); fj(i + 0.17, i + 0.78, j + 0.6, z - V * 0.2, z - V * 0.1, '#a8713d'); poli([P(i + 0.3, j + 0.2, z + 1), P(i + 0.7, j + 0.2, z + 1), P(i + 0.7, j + 0.48, z + 1), P(i + 0.3, j + 0.48, z + 1)], '#fff'); X.strokeStyle = '#9ab'; X.lineWidth = 1; X.beginPath(); X.moveTo(...P(i + 0.5, j + 0.2, z + 1)); X.lineTo(...P(i + 0.5, j + 0.48, z + 1)); X.stroke(); caja(i + 0.06, j + 0.1, z, 0.16, 0.28, V * 0.08, ...((Math.round(i * 2 + j) % 2) ? ['#ef6a78', '#b83c4a', '#d04a5e'] : ['#6fbf83', '#3f8f58', '#57a86c'])); } });
  L.push({ d:i + j + 1.35, f:() => sillaPatas(i + 0.22, j + 0.68, V * 0.32, ['#8fc3ea', '#4f86ad', '#6ba3cb'], true, gato) });
  return L;
}
const globo = (i, j) => ({ r:[i, j, 0.6, 0.6], d:i + j + 0.6, f:() => { const V = G.V, u = G.tw; sombra(i, j, 0.6, 0.6); mesa(i, j, 0.6, 0.6, V * 0.6, MESAC); cil(i + 0.3, j + 0.3, V * 0.6, 0.14, V * 0.06, '#f2c14e', '#e0a52e', '#c08a20'); const [x, y] = P(i + 0.3, j + 0.3, V * 1.05), r = u * 0.18; X.fillStyle = '#6fc0ee'; X.strokeStyle = LINEA; X.lineWidth = 1.3; X.beginPath(); X.arc(x, y, r, 0, 7); X.fill(); X.save(); X.clip(); X.fillStyle = '#6abf7a'; for (let k = 0; k < 3; k++){ const t = ((reloj * 0.12 + k / 3) % 1) * 3 - 1.5; X.beginPath(); X.ellipse(x + t * r, y + (k - 1) * r * 0.45, r * 0.5, r * 0.3, 0.4, 0, 7); X.fill(); } X.restore(); X.beginPath(); X.arc(x, y, r, 0, 7); X.stroke(); X.strokeStyle = '#e0a52e'; X.lineWidth = 2; X.beginPath(); X.arc(x, y, r * 1.18, -0.9, 2.3); X.stroke(); } });
function escritorio(i, j, sentado, ejecutivo, detras){
  const V = G.V, sx = ejecutivo ? 1.9 : 1.5, c = ejecutivo ? MADO : MAD, pantalla = nv('compu') >= 3 ? '#9fe0ff' : '#7fc4e0', doble = nv('compu') >= 6;
  const s1 = ejecutivo ? ['#7a3b3b', '#5e2c2c', '#6b3333'] : ['#4f86ad', '#3a6a8c', '#335f7e'];
  // silla de oficina: pata, base y asiento
  const silla = jj => { caja(i + 0.6, jj + 0.1, 0, 0.3, 0.3, V * 0.05, '#4a4a52', '#34343b', '#3e3e46'); caja(i + 0.7, jj + 0.2, V * 0.05, 0.1, 0.1, V * 0.15, '#4a4a52', '#34343b', '#3e3e46'); caja(i + 0.5, jj, V * 0.2, 0.5, 0.5, V * 0.13, ...s1); };
  const lista = [];
  lista.r = [i, j - (detras ? 0.6 : 0), sx, 1.5 + (detras ? 0.6 : 0)];
  if (detras) lista.push({ d:i + j + 0.1, f:() => { caja(i + 0.5, j - 0.65, V * 0.12, 0.5, 0.1, V * 0.75, ...s1); silla(j - 0.55); detras(); } });
  lista.push({ d:i + j + 0.6, f:() => { sombra(i, j, sx, 0.9); caja(i, j, 0, sx, 0.9, V * 0.55, ...c); fj(i + 0.4, i + 1.1, j + 0.9, 0, V * 0.42, ejecutivo ? '#3a2114' : '#8f6337', false); fi(i + sx, j + 0.1, j + 0.8, V * 0.07, V * 0.25, c[0]); fi(i + sx, j + 0.1, j + 0.8, V * 0.29, V * 0.47, c[0]); fi(i + sx, j + 0.38, j + 0.52, V * 0.15, V * 0.19, '#5c381f', false); fi(i + sx, j + 0.38, j + 0.52, V * 0.37, V * 0.41, '#5c381f', false);
    const mon = a => { caja(i + a, j + 0.1, V * 0.55, 0.55, 0.1, V * 0.42, '#3e4450', '#2f333d', '#4a5060'); poli([P(i + a + 0.05, j + 0.2, V * 0.62), P(i + a + 0.5, j + 0.2, V * 0.62), P(i + a + 0.5, j + 0.2, V * 0.9), P(i + a + 0.05, j + 0.2, V * 0.9)], pantalla); };
    mon(doble ? 0.15 : 0.45); if (doble) mon(0.8);
    if (PISOS[S.piso].id === 'oficina'){ X.strokeStyle = (Math.floor(i * 3 + j) % 2) ? '#2fd36a' : '#ff6b6b'; X.lineWidth = 1.2; X.beginPath(); for (let t = 0; t <= 5; t++){ const a = (doble ? 0.18 : 0.48) + t * 0.08, z = V * (0.7 + 0.12 * (0.5 + 0.5 * Math.sin(reloj * 1.3 + t * 1.7 + i * 2 + j))); const [x, y] = P(i + a, j + 0.2, z); t ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); }
    caja(i + 0.45, j + 0.42, V * 0.55, 0.6, 0.22, V * 0.04, '#e8e8e8', '#bbb', '#ccc');
    // papeles y taza de café
    poli([P(i + 0.08, j + 0.4, V * 0.56), P(i + 0.36, j + 0.4, V * 0.56), P(i + 0.36, j + 0.78, V * 0.56), P(i + 0.08, j + 0.78, V * 0.56)], '#fff'); taza(i + sx - 0.2, j + 0.62, V * 0.55); } });
  // el gato se sienta entre el asiento y el respaldo
  lista.push({ d:i + j + 1.5, f:() => { silla(j + 1.0); if (sentado) sentado(); caja(i + 0.5, j + 1.5, V * 0.24, 0.5, 0.09, V * 0.36, ...s1); } });
  return lista;
}
const snacks = (i, j) => ({ r:[i, j, 0.8, 0.6], d:i + j + 0.7, f:() => { const V = G.V; caja(i, j, 0, 0.8, 0.6, V * 1.6, '#ef5b4c', '#cf4335', '#df4f40'); poli([P(i + 0.1, j + 0.6, V * 0.5), P(i + 0.7, j + 0.6, V * 0.5), P(i + 0.7, j + 0.6, V * 1.45), P(i + 0.1, j + 0.6, V * 1.45)], '#bfe8f5'); for (let k = 0; k < 3; k++) for (let b = 0; b < 3; b++) poli([P(i + 0.15 + b * 0.18, j + 0.6, V * (0.62 + k * 0.28)), P(i + 0.28 + b * 0.18, j + 0.6, V * (0.62 + k * 0.28)), P(i + 0.28 + b * 0.18, j + 0.6, V * (0.78 + k * 0.28)), P(i + 0.15 + b * 0.18, j + 0.6, V * (0.78 + k * 0.28))], ['#f2c14e', '#6abf7a', '#e06a9a'][(k + b) % 3]); } });
const rascador = (i, j, gato) => ({ r:[i, j, 0.7, 0.7], d:i + j + 0.7, f:() => { const V = G.V; caja(i, j, 0, 0.7, 0.7, V * 0.15, '#f7a8c0', '#d987a0', '#e898b0'); caja(i + 0.25, j + 0.25, V * 0.15, 0.2, 0.2, V * 1.0, '#e8c99a', '#c9a77a', '#d9b88a'); caja(i + 0.05, j + 0.05, V * 1.15, 0.6, 0.6, V * 0.15, '#f7a8c0', '#d987a0', '#e898b0'); if (gato) gato(); } });
const antena = (i, j) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => { const V = G.V; caja(i, j, 0, 0.5, 0.5, V * 0.2, '#999', '#777', '#888'); const [x, y] = P(i + 0.25, j + 0.25, V * 0.2), [x2, y2] = P(i + 0.25, j + 0.25, V * 2.4); X.strokeStyle = LINEA; X.lineWidth = 2.5; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); X.fillStyle = '#eee'; X.beginPath(); X.ellipse(x2 - 6, y2 + 10, 10, 6, -0.5, 0, 7); X.fill(); X.stroke(); X.fillStyle = Math.floor(reloj * 2) % 2 ? '#ff4a4a' : '#7a2020'; X.beginPath(); X.arc(x2, y2, 3, 0, 7); X.fill(); } });
const planta = (i, j, t = Math.floor(i * 3 + j * 5) % 3) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => {
  const V = G.V, u = G.tw, [x, y] = P(i + 0.25, j + 0.25), aire = Math.sin(reloj * 1.2 + i * 2 + j) * 0.03; sombra(i - 0.05, j - 0.05, 0.6, 0.6);
  const cy = y - V * 0.5;
  if (t === 1){   // ficus: tronco y copa de hojitas
    X.strokeStyle = LINEA; X.lineWidth = u * 0.09; X.beginPath(); X.moveTo(x, cy); X.quadraticCurveTo(x - u * 0.06, cy - u * 0.3, x + u * 0.02, cy - u * 0.6); X.stroke(); X.strokeStyle = '#a9764a'; X.lineWidth = u * 0.05; X.stroke();
    for (let k = 0; k < 15; k++){ const a = k * 2.4, r = 0.3 * Math.sqrt(k / 15); hoja(x + Math.cos(a) * r * u, cy - u * 0.62 + Math.sin(a) * r * u * 0.9, a * 0.5 + aire * 3 - 1.5, u * 0.26, u * 0.12, ['#3f9a55', '#57b56a', '#76cb82'][k % 3]); }
  } else if (t === 2){   // sansevieria: hojas altas con borde claro
    [[-0.5, 0.62, 1], [0.5, 0.6, 1], [-0.25, 0.85, 0], [0.28, 0.8, 0], [0, 0.95, 0], [-0.75, 0.42, 1], [0.72, 0.44, 1]].forEach(([a, l, o]) => { hoja(x + a * u * 0.14, cy + 2, a * 0.42 + aire, u * l, u * 0.1, '#d9dd7a'); hoja(x + a * u * 0.14, cy + 1, a * 0.42 + aire, u * l * 0.86, u * 0.055, o ? '#3f8f58' : '#4fa869', false); });
  } else {   // monstera: hojas grandes en abanico
    [[-1.45, 0.62, 0], [1.45, 0.6, 0], [-0.95, 0.76, 0], [0.98, 0.74, 0], [-0.4, 0.88, 1], [0.45, 0.86, 1], [0, 0.8, 2], [-0.85, 0.5, 2], [0.85, 0.48, 2], [0.1, 0.5, 2]].forEach(([a, l, c]) => {
      const q = a + aire, x1 = x + Math.sin(q) * u * l * 0.4, y1 = cy - Math.cos(q) * u * l * 0.4; X.strokeStyle = '#3a7d49'; X.lineWidth = 2; X.beginPath(); X.moveTo(x, cy); X.lineTo(x1, y1); X.stroke();
      hoja(x1, y1, q * 1.12, u * l * 0.6, u * 0.17, ['#3f9a55', '#55b368', '#74cb82'][c]); });
  }
  maceta(x, y, u, V, t === 1 ? ['#fdf8ef', '#d8cdbb'] : t === 2 ? ['#7fb3d4', '#5a8fb3'] : ['#d98a56', '#b0653a']);
} });
const agua = (i, j) => ({ r:[i, j, 0.55, 0.55], d:i + j + 0.55, f:() => { const V = G.V; sombra(i, j, 0.55, 0.55); caja(i, j, 0, 0.55, 0.55, V * 0.95, '#fdfdfd', '#dfe5ea', '#eef2f5');
  fj(i + 0.1, i + 0.45, j + 0.55, V * 0.52, V * 0.78, '#aeb9c2'); fj(i + 0.15, i + 0.23, j + 0.55, V * 0.64, V * 0.73, '#4a9be0', false); fj(i + 0.32, i + 0.4, j + 0.55, V * 0.64, V * 0.73, '#e0566a', false);
  fi(i + 0.55, j + 0.14, j + 0.3, V * 0.3, V * 0.75, '#fff'); cil(i + 0.27, j + 0.27, V * 0.95, 0.12, V * 0.12, '#cfe9f8', '#9fcbe6', '#7fb6d8'); cil(i + 0.27, j + 0.27, V * 1.07, 0.2, V * 0.62, '#c4e8fb', '#9bd6f5', '#6fb8e2');
  const [x, y] = P(i + 0.27, j + 0.27, V * 1.4); X.strokeStyle = '#ffffffcc'; X.lineWidth = 2; X.beginPath(); X.moveTo(x - G.tw * 0.08, y - V * 0.18); X.lineTo(x - G.tw * 0.08, y + V * 0.14); X.stroke();
  const t = (reloj * 0.35 + i) % 1; X.fillStyle = '#ffffffaa'; X.beginPath(); X.arc(x + G.tw * 0.03, y + V * (0.2 - t * 0.45), 1.6, 0, 7); X.fill(); } });
const estante = (i, j) => ({ r:[i, j, 0.5, 1.4], d:i + j + 0.95, f:() => { const V = G.V, x = i + 0.5, col = ['#e06a5a', '#5a9ad6', '#f2c14e', '#6abf7a', '#b48ad6', '#f7f0e2']; sombra(i, j, 0.5, 1.4); caja(i, j, 0, 0.5, 1.4, V * 1.8, '#d9a467', '#a8713d', '#c48a50');
  for (let k = 0; k < 3; k++){ const z = V * (0.16 + k * 0.54); fi(x, j + 0.08, j + 1.32, z, z + V * 0.46, '#6e4429');
    for (let b = 0; b < 8; b++){ if ((k * 3 + b) % 7 === 5) continue; const a = j + 0.12 + b * 0.145, h = V * (0.3 + ((b * 7 + k * 5) % 4) * 0.035); fi(x, a, a + 0.115, z, z + h, col[(k * 2 + b) % 6], false); fi(x, a + 0.03, a + 0.095, z + h * 0.55, z + h * 0.72, '#ffffffbb', false); } }
  const [px, py] = P(i + 0.25, j + 1.1, V * 1.8); maceta(px, py, G.tw * 0.5, V * 0.5, ['#fdf8ef', '#d8cdbb']); [-0.9, 0.9, -0.3, 0.35].forEach(a => hoja(px, py - V * 0.24, a, G.tw * 0.24, G.tw * 0.08, '#5fb86a')); } });
const caja2 = (i, j, s) => ({ r:[i, j, s, s * 0.9], d:i + j + s * 0.95, f:() => { const V = G.V, h = V * s * 0.8, w = s * 0.9; sombra(i, j, s, w); caja(i, j, 0, s, w, h, '#eac28a', '#bd8a4e', '#d5a363');
  poli([P(i + s * 0.42, j, h), P(i + s * 0.58, j, h), P(i + s * 0.58, j + w, h), P(i + s * 0.42, j + w, h)], '#f8e6bd'); fj(i + s * 0.42, i + s * 0.58, j + w, h * 0.68, h, '#f0d9a8');
  fi(i + s, j + w * 0.25, j + w * 0.7, h * 0.2, h * 0.55, '#fff6e2'); fi(i + s, j + w * 0.32, j + w * 0.62, h * 0.34, h * 0.4, '#8a5a3a', false); } });
const papel = (i, j) => ({ d:i + j, f:() => { poli([P(i, j, 1), P(i + 0.35, j + 0.05, 1), P(i + 0.32, j + 0.32, 1), P(i - 0.03, j + 0.27, 1)], '#ffffff'); X.strokeStyle = '#9ab'; X.lineWidth = 1; for (let k = 0; k < 3; k++){ X.beginPath(); X.moveTo(...P(i + 0.05, j + 0.08 + k * 0.07, 1)); X.lineTo(...P(i + 0.28, j + 0.11 + k * 0.07, 1)); X.stroke(); } } });
const vaso = (i, j) => ({ r:[i, j, 0.18, 0.18], d:i + j + 0.18, f:() => { const V = G.V; cil(i + 0.09, j + 0.09, 0, 0.075, V * 0.26, '#7a4a2a', '#ffffff', '#ddd3c4'); cil(i + 0.09, j + 0.09, V * 0.09, 0.078, V * 0.08, null, '#e0566a', '#c03f52'); } });
const palet = (i, j) => ({ r:[i, j, 1.08, 1.1], d:i + j + 1.1, f:() => { const V = G.V; sombra(i, j, 1.08, 1.1); for (let k = 0; k < 2; k++) caja(i, j + 0.1 + k * 0.75, 0, 1.08, 0.14, V * 0.1, '#a3713f', '#7a5029', '#8f6337'); for (let k = 0; k < 4; k++) caja(i + k * 0.28, j, V * 0.1, 0.22, 1.1, V * 0.07, '#d3a068', '#9a6d3d', '#b98552'); } });
const viejo = (i, j) => ({ r:[i, j, 1.3, 0.8], d:i + j + 1.05, f:() => { const V = G.V, b = j + 0.62; sombra(i, j, 1.3, 0.8); mesa(i, j, 1.3, 0.8, V * 0.55, ['#a06a44', '#6e4429', '#83542f']);
  caja(i + 0.3, j + 0.08, V * 0.55, 0.62, 0.5, V * 0.54, '#ece4d0', '#c4bba4', '#d6cdb7'); fj(i + 0.36, i + 0.86, j + 0.58, V * 0.66, V * 1.02, '#2e4440'); fj(i + 0.4, i + 0.82, j + 0.58, V * 0.7, V * 0.98, Math.floor(reloj * 2) % 5 ? '#6fae93' : '#86c7a9', false);
  X.strokeStyle = '#dfffe9'; X.lineWidth = 1; for (let k = 0; k < 3; k++){ X.beginPath(); X.moveTo(...P(i + 0.45, j + 0.58, V * (0.9 - k * 0.07))); X.lineTo(...P(i + 0.6 + k * 0.06, j + 0.58, V * (0.9 - k * 0.07))); X.stroke(); }
  caja(i + 0.35, b, V * 0.55, 0.5, 0.14, V * 0.05, '#e6decb', '#b7ae98', '#c9c0aa'); } });
const archivador = (i, j) => ({ r:[i, j, 0.6, 0.6], d:i + j + 0.6, f:() => { const V = G.V; sombra(i, j, 0.6, 0.6); caja(i, j, 0, 0.6, 0.6, V * 1.25, '#b9c6d0', '#8497a5', '#9fb0bc'); for (let k = 0; k < 3; k++){ const z = V * (0.08 + k * 0.39); fj(i + 0.05, i + 0.55, j + 0.6, z, z + V * 0.34, '#93a6b4'); fj(i + 0.2, i + 0.4, j + 0.6, z + V * 0.2, z + V * 0.29, '#fffaf0'); fj(i + 0.22, i + 0.38, j + 0.6, z + V * 0.08, z + V * 0.13, '#5a6b78', false); } } });
const cubo = (i, j) => ({ r:[i, j, 0.4, 0.4], d:i + j + 0.4, f:() => { const V = G.V, u = G.tw; sombra(i, j, 0.4, 0.4); cil(i + 0.2, j + 0.2, 0, 0.17, V * 0.38, '#bfe8f7', '#5aa6e6', '#3b7cb8'); const [x, y] = P(i + 0.24, j + 0.12, V * 0.3), x2 = x + u * 0.16, y2 = y - V * 1.25;
  X.lineCap = 'round'; X.strokeStyle = LINEA; X.lineWidth = 5; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); X.strokeStyle = '#d9a467'; X.lineWidth = 2.6; X.stroke(); X.lineCap = 'butt';
  X.fillStyle = '#ffffffcc'; [[-0.1, 0], [0.02, 0.03], [0.1, -0.01]].forEach(([a, b]) => { X.beginPath(); X.arc(x + a * u, y - 3 + b * u, u * 0.05, 0, 7); X.fill(); }); } });
const impresora = (i, j) => ({ r:[i, j, 0.8, 0.7], d:i + j + 0.75, f:() => { const V = G.V, b = j + 0.7; sombra(i, j, 0.8, 0.7); caja(i, j, 0, 0.8, 0.7, V * 0.8, '#f4f6f8', '#c5ced6', '#dde4ea'); fj(i + 0.06, i + 0.74, b, V * 0.06, V * 0.28, '#aebac4'); fj(i + 0.06, i + 0.74, b, V * 0.32, V * 0.5, '#aebac4'); fj(i + 0.14, i + 0.66, b, V * 0.58, V * 0.7, '#3e4450');
  poli([P(i + 0.2, b, V * 0.6), P(i + 0.6, b, V * 0.6), P(i + 0.6, b + 0.2, V * 0.53), P(i + 0.2, b + 0.2, V * 0.53)], '#fff'); caja(i + 0.03, j + 0.03, V * 0.8, 0.74, 0.5, V * 0.13, '#5b6472', '#3e4450', '#4c5462'); poli([P(i + 0.5, j + 0.57, V * 0.81), P(i + 0.75, j + 0.57, V * 0.81), P(i + 0.75, j + 0.67, V * 0.81), P(i + 0.5, j + 0.67, V * 0.81)], Math.floor(reloj * 2) % 3 ? '#6fe39a' : '#2f8a55'); } });
const mesaJuntas = (i, j) => ({ r:[i, j, 4.6, 1.5], d:i + j + 2.7, f:() => { const V = G.V, z = V * 0.55; sombra(i, j, 4.6, 1.5); mesa(i, j, 4.6, 1.5, z, MAD);
  [[0.35, 0.95], [1.95, 0.98], [3.55, 0.95], [0.45, 0.15], [3.6, 0.15]].forEach(([a, b], k) => { poli([P(i + a, j + b, z + 1), P(i + a + 0.42, j + b, z + 1), P(i + a + 0.42, j + b + 0.32, z + 1), P(i + a, j + b + 0.32, z + 1)], '#fff'); poli([P(i + a + 0.06, j + b + 0.2, z + 1), P(i + a + 0.36, j + b + 0.2, z + 1), P(i + a + 0.36, j + b + 0.25, z + 1), P(i + a + 0.06, j + b + 0.25, z + 1)], ['#5a9ad6', '#e06a5a', '#6abf7a'][k % 3], false); });
  taza(i + 1.2, j + 0.35, z); taza(i + 3.1, j + 1.2, z); taza(i + 1.5, j + 1.2, z); laptop(i + 2.0, j + 0.35, z); maceta(...P(i + 2.95, j + 0.7, z), G.tw * 0.5, V * 0.4, ['#7fb3d4', '#5a8fb3']); { const [x, y] = P(i + 2.95, j + 0.7, z + V * 0.2); [-0.9, 0.9, -0.3, 0.35].forEach(a => hoja(x, y, a, G.tw * 0.2, G.tw * 0.07, '#5fb86a')); } } });
const sillaJ = (i, j, gato, atras) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => sillaPatas(i, j, G.V * 0.34, ['#f7cd63', '#cf9a2c', '#e3b23f'], atras, gato) });
const cafetera = (i, j) => ({ r:[i, j, 1.0, 0.6], d:i + j + 0.8, f:() => { const V = G.V, z = V * 0.7, b = j + 0.6; sombra(i, j, 1, 0.6); caja(i, j, 0, 1.0, 0.6, z, ...MAD); fj(i + 0.06, i + 0.48, b, V * 0.08, V * 0.58, '#d9a25a'); fj(i + 0.52, i + 0.94, b, V * 0.08, V * 0.58, '#d9a25a'); fj(i + 0.4, i + 0.44, b, V * 0.28, V * 0.4, '#6e4429', false); fj(i + 0.56, i + 0.6, b, V * 0.28, V * 0.4, '#6e4429', false);
  caja(i + 0.12, j + 0.08, z, 0.48, 0.38, V * 0.52, '#e8606a', '#b83c4a', '#d04a5e'); fj(i + 0.2, i + 0.52, j + 0.46, z + V * 0.06, z + V * 0.3, '#2c2c33'); fj(i + 0.3, i + 0.42, j + 0.46, z + V * 0.06, z + V * 0.17, '#fff'); fj(i + 0.2, i + 0.27, j + 0.46, z + V * 0.37, z + V * 0.44, '#f2c14e', false); taza(i + 0.72, j + 0.16, z); taza(i + 0.8, j + 0.36, z); vapor(i + 0.36, j + 0.3, z + V * 0.55); } });
const sofa = (i, j, gato, col = ['#f58a55', '#cc5b2c', '#e2703f'], largo = 0.9) => ({ r:[i, j, 0.9, largo], d:i + j + 0.45 + largo / 2, f:() => { const V = G.V, n = largo > 1.2 ? 2 : 1, c = (largo - 0.24) / n; sombra(i, j, 0.9, largo); caja(i, j, V * 0.05, 0.24, largo, V * 0.72, ...col); caja(i + 0.24, j, V * 0.05, 0.62, 0.12, V * 0.45, ...col); caja(i + 0.24, j + 0.12, V * 0.05, 0.62, largo - 0.24, V * 0.16, col[1], col[1], col[2]);
  for (let k = 0; k < n; k++) caja(i + 0.24, j + 0.12 + k * c, V * 0.21, 0.64, c, V * 0.14, ...col); poli([P(i + 0.27, j + 0.2, V * 0.36), P(i + 0.27, j + 0.48, V * 0.36), P(i + 0.25, j + 0.46, V * 0.68), P(i + 0.25, j + 0.18, V * 0.68)], '#f7d774'); if (gato) gato(); caja(i + 0.24, j + largo - 0.12, V * 0.05, 0.62, 0.12, V * 0.45, ...col); } });
const mesita = (i, j) => ({ r:[i, j, 1.0, 0.6], d:i + j + 0.8, f:() => { const V = G.V; sombra(i, j, 1, 0.6); mesa(i, j, 1, 0.6, V * 0.4, ['#ffffff', '#cfd8df', '#e3e9ee']); cil(i + 0.3, j + 0.25, V * 0.4, 0.07, V * 0.2, '#fff', '#f2a24e', '#d6822e'); cil(i + 0.52, j + 0.3, V * 0.4, 0.06, V * 0.26, '#fff', '#7cc4e8', '#5aa2c8'); poli([P(i + 0.65, j + 0.15, V * 0.41), P(i + 0.9, j + 0.15, V * 0.41), P(i + 0.9, j + 0.45, V * 0.41), P(i + 0.65, j + 0.45, V * 0.41)], '#fff8dc'); } });
const rack = (i, j) => ({ r:[i, j, 0.7, 1.0], d:i + j + 0.85, f:() => { const V = G.V, x = i + 0.7; sombra(i, j, 0.7, 1); caja(i, j, 0, 0.7, 1.0, V * 1.85, '#4a5270', '#262b40', '#343b56'); fi(x, j + 0.08, j + 0.92, V * 0.1, V * 1.75, '#171b2a');
  for (let k = 0; k < 6; k++){ const z = V * (0.15 + k * 0.265); fi(x, j + 0.12, j + 0.88, z, z + V * 0.21, k % 3 === 2 ? '#3c5f86' : '#454d69', false); fi(x, j + 0.5, j + 0.82, z + V * 0.08, z + V * 0.13, '#1c2133', false);
    for (let q = 0; q < 3; q++){ const on = (Math.floor(reloj * 3 + i * 7 + j * 3 + k * 5 + q * 2) % 4) !== 0, [a, b] = P(x, j + 0.18 + q * 0.09, z + V * 0.11); X.fillStyle = on ? ['#5ee68a', '#3fc8ff', '#ffd35a'][(k + q) % 3] : '#26304a'; X.beginPath(); X.arc(a, b, Math.max(1.2, G.tw * 0.026), 0, 7); X.fill(); } }
  X.strokeStyle = '#e0566a'; X.lineWidth = 2; X.beginPath(); X.moveTo(...P(i + 0.2, j + 1, V * 1.4)); X.quadraticCurveTo(...P(i + 0.45, j + 1, V * 0.7), ...P(i + 0.5, j + 1, V * 0.1)); X.stroke(); X.strokeStyle = '#5ac8e6'; X.beginPath(); X.moveTo(...P(i + 0.35, j + 1, V * 1.5)); X.quadraticCurveTo(...P(i + 0.2, j + 1, V * 0.8), ...P(i + 0.35, j + 1, V * 0.1)); X.stroke(); } });
const trofeos = (i, j, n = 3) => ({ r:[i, j, 1.4, 0.45], d:i + j + 0.92, f:() => { const V = G.V, u = G.tw, b = j + 0.45; sombra(i, j, 1.4, 0.45); caja(i, j, 0, 1.4, 0.45, V * 0.6, '#a06a44', '#6e4429', '#83542f'); for (let k = 0; k < 3; k++){ fj(i + 0.06 + k * 0.44, i + 0.46 + k * 0.44, b, V * 0.08, V * 0.5, '#7d4f30'); fj(i + 0.23 + k * 0.44, i + 0.29 + k * 0.44, b, V * 0.32, V * 0.38, '#f2c14e', false); }
  for (let k = 0; k < n; k++){ const [x, y] = P(i + 0.25 + k * 0.45, j + 0.22, V * 0.6), e = u * (k === 1 ? 0.0125 : 0.0105); X.save(); X.translate(x, y); X.scale(e, e); X.strokeStyle = LINEA; X.lineWidth = 3; X.fillStyle = '#5c381f'; X.fillRect(-11, -9, 22, 9); X.strokeRect(-11, -9, 22, 9); X.fillStyle = '#e0a52e'; X.fillRect(-3, -18, 6, 9); X.strokeRect(-3, -18, 6, 9);
    X.beginPath(); X.arc(-13, -34, 7, 0, 7); X.moveTo(20, -34); X.arc(13, -34, 7, 0, 7); X.stroke(); X.fillStyle = '#f7cb55'; X.beginPath(); X.moveTo(-15, -45); X.lineTo(15, -45); X.quadraticCurveTo(14, -20, 0, -17); X.quadraticCurveTo(-14, -20, -15, -45); X.closePath(); X.fill(); X.stroke(); X.fillStyle = '#fff3c4'; X.fillRect(-9, -41, 4, 13); X.restore(); } } });
const panel = (i, j) => ({ r:[i, j, 1.3, 0.9], d:i + j + 1.1, f:() => { const V = G.V, Z = b => V * (0.9 - b / 0.9 * 0.55), T = (a, b) => P(i + a, j + b, Z(b)); sombra(i, j, 1.3, 0.9); caja(i + 0.15, j + 0.2, 0, 0.08, 0.08, V * 0.75, '#c3c9cf', '#8a9299', '#a7afb6'); caja(i + 1.05, j + 0.2, 0, 0.08, 0.08, V * 0.75, '#c3c9cf', '#8a9299', '#a7afb6'); caja(i + 0.15, j + 0.72, 0, 0.08, 0.08, V * 0.42, '#c3c9cf', '#8a9299', '#a7afb6'); caja(i + 1.05, j + 0.72, 0, 0.08, 0.08, V * 0.42, '#c3c9cf', '#8a9299', '#a7afb6');
  poli([T(0, 0), T(1.3, 0), T(1.3, 0.9), T(0, 0.9)], '#eef3f7'); for (let a = 0; a < 4; a++) for (let b = 0; b < 3; b++){ const x = 0.05 + a * 0.3, y = 0.05 + b * 0.27; poli([T(x, y), T(x + 0.28, y), T(x + 0.28, y + 0.25), T(x, y + 0.25)], (a + b) % 2 ? '#2f62ab' : '#3a74c4', false); } poli([T(0.2, 0.05), T(0.42, 0.05), T(0.92, 0.85), T(0.7, 0.85)], '#ffffff38', false); } });
const recepcion = (i, j) => ({ r:[i, j, 1.2, 0.7], d:i + j + 0.95, f:() => { const V = G.V, z = V * 0.62, b = j + 0.7; sombra(i, j, 1.2, 0.7); caja(i, j, 0, 1.2, 0.7, z, '#fffaf0', '#d9a467', '#c48a50'); for (let k = 1; k < 5; k++) fj(i + k * 0.24, i + k * 0.24 + 0.015, b, V * 0.03, z * 0.92, '#a8713d', false); fj(i + 0.38, i + 0.82, b, V * 0.16, V * 0.46, '#fff6e2');
  const [hx, hy] = P(i + 0.6, b, V * 0.31); X.fillStyle = '#e0566a'; X.beginPath(); X.arc(hx, hy + 1, G.tw * 0.055, 0, 7); X.fill(); [[-1, -0.6], [-0.35, -1.25], [0.4, -1.1], [1, -0.2]].forEach(([a, c]) => { X.beginPath(); X.arc(hx + a * G.tw * 0.065, hy + c * G.tw * 0.065, G.tw * 0.026, 0, 7); X.fill(); });
  const s = Math.floor(reloj * 2) % 6 === 0 ? Math.sin(reloj * 60) * 1.2 : 0, [x, y] = P(i + 0.28, j + 0.35, z); X.save(); X.translate(x + s, y); caja(i + 0.15, j + 0.22, z, 0.3, 0.26, V * 0.12, '#ef6a78', '#b83c4a', '#d04a5e'); X.restore(); caja(i + 0.13 + s * 0.01, j + 0.3, z + V * 0.14, 0.34, 0.09, V * 0.07, '#ff8a94', '#c03f52', '#e0566a');
  poli([P(i + 0.55, j + 0.2, z + 1), P(i + 0.85, j + 0.2, z + 1), P(i + 0.85, j + 0.5, z + 1), P(i + 0.55, j + 0.5, z + 1)], '#fff'); const [fx, fy] = P(i + 1.02, j + 0.3, z); [-0.5, 0.5, 0].forEach((a, k) => { hoja(fx, fy - 4, a, G.tw * 0.2, G.tw * 0.05, '#5fb86a'); X.fillStyle = ['#f29bb0', '#f7cb55', '#ff8a6a'][k]; X.strokeStyle = LINEA; X.lineWidth = 1; X.beginPath(); X.arc(fx + Math.sin(a) * G.tw * 0.22, fy - 4 - Math.cos(a) * G.tw * 0.22, G.tw * 0.05, 0, 7); X.fill(); X.stroke(); }); cil(i + 1.02, j + 0.3, z, 0.06, V * 0.2, null, '#8cc8ec', '#6aa8d0'); } });
const tanque = (i, j) => ({ r:[i, j, 1.2, 1.2], d:i + j + 1.2, f:() => { const V = G.V, u = G.tw; sombra(i, j, 1.2, 1.2); [[0.15, 0.15], [0.95, 0.15], [0.15, 0.95], [0.95, 0.95]].forEach(([a, b]) => caja(i + a, j + b, 0, 0.1, 0.1, V * 0.4, '#b98552', '#7a5029', '#8f6337')); cil(i + 0.6, j + 0.6, V * 0.4, 0.55, V * 1.15, '#d5dbe0', '#dfe5ea', '#aab4bd'); const [x, y] = P(i + 0.6, j + 0.6, V * 0.4), rx = u * 0.39;
  X.strokeStyle = '#7f8b96'; X.lineWidth = 2; [0.3, 0.8].forEach(h => { X.beginPath(); X.ellipse(x, y - V * h, rx, rx / 2, 0, 0.05, Math.PI - 0.05); X.stroke(); }); X.fillStyle = '#e0776a'; X.strokeStyle = LINEA; X.lineWidth = 1.3; X.beginPath(); X.moveTo(x - rx * 1.06, y - V * 1.15); X.quadraticCurveTo(x, y - V * 1.15 + rx * 1.05, x + rx * 1.06, y - V * 1.15); X.lineTo(x, y - V * 1.15 - rx * 0.95); X.closePath(); X.fill(); X.stroke(); } });
const estufa = (i, j) => ({ r:[i, j, 1.0, 0.7], d:i + j + 0.85, f:() => { const V = G.V, u = G.tw, z = V * 0.75, b = j + 0.7; sombra(i, j, 1, 0.7); caja(i, j, 0, 1.0, 0.7, z, '#f2f5f7', '#b5c0c9', '#d3dbe1'); fj(i + 0.12, i + 0.88, b, V * 0.1, V * 0.5, '#3e4450'); fj(i + 0.2, i + 0.8, b, V * 0.16, V * 0.42, '#ffb14e', false); fj(i + 0.15, i + 0.85, b, V * 0.5, V * 0.54, '#eef2f5'); for (let k = 0; k < 4; k++){ const [x, y] = P(i + 0.2 + k * 0.2, b, V * 0.64); X.fillStyle = '#e0566a'; X.beginPath(); X.arc(x, y, u * 0.03, 0, 7); X.fill(); }
  const [hx, hy] = P(i + 0.75, j + 0.35, z); X.fillStyle = '#3e4450'; X.beginPath(); X.ellipse(hx, hy, u * 0.13, u * 0.065, 0, 0, 7); X.fill(); X.strokeStyle = '#ff7a4a'; X.lineWidth = 1.6; X.beginPath(); X.ellipse(hx, hy, u * 0.08, u * 0.04, 0, 0, 7); X.stroke(); cil(i + 0.32, j + 0.35, z, 0.2, V * 0.32, '#f29b4c', '#e8606a', '#b83c4a'); vapor(i + 0.32, j + 0.35, z + V * 0.36); } });
const nevera = (i, j) => ({ r:[i, j, 0.7, 0.7], d:i + j + 0.7, f:() => { const V = G.V, b = j + 0.7; sombra(i, j, 0.7, 0.7); caja(i, j, 0, 0.7, 0.7, V * 1.85, '#d8f3ee', '#8fcfc4', '#b2e3da'); fj(i + 0.05, i + 0.65, b, V * 0.08, V * 1.12, '#a5dbd1'); fj(i + 0.05, i + 0.65, b, V * 1.18, V * 1.78, '#a5dbd1'); fj(i + 0.55, i + 0.6, b, V * 0.75, V * 1.05, '#fff'); fj(i + 0.55, i + 0.6, b, V * 1.25, V * 1.45, '#fff'); fj(i + 0.14, i + 0.34, b, V * 0.62, V * 0.9, '#fffbe8');
  [[0.24, 1.5, '#ff8a5a'], [0.4, 1.35, '#f7cb55']].forEach(([a, z, c]) => { const [x, y] = P(i + a, b, V * z), u = G.tw * 0.05; X.fillStyle = c; X.beginPath(); X.ellipse(x, y, u, u * 0.6, 0.4, 0, 7); X.moveTo(x + u, y + u * 0.3); X.lineTo(x + u * 1.8, y); X.lineTo(x + u * 1.7, y + u * 1.1); X.fill(); }); } });
const encimera = (i, j, s = 1.4) => ({ r:[i, j, s, 0.7], d:i + j + 0.7 + s / 2, f:() => { const V = G.V, u = G.tw, z = V * 0.75, b = j + 0.7; sombra(i, j, s, 0.7); caja(i, j, 0, s, 0.7, z - V * 0.08, '#8fcfc4', '#6fb5aa', '#82c5ba'); for (let k = 0; k < 3; k++){ const w = s / 3; fj(i + k * w + 0.04, i + (k + 1) * w - 0.04, b, V * 0.07, V * 0.6, '#84c8bd'); fj(i + k * w + 0.2, i + k * w + 0.28, b, V * 0.48, V * 0.53, '#fff', false); } caja(i - 0.02, j, z - V * 0.08, s + 0.04, 0.73, V * 0.08, '#fdf6ea', '#cbbda6', '#e2d6c1');
  poli([P(i + 0.12, j + 0.15, z + 1), P(i + 0.55, j + 0.15, z + 1), P(i + 0.55, j + 0.55, z + 1), P(i + 0.12, j + 0.55, z + 1)], '#b8d9e8'); const [x, y] = P(i + 0.33, j + 0.12, z); X.strokeStyle = LINEA; X.lineWidth = 4.5; X.beginPath(); X.moveTo(x, y); X.quadraticCurveTo(x, y - V * 0.42, x - u * 0.12, y - V * 0.24); X.stroke(); X.strokeStyle = '#dfe6eb'; X.lineWidth = 2; X.stroke();
  poli([P(i + 0.72, j + 0.2, z + 2), P(i + 1.25, j + 0.2, z + 2), P(i + 1.25, j + 0.55, z + 2), P(i + 0.72, j + 0.55, z + 2)], '#d9a467'); [[0.85, 0.32], [1.0, 0.42], [1.1, 0.28]].forEach(([a, c], k) => { const [q, w] = P(i + a, j + c, z + 4); X.fillStyle = k === 2 ? '#6abf7a' : '#e8505a'; X.strokeStyle = LINEA; X.lineWidth = 1; X.beginPath(); X.arc(q, w, u * 0.05, 0, 7); X.fill(); X.stroke(); }); } });
// mesa del comedor con un gato a cada lado; si comen, hay platos
function mesaCom(i, j, delante, detras){
  const V = G.V, lista = []; lista.r = [i, j - 0.55, 1.5, 2.15];
  const silla = (jj, g) => () => { caja(i + 0.5, jj, 0, 0.5, 0.45, V * 0.3, '#c99350', '#a6763d', '#b88446'); if (g) g(); };
  lista.push({ d:i + j + 0.1, f:silla(j - 0.5, detras) });
  lista.push({ d:i + j + 0.75, f:() => { sombra(i, j, 1.5, 0.9); mesa(i, j, 1.5, 0.9, V * 0.5, ['#fffaf0', '#d9a467', '#c48a50']); poli([P(i + 0.55, j, V * 0.5), P(i + 0.95, j, V * 0.5), P(i + 0.95, j + 0.9, V * 0.5), P(i + 0.55, j + 0.9, V * 0.5)], '#f7a08a', false); if (almuerzo()) [[0.45, 0.2], [0.95, 0.65], [0.45, 0.65], [0.95, 0.2]].forEach(([a, b], k) => { if (k > 1 && !(delante && detras)) return; const [x, y] = P(i + a, j + b, V * 0.5); X.fillStyle = '#fff'; X.strokeStyle = LINEA; X.lineWidth = 1; X.beginPath(); X.ellipse(x, y, G.tw * 0.12, G.tw * 0.06, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = ['#f29b4c', '#6abf7a', '#e0566a', '#f2c14e'][k]; X.beginPath(); X.ellipse(x, y - 1, G.tw * 0.06, G.tw * 0.03, 0, 0, 7); X.fill(); }); } });
  lista.push({ d:i + j + 1.6, f:silla(j + 1.05, delante) });
  return lista;
}
// el principio: una caja de cartón con la laptop y un cojín
function laptop(i, j, z){ const V = G.V; caja(i, j + 0.12, z, 0.5, 0.35, V * 0.03, '#c9ced6', '#a9aeb6', '#b9bec6'); poli([P(i, j + 0.12, z + V * 0.03), P(i + 0.5, j + 0.12, z + V * 0.03), P(i + 0.5, j + 0.12, z + V * 0.36), P(i, j + 0.12, z + V * 0.36)], '#3e4450');
  poli([P(i + 0.04, j + 0.12, z + V * 0.07), P(i + 0.46, j + 0.12, z + V * 0.07), P(i + 0.46, j + 0.12, z + V * 0.32), P(i + 0.04, j + 0.12, z + V * 0.32)], '#7fc4e0', false);
  X.strokeStyle = '#2f9a4d'; X.lineWidth = 1.2; X.beginPath(); for (let t = 0; t <= 5; t++){ const [x, y] = P(i + 0.07 + t * 0.07, j + 0.12, z + V * (0.13 + 0.12 * (0.5 + 0.5 * Math.sin(reloj * 1.4 + t * 1.6)))); t ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); }
function mesaCaja(i, j, sentado){
  const V = G.V, L = []; L.r = [i, j, 0.9, 0.7];
  L.push({ d:i + j + 0.8, f:() => { caja(i, j, 0, 0.9, 0.7, V * 0.42, '#e2b77d', '#c99a5c', '#d6a86c'); poli([P(i + 0.4, j, V * 0.42), P(i + 0.5, j, V * 0.42), P(i + 0.5, j + 0.7, V * 0.42), P(i + 0.4, j + 0.7, V * 0.42)], '#c99a5c', false); laptop(i + 0.2, j + 0.1, V * 0.42); } });
  L.push({ d:i + j + 1.5, f:() => { caja(i + 0.22, j + 0.82, 0, 0.45, 0.45, V * 0.07, '#e0566a', '#c03f52', '#d04a5e'); if (sentado) sentado(); } });
  return L;
}
function cabezaEnCama(c, i, j, z){
  // solo la cabeza, asomando sobre la manta
  if (!IMG.pj.naturalWidth) return; const [x, y] = P(i, j, z), s = G.tw * 1.2 / SP.alto, bob = Math.sin(reloj * 2 + i) * 0.8, al = 158;
  X.save(); X.translate(x, y + bob); X.scale(-1, 1); X.drawImage(IMG.pj, spX(c, 0), spY(c), 212, al, -SP.x * s, -(al - 14) * s, 212 * s, al * s); X.restore();
}
// cama de la enfermería; el gato enfermo se ve tapado con la manta
function cama(i, j, g){
  const V = G.V, z = V * 0.35;
  return { r:[i, j, 1.0, 1.7], d:i + j + 1.35, f:() => { sombra(i, j, 1, 1.7); caja(i, j, 0, 1.0, 1.7, z, '#e9eef2', '#c8d0d7', '#d8dfe5'); caja(i, j, 0, 1.0, 0.15, V * 0.8, '#9fb8c8', '#7f98a8', '#8fa8b8'); caja(i + 0.15, j + 0.2, z, 0.7, 0.35, V * 0.12, '#ffffff', '#dddddd', '#eeeeee');
    if (g){ g(); caja(i + 0.05, j + 0.55, z, 0.9, 1.1, V * 0.3, '#8fc7e8', '#6fa7c8', '#7fb7d8'); poli([P(i + 0.05, j + 0.55, z + V * 0.3), P(i + 0.95, j + 0.55, z + V * 0.3), P(i + 0.95, j + 0.75, z + V * 0.3), P(i + 0.05, j + 0.75, z + V * 0.3)], '#ffffff'); }
    else caja(i + 0.05, j + 0.75, z, 0.9, 0.9, V * 0.08, '#8fc7e8', '#6fa7c8', '#7fb7d8'); } };
}
const botiquin = (i, j) => ({ r:[i, j, 0.6, 1.0], d:i + j + 0.8, f:() => { const V = G.V; sombra(i, j, 0.6, 1); caja(i, j, 0, 0.6, 1.0, V * 1.4, '#ffffff', '#cfd9e0', '#e8eef2'); fi(i + 0.6, j + 0.06, j + 0.94, V * 0.08, V * 0.6, '#d6e2ea'); fi(i + 0.6, j + 0.44, j + 0.56, V * 0.48, V * 0.53, '#8fa5b3', false); fi(i + 0.6, j + 0.06, j + 0.94, V * 0.66, V * 1.32, '#fff'); fi(i + 0.6, j + 0.42, j + 0.58, V * 0.76, V * 1.22, '#e0566a', false); fi(i + 0.6, j + 0.26, j + 0.74, V * 0.91, V * 1.07, '#e0566a', false); cil(i + 0.2, j + 0.3, V * 1.4, 0.06, V * 0.2, '#fff', '#f2a24e', '#d6822e'); cil(i + 0.32, j + 0.6, V * 1.4, 0.07, V * 0.26, '#fff', '#7cc4e8', '#5aa2c8'); } });
function baranda(){
  const V = G.V; X.strokeStyle = LINEA; X.lineWidth = 2;
  [[[0, N], [N, N]], [[N, 0], [N, N]]].forEach(([a, b]) => { const p0 = P(a[0], a[1], V * 0.8), p1 = P(b[0], b[1], V * 0.8); X.beginPath(); X.moveTo(...p0); X.lineTo(...p1); X.stroke(); for (let k = 0; k <= 8; k++){ const t = k / 8, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, q0 = P(x, y), q1 = P(x, y, V * 0.8); X.beginPath(); X.moveTo(...q0); X.lineTo(...q1); X.stroke(); } });
}
