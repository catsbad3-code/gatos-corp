// Gatos Corp · Muebles (cada uno guarda su espacio en r)
// ---------- muebles (cada uno guarda el espacio que ocupa en r) ----------
const MAD = ['#f3c98b', '#e0ad66', '#c99350'], MADO = ['#8a5a3a', '#6e4429', '#5c381f'];
function escritorio(i, j, sentado, ejecutivo, detras){
  const V = G.V, sx = ejecutivo ? 1.9 : 1.5, c = ejecutivo ? MADO : MAD, pantalla = nv('compu') >= 3 ? '#9fe0ff' : '#7fc4e0', doble = nv('compu') >= 6;
  const s1 = ejecutivo ? ['#7a3b3b', '#5e2c2c', '#6b3333'] : ['#4f86ad', '#3a6a8c', '#335f7e'];
  // silla de oficina: pata, base y asiento
  const silla = jj => { caja(i + 0.6, jj + 0.1, 0, 0.3, 0.3, V * 0.05, '#4a4a52', '#34343b', '#3e3e46'); caja(i + 0.7, jj + 0.2, V * 0.05, 0.1, 0.1, V * 0.15, '#4a4a52', '#34343b', '#3e3e46'); caja(i + 0.5, jj, V * 0.2, 0.5, 0.5, V * 0.13, ...s1); };
  const lista = [];
  lista.r = [i, j - (detras ? 0.6 : 0), sx, 1.5 + (detras ? 0.6 : 0)];
  if (detras) lista.push({ d:i + j + 0.1, f:() => { caja(i + 0.5, j - 0.65, V * 0.12, 0.5, 0.1, V * 0.75, ...s1); silla(j - 0.55); detras(); } });
  lista.push({ d:i + j + 0.6, f:() => { caja(i, j, 0, sx, 0.9, V * 0.55, ...c);
    const mon = a => { caja(i + a, j + 0.1, V * 0.55, 0.55, 0.1, V * 0.42, '#3e4450', '#2f333d', '#4a5060'); poli([P(i + a + 0.05, j + 0.2, V * 0.62), P(i + a + 0.5, j + 0.2, V * 0.62), P(i + a + 0.5, j + 0.2, V * 0.9), P(i + a + 0.05, j + 0.2, V * 0.9)], pantalla); };
    mon(doble ? 0.15 : 0.45); if (doble) mon(0.8);
    if (PISOS[S.piso].id === 'oficina'){ X.strokeStyle = (Math.floor(i * 3 + j) % 2) ? '#2fd36a' : '#ff6b6b'; X.lineWidth = 1.2; X.beginPath(); for (let t = 0; t <= 5; t++){ const a = (doble ? 0.18 : 0.48) + t * 0.08, z = V * (0.7 + 0.12 * (0.5 + 0.5 * Math.sin(reloj * 1.3 + t * 1.7 + i * 2 + j))); const [x, y] = P(i + a, j + 0.2, z); t ? X.lineTo(x, y) : X.moveTo(x, y); } X.stroke(); }
    caja(i + 0.45, j + 0.42, V * 0.55, 0.6, 0.22, V * 0.04, '#e8e8e8', '#bbb', '#ccc');
    // papeles y taza de café
    poli([P(i + 0.08, j + 0.4, V * 0.56), P(i + 0.36, j + 0.4, V * 0.56), P(i + 0.36, j + 0.78, V * 0.56), P(i + 0.08, j + 0.78, V * 0.56)], '#fff'); caja(i + sx - 0.28, j + 0.55, V * 0.55, 0.13, 0.13, V * 0.14, '#7a4a2a', '#d04a5e', '#e0566a'); } });
  // el gato se sienta entre el asiento y el respaldo
  lista.push({ d:i + j + 1.5, f:() => { silla(j + 1.0); if (sentado) sentado(); caja(i + 0.5, j + 1.5, V * 0.24, 0.5, 0.09, V * 0.36, ...s1); } });
  return lista;
}
const planta = (i, j) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => { const V = G.V; caja(i, j, 0, 0.5, 0.5, V * 0.4, '#c77a4a', '#a65f35', '#b86c3f'); const [x, y] = P(i + 0.25, j + 0.25, V * 0.95); X.fillStyle = '#5fb86a'; X.strokeStyle = LINEA; X.lineWidth = 1.3; [[0, 0, 0.42], [-0.3, 0.15, 0.3], [0.3, 0.15, 0.3]].forEach(([a, b, r]) => { X.beginPath(); X.arc(x + a * G.tw, y + b * G.tw, r * G.tw, 0, 7); X.fill(); X.stroke(); }); } });
const agua = (i, j) => ({ r:[i, j, 0.55, 0.55], d:i + j + 0.55, f:() => { const V = G.V; caja(i, j, 0, 0.55, 0.55, V * 0.9, '#f4f4f4', '#d8d8d8', '#e8e8e8'); const [x, y] = P(i + 0.27, j + 0.27, V * 1.25); X.fillStyle = '#8cc8ec'; X.strokeStyle = LINEA; X.beginPath(); X.ellipse(x, y, G.tw * 0.2, G.tw * 0.26, 0, 0, 7); X.fill(); X.stroke(); } });
const estante = (i, j) => ({ r:[i, j, 0.5, 1.4], d:i + j + 0.95, f:() => { const V = G.V; caja(i, j, 0, 0.5, 1.4, V * 1.7, '#efe6d8', '#d9cdb9', '#e5dac8'); for (let k = 0; k < 3; k++) for (let b = 0; b < 4; b++) poli([P(i + 0.5, j + 0.15 + b * 0.3, V * (0.25 + k * 0.5)), P(i + 0.5, j + 0.38 + b * 0.3, V * (0.25 + k * 0.5)), P(i + 0.5, j + 0.38 + b * 0.3, V * (0.6 + k * 0.5)), P(i + 0.5, j + 0.15 + b * 0.3, V * (0.6 + k * 0.5))], ['#e06a5a', '#5a9ad6', '#f2c14e', '#6abf7a'][(k + b) % 4]); } });
const caja2 = (i, j, s) => ({ r:[i, j, s, s * 0.9], d:i + j + s * 0.95, f:() => { const V = G.V; caja(i, j, 0, s, s * 0.9, V * s * 0.8, '#e2b77d', '#c99a5c', '#d6a86c'); poli([P(i + s * 0.45, j, V * s * 0.8), P(i + s * 0.55, j, V * s * 0.8), P(i + s * 0.55, j + s * 0.9, V * s * 0.8), P(i + s * 0.45, j + s * 0.9, V * s * 0.8)], '#f0d9a8'); } });
const papel = (i, j) => ({ d:i + j, f:() => poli([P(i, j, 1), P(i + 0.35, j, 1), P(i + 0.35, j + 0.25, 1), P(i, j + 0.25, 1)], '#ffffff') });
const vaso = (i, j) => ({ r:[i, j, 0.18, 0.18], d:i + j + 0.18, f:() => caja(i, j, 0, 0.18, 0.18, G.V * 0.3, '#f6f0e6', '#d9cfbf', '#e8dfd0') });
const palet = (i, j) => ({ r:[i, j, 1.08, 1.1], d:i + j + 1.1, f:() => { const V = G.V; for (let k = 0; k < 3; k++) caja(i + k * 0.4, j, 0, 0.28, 1.1, V * 0.18, '#b98552', '#8f6337', '#a3713f'); } });
const viejo = (i, j) => ({ r:[i, j, 1.3, 0.8], d:i + j + 1.05, f:() => { const V = G.V; caja(i, j, 0, 1.3, 0.8, V * 0.55, ...MADO); caja(i + 0.4, j + 0.05, V * 0.55, 0.6, 0.55, V * 0.5, '#d8d2c4', '#b7b0a2', '#c9c2b4'); poli([P(i + 0.45, j + 0.6, V * 0.65), P(i + 0.95, j + 0.6, V * 0.65), P(i + 0.95, j + 0.6, V * 0.95), P(i + 0.45, j + 0.6, V * 0.95)], '#6e8a8a'); } });
const archivador = (i, j) => ({ r:[i, j, 0.6, 0.6], d:i + j + 0.6, f:() => caja(i, j, 0, 0.6, 0.6, G.V * 1.2, '#8a7a6a', '#6e5f50', '#7c6c5c') });
const cubo = (i, j) => ({ r:[i, j, 0.4, 0.4], d:i + j + 0.4, f:() => { const V = G.V; caja(i, j, 0, 0.4, 0.4, V * 0.35, '#5a9ad6', '#3f7cb8', '#4a8ac8'); const [x, y] = P(i + 0.3, j + 0.1, V * 0.3), [x2, y2] = P(i + 0.3, j + 0.1, V * 1.4); X.strokeStyle = '#a0703f'; X.lineWidth = 3; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); } });
const impresora = (i, j) => ({ r:[i, j, 0.8, 0.7], d:i + j + 0.75, f:() => { const V = G.V; caja(i, j, 0, 0.8, 0.7, V * 0.75, '#e9e9e9', '#c9c9c9', '#d9d9d9'); caja(i + 0.1, j + 0.1, V * 0.75, 0.6, 0.5, V * 0.12, '#cfcfcf', '#aaa', '#bbb'); } });
const mesaJuntas = (i, j) => ({ r:[i, j, 3.2, 1.4], d:i + j + 2.3, f:() => caja(i, j, 0, 3.2, 1.4, G.V * 0.55, ...MAD) });
const sillaJ = (i, j, gato) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => { caja(i, j, 0, 0.5, 0.5, G.V * 0.35, '#f2c14e', '#d6a332', '#e3b23f'); if (gato) gato(); } });
const cafetera = (i, j) => ({ r:[i, j, 1.0, 0.6], d:i + j + 0.8, f:() => { const V = G.V; caja(i, j, 0, 1.0, 0.6, V * 0.7, ...MAD); caja(i + 0.2, j + 0.1, V * 0.7, 0.4, 0.35, V * 0.45, '#3e3e46', '#2c2c33', '#36363e'); caja(i + 0.65, j + 0.2, V * 0.7, 0.15, 0.15, V * 0.18, '#fff', '#ddd', '#eee'); } });
const sofa = (i, j, gato, col = ['#f27a45', '#d0602f', '#e06c3a'], largo = 0.9) => ({ r:[i, j, 0.9, largo], d:i + j + 0.45 + largo / 2, f:() => { const V = G.V; caja(i, j, 0, 0.9, largo, V * 0.35, ...col); caja(i, j, V * 0.35, 0.22, largo, V * 0.35, ...col); if (gato) gato(); } });
const mesita = (i, j) => ({ r:[i, j, 1.0, 0.6], d:i + j + 0.8, f:() => { const V = G.V; caja(i, j, 0, 1.0, 0.6, V * 0.28, '#fbfbfb', '#dcdcdc', '#ebebeb'); caja(i + 0.3, j + 0.15, V * 0.28, 0.15, 0.15, V * 0.15, '#f2c14e', '#d6a332', '#e3b23f'); } });
const snacks = (i, j) => ({ r:[i, j, 0.8, 0.6], d:i + j + 0.7, f:() => { const V = G.V; caja(i, j, 0, 0.8, 0.6, V * 1.6, '#ef5b4c', '#cf4335', '#df4f40'); poli([P(i + 0.1, j + 0.6, V * 0.5), P(i + 0.7, j + 0.6, V * 0.5), P(i + 0.7, j + 0.6, V * 1.45), P(i + 0.1, j + 0.6, V * 1.45)], '#bfe8f5'); for (let k = 0; k < 3; k++) for (let b = 0; b < 3; b++) poli([P(i + 0.15 + b * 0.18, j + 0.6, V * (0.62 + k * 0.28)), P(i + 0.28 + b * 0.18, j + 0.6, V * (0.62 + k * 0.28)), P(i + 0.28 + b * 0.18, j + 0.6, V * (0.78 + k * 0.28)), P(i + 0.15 + b * 0.18, j + 0.6, V * (0.78 + k * 0.28))], ['#f2c14e', '#6abf7a', '#e06a9a'][(k + b) % 3]); } });
const rascador = (i, j, gato) => ({ r:[i, j, 0.7, 0.7], d:i + j + 0.7, f:() => { const V = G.V; caja(i, j, 0, 0.7, 0.7, V * 0.15, '#f7a8c0', '#d987a0', '#e898b0'); caja(i + 0.25, j + 0.25, V * 0.15, 0.2, 0.2, V * 1.0, '#e8c99a', '#c9a77a', '#d9b88a'); caja(i + 0.05, j + 0.05, V * 1.15, 0.6, 0.6, V * 0.15, '#f7a8c0', '#d987a0', '#e898b0'); if (gato) gato(); } });
const rack = (i, j) => ({ r:[i, j, 0.7, 1.0], d:i + j + 0.85, f:() => { const V = G.V; caja(i, j, 0, 0.7, 1.0, V * 1.8, '#2d3142', '#1f2230', '#272a3a'); for (let k = 0; k < 6; k++){ const on = (Math.floor(reloj * 3 + i * 7 + j * 3 + k * 5) % 4) !== 0; poli([P(i + 0.7, j + 0.15, V * (0.2 + k * 0.27)), P(i + 0.7, j + 0.85, V * (0.2 + k * 0.27)), P(i + 0.7, j + 0.85, V * (0.32 + k * 0.27)), P(i + 0.7, j + 0.15, V * (0.32 + k * 0.27))], '#3a3f55', false); const [x, y] = P(i + 0.7, j + 0.25 + (k % 2) * 0.3, V * (0.26 + k * 0.27)); X.fillStyle = on ? (k % 3 ? '#5ee68a' : '#3fc8ff') : '#264a33'; X.fillRect(x - 1.5, y - 1.5, 3, 3); } } });
const trofeos = (i, j, n = 3) => ({ r:[i, j, 1.4, 0.45], d:i + j + 0.92, f:() => { const V = G.V; caja(i, j, 0, 1.4, 0.45, V * 0.6, ...MADO); for (let k = 0; k < n; k++){ const [x, y] = P(i + 0.3 + k * 0.4, j + 0.22, V * 0.95); X.fillStyle = '#f2c14e'; X.strokeStyle = LINEA; X.beginPath(); X.moveTo(x - 5, y - 7); X.lineTo(x + 5, y - 7); X.lineTo(x + 3, y + 1); X.lineTo(x - 3, y + 1); X.closePath(); X.fill(); X.stroke(); X.fillRect(x - 1.5, y + 1, 3, 5); } } });
const panel = (i, j) => ({ r:[i, j, 1.3, 0.9], d:i + j + 1.1, f:() => { const V = G.V; caja(i + 0.1, j + 0.6, 0, 0.1, 0.1, V * 0.6, '#999', '#777', '#888'); caja(i + 1.1, j + 0.6, 0, 0.1, 0.1, V * 0.6, '#999', '#777', '#888'); poli([P(i, j, V * 0.9), P(i + 1.3, j, V * 0.9), P(i + 1.3, j + 0.9, V * 0.35), P(i, j + 0.9, V * 0.35)], '#3b6fb6'); X.strokeStyle = '#a9c8f0'; X.lineWidth = 1; for (let k = 1; k < 4; k++){ const a = P(i + k * 0.325, j, V * 0.9), b = P(i + k * 0.325, j + 0.9, V * 0.35); X.beginPath(); X.moveTo(...a); X.lineTo(...b); X.stroke(); } const a = P(i, j + 0.45, V * 0.625), b = P(i + 1.3, j + 0.45, V * 0.625); X.beginPath(); X.moveTo(...a); X.lineTo(...b); X.stroke(); } });
const recepcion = (i, j) => ({ r:[i, j, 1.2, 0.7], d:i + j + 0.95, f:() => { const V = G.V; caja(i, j, 0, 1.2, 0.7, V * 0.6, '#f7f2ea', '#ddd4c5', '#e9e2d6'); caja(i + 0.35, j + 0.2, V * 0.6, 0.35, 0.25, V * 0.12, '#e0566a', '#c03f52', '#d04a5e'); const [x, y] = P(i + 0.6, j + 0.35, V * 0.85); X.font = `${Math.round(G.tw * 0.35)}px sans-serif`; X.textAlign = 'center'; if (Math.floor(reloj * 2) % 6 === 0) X.fillText('☎️', x, y - 6); } });
const tanque = (i, j) => ({ r:[i, j, 1.2, 1.2], d:i + j + 1.2, f:() => caja(i, j, 0, 1.2, 1.2, G.V * 1.5, '#d9d5cf', '#b9b4ad', '#c9c4bd') });
const antena = (i, j) => ({ r:[i, j, 0.5, 0.5], d:i + j + 0.5, f:() => { const V = G.V; caja(i, j, 0, 0.5, 0.5, V * 0.2, '#999', '#777', '#888'); const [x, y] = P(i + 0.25, j + 0.25, V * 0.2), [x2, y2] = P(i + 0.25, j + 0.25, V * 2.4); X.strokeStyle = LINEA; X.lineWidth = 2.5; X.beginPath(); X.moveTo(x, y); X.lineTo(x2, y2); X.stroke(); X.fillStyle = '#eee'; X.beginPath(); X.ellipse(x2 - 6, y2 + 10, 10, 6, -0.5, 0, 7); X.fill(); X.stroke(); X.fillStyle = Math.floor(reloj * 2) % 2 ? '#ff4a4a' : '#7a2020'; X.beginPath(); X.arc(x2, y2, 3, 0, 7); X.fill(); } });
const estufa = (i, j) => ({ r:[i, j, 1.0, 0.7], d:i + j + 0.85, f:() => { const V = G.V; caja(i, j, 0, 1.0, 0.7, V * 0.75, '#dfe3e8', '#b9c0c8', '#ccd2d9'); for (let k = 0; k < 2; k++){ const [x, y] = P(i + 0.3 + k * 0.45, j + 0.35, V * 0.75); X.fillStyle = '#333'; X.beginPath(); X.ellipse(x, y, G.tw * 0.1, G.tw * 0.05, 0, 0, 7); X.fill(); }
  caja(i + 0.12, j + 0.15, V * 0.75, 0.35, 0.35, V * 0.28, '#8a8f96', '#6c7178', '#7b8087'); const [x, y] = P(i + 0.3, j + 0.3, V * 1.15); X.globalAlpha = 0.5; X.fillStyle = '#fff'; for (let k = 0; k < 3; k++){ const t = (reloj * 0.6 + k / 3) % 1; X.beginPath(); X.arc(x + Math.sin(t * 6 + k) * 3, y - t * G.tw * 0.6, 2 + t * 4, 0, 7); X.fill(); } X.globalAlpha = 1; } });
