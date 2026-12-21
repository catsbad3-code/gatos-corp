// Gatos Corp · Sprites y lista de gatos de cada piso
// ---------- gatos ----------
const gatos = [];
function pintarGato(c, fila, f, i, j, flip, z = 0){
  if (!IMG.pj.naturalWidth) return;
  const [x, y] = P(i, j, z), alto = G.tw * 1.25, s = alto / 112;
  X.fillStyle = '#00000026'; X.beginPath(); X.ellipse(x, y, G.tw * 0.28, G.tw * 0.1, 0, 0, 7); X.fill();
  X.save(); X.translate(Math.round(x), Math.round(y)); if (flip) X.scale(-1, 1);
  X.drawImage(IMG.pj, (c % 2) * 384 + f * 96, Math.floor(c / 2) * 512 + fila * 128, 96, 128, -48 * s, -126 * s, 96 * s, 128 * s); X.restore();
}
function bocadillo(i, j, t, z = 0){
  const [x, y] = P(i, j, z), by = y - G.tw * 1.45; X.font = '700 13px Fredoka,sans-serif'; X.textAlign = 'center';
  X.fillStyle = '#fff'; X.strokeStyle = LINEA; X.lineWidth = 1.5; X.beginPath(); X.roundRect(x - 11, by - 12, 22, 19, 9); X.fill(); X.stroke();
  X.fillStyle = t === '$' ? '#2f9a4d' : t === '♥' ? '#e0566a' : t === '💢' ? '#e0566a' : '#3a8ac8'; X.fillText(t, x, by + 2.5);
}
// cuántos gatos hay y se sientan en cada piso (el resto camina)
const presentes = id => { const n = nvEff(id); return almuerzo() && abierto(2) ? Math.ceil(n * 0.25) : n; };
const SITIOS_OFI = [[[1.2, 1.1]], [[0.9, 1.3], [3.5, 1.3]], [[1.3, 1.7], [4.5, 1.7], [1.3, 4.1], [4.5, 4.1]], null];
const sitiosOfi = () => SITIOS_OFI[Math.min(3, nv('amp'))] || SITIOS_ESCR;
const capOfi = () => nv('amp') >= 3 ? 1e9 : sitiosOfi().length * 2 - 1;
const mesasOfi = () => Math.min(sitiosOfi().length, Math.ceil((1 + nv('escr')) / 2));
const asientosOfi = () => nv('mueble') ? mesasOfi() * 2 : 1;
const mesasEje = () => Math.min(3, Math.ceil(nv('ejec') / 3));
const mesasCom = () => Math.min(4, 1 + nv('mesa'));
const sofasCafe = () => Math.min(2, nv('sofa'));
const camasVis = () => Math.max(1, Math.min(6, nv('cama')));
const comensales = () => almuerzo() ? Math.min(mesasCom() * 2, S.comidos || 0) : 0;
const relajados = () => almuerzo() ? 0 : Math.min(sofasCafe() * 2, Math.floor(gatosTotal() / 4));
const enCama = () => Math.min(camasVis(), totalEnf());
function asientos(id){
  if (id === 'oficina') return Math.min(asientosOfi(), 1 + presentes('escr'));
  if (id === 'juntas') return Math.min(6, presentes('cafe'));
  if (id === 'ejec') return Math.min(9, presentes('ejec'), mesasEje() + (nv('ejec') > 3 ? 1 : 0) + (nv('ejec') >= 6 ? 1 : 0));
  if (id === 'cafe') return comensales() + relajados();
  if (id === 'enfer') return enCama();
  return 0;
}
function armarGatos(){
  fijarN();
  const viejos = armarGatos.piso === S.piso ? gatos.slice() : []; armarGatos.piso = S.piso;
  gatos.length = 0; const id = PISOS[S.piso].id; let lista = [];
  const vari = [6, 7, 0, 8, 1, 13, 15, 2, 17, 10, 12, 16];
  if (id === 'sotano') lista = Array.from({ length:Math.min(8, presentes('limp')) }, (_, k) => ({ c:[8, 6, 7][k % 3] }));
  if (id === 'oficina') lista = [{ c:17, jefe:true }].concat(Array.from({ length:Math.min(12, presentes('escr')) + (presentes('escr') > 12 ? 2 : 0) }, (_, k) => ({ c:[6, 7, 0, 8][k % 4] })));
  if (id === 'cafe') lista = Array.from({ length:comensales() + relajados() }, (_, k) => ({ c:vari[k % vari.length] })).concat(Array.from({ length:Math.min(3, nvEff('coci')) }, () => ({ c:13, cocina:true })));
  if (id === 'enfer') lista = Array.from({ length:enCama() }, (_, k) => ({ c:vari[(k * 5) % vari.length], cama:true })).concat(Array.from({ length:Math.min(3, nvEff('enfe')) }, () => ({ c:5 })));
  if (id === 'juntas') lista = Array.from({ length:Math.min(6, presentes('cafe')) }, (_, k) => ({ c:[1, 2, 6, 7, 15, 13][k] }));
  if (id === 'server') lista = Array.from({ length:Math.min(4, Math.ceil(nv('srv') / 5)) }, (_, k) => ({ c:[0, 7][k % 2] }));
  if (id === 'ejec') lista = Array.from({ length:Math.min(9, presentes('ejec')) }, (_, k) => ({ c:[17, 15, 13][k % 3] }));
  if (id === 'azotea') lista = Array.from({ length:Math.min(3, Math.ceil(nv('solar') / 4)) }, () => ({ c:8 }));
  const sent = asientos(id);
  lista.forEach((g, k) => { const n = Object.assign(g, { i:K * (1 + Math.random() * 6), j:K * (5.5 + Math.random() * 2), ti:0, tj:0, espera:Math.random() * 2, boc:null, bocT:0, k, sentado:k < sent, estado:k < sent ? 'silla' : 'libre', tDesc:6 + Math.random() * 20, ruta:null });
    // el mismo gato sigue donde estaba (no se reinicia al contratar o comprar)
    const o = viejos[k];
    if (o && !!o.cama === !!n.cama && !!o.cocina === !!n.cocina){
      Object.assign(n, { c:o.c, i:o.i, j:o.j, ti:o.ti, tj:o.tj, boc:o.boc, bocT:o.bocT });
      if (n.sentado && o.sentado) Object.assign(n, { estado:o.estado, tDesc:o.tDesc, ruta:o.ruta, espera:o.espera, si:o.si, sj:o.sj, z:o.z });
      else if (!n.sentado && !o.sentado) Object.assign(n, { ruta:o.ruta, espera:o.espera });
      else if (n.sentado){ n.estado = 'ir'; n.espera = 0; }
      else { n.estado = 'libre'; n.espera = 0.3; if (o.estado === 'silla' && o.si !== undefined){ n.i = o.si; n.j = o.sj; } }
    }
    gatos.push(n); });
  armarGatos.k = claveGatos(); if (!viejos.length) rejK = '';
}
const claveGatos = () => [S.piso, almuerzo(), totalEnf(), S.comidos].join('|');
const SITIOS_ESCR = [[1.3, 1.7], [4.5, 1.7], [1.3, 4.1], [4.5, 4.1], [1.3, 6.4], [4.5, 6.4]].map(([a, b]) => [a * KR, b * KR]);
const SITIOS_EJEC = [[1.3, 1.5], [4.3, 2.9], [1.3, 5.0]].map(([a, b]) => [a * KR, b * KR]);
const SOFAS_CAFE = [[6.8, 3.2], [6.8, 5.4]].map(([a, b]) => [a * KR, b * KR]);
const MESAS_COM = [[0.9, 2.6], [3.6, 2.6], [0.9, 5.3], [3.6, 5.3]].map(([a, b]) => [a * KR, b * KR]);
const CAMAS = [[0.4, 1.2], [1.8, 1.2], [3.2, 1.2], [0.4, 4.6], [1.8, 4.6], [3.2, 4.6]].map(([a, b]) => [a * KR, b * KR]);