const nevera = (i, j) => ({ r:[i, j, 0.7, 0.7], d:i + j + 0.7, f:() => { const V = G.V; caja(i, j, 0, 0.7, 0.7, V * 1.8, '#f6f8fa', '#d3d9df', '#e5e9ee'); poli([P(i + 0.7, j + 0.1, V * 1.1), P(i + 0.7, j + 0.6, V * 1.1)], null); const [x, y] = P(i + 0.7, j + 0.55, V * 1.4); X.fillStyle = '#9aa'; X.fillRect(x, y - 6, 2, 12); } });
const encimera = (i, j, s = 1.4) => ({ r:[i, j, s, 0.7], d:i + j + 0.7 + s / 2, f:() => { const V = G.V; caja(i, j, 0, s, 0.7, V * 0.75, '#f3c98b', '#d9a86a', '#e6b97a'); caja(i + 0.15, j + 0.15, V * 0.75, 0.35, 0.35, V * 0.05, '#e9eef2', '#cdd4da', '#dce2e7'); caja(i + s - 0.5, j + 0.2, V * 0.75, 0.3, 0.25, V * 0.12, '#e0566a', '#c03f52', '#d04a5e'); } });
// mesa del comedor con un gato a cada lado; si comen, hay platos
function mesaCom(i, j, delante, detras){
  const V = G.V, lista = []; lista.r = [i, j - 0.55, 1.5, 2.15];
  const silla = (jj, g) => () => { caja(i + 0.5, jj, 0, 0.5, 0.45, V * 0.3, '#c99350', '#a6763d', '#b88446'); if (g) g(); };
  lista.push({ d:i + j + 0.1, f:silla(j - 0.5, detras) });
  lista.push({ d:i + j + 0.75, f:() => { caja(i, j, 0, 1.5, 0.9, V * 0.5, '#fbfbfb', '#dcdcdc', '#ebebeb'); if (almuerzo()) [[0.45, 0.2], [0.95, 0.65], [0.45, 0.65], [0.95, 0.2]].forEach(([a, b], k) => { if (k > 1 && !(delante && detras)) return; const [x, y] = P(i + a, j + b, V * 0.5); X.fillStyle = '#fff'; X.strokeStyle = LINEA; X.lineWidth = 1; X.beginPath(); X.ellipse(x, y, G.tw * 0.12, G.tw * 0.06, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = ['#f29b4c', '#6abf7a', '#e0566a', '#f2c14e'][k]; X.beginPath(); X.ellipse(x, y - 1, G.tw * 0.06, G.tw * 0.03, 0, 0, 7); X.fill(); }); } });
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
  X.save(); X.translate(x, y + bob); X.scale(-1, 1); X.drawImage(IMG.pj, 0, c * SP.al, 212, al, -SP.x * s, -(al - 14) * s, 212 * s, al * s); X.restore();
}
// cama de la enfermería; el gato enfermo se ve tapado con la manta
function cama(i, j, g){
  const V = G.V, z = V * 0.35;
  return { r:[i, j, 1.0, 1.7], d:i + j + 1.35, f:() => { caja(i, j, 0, 1.0, 1.7, z, '#e9eef2', '#c8d0d7', '#d8dfe5'); caja(i, j, 0, 1.0, 0.15, V * 0.8, '#9fb8c8', '#7f98a8', '#8fa8b8'); caja(i + 0.15, j + 0.2, z, 0.7, 0.35, V * 0.12, '#ffffff', '#dddddd', '#eeeeee');
    if (g){ g(); caja(i + 0.05, j + 0.55, z, 0.9, 1.1, V * 0.3, '#8fc7e8', '#6fa7c8', '#7fb7d8'); poli([P(i + 0.05, j + 0.55, z + V * 0.3), P(i + 0.95, j + 0.55, z + V * 0.3), P(i + 0.95, j + 0.75, z + V * 0.3), P(i + 0.05, j + 0.75, z + V * 0.3)], '#ffffff'); }
    else caja(i + 0.05, j + 0.75, z, 0.9, 0.9, V * 0.08, '#8fc7e8', '#6fa7c8', '#7fb7d8'); } };
}
const botiquin = (i, j) => ({ r:[i, j, 0.6, 1.0], d:i + j + 0.8, f:() => { const V = G.V; caja(i, j, 0, 0.6, 1.0, V * 1.4, '#ffffff', '#d8dde2', '#e8ecf0'); const [x, y] = P(i + 0.6, j + 0.5, V * 0.95); X.fillStyle = '#e0566a'; X.fillRect(x - 2, y - 7, 4, 14); X.fillRect(x - 7, y - 2, 14, 4); } });
function baranda(){
  const V = G.V; X.strokeStyle = LINEA; X.lineWidth = 2;
  [[[0, N], [N, N]], [[N, 0], [N, N]]].forEach(([a, b]) => { const p0 = P(a[0], a[1], V * 0.8), p1 = P(b[0], b[1], V * 0.8); X.beginPath(); X.moveTo(...p0); X.lineTo(...p1); X.stroke(); for (let k = 0; k <= 8; k++){ const t = k / 8, x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t, q0 = P(x, y), q1 = P(x, y, V * 0.8); X.beginPath(); X.moveTo(...q0); X.lineTo(...q1); X.stroke(); } });
}
