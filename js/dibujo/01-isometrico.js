// Gatos Corp · Lienzo y proyección isométrica
// ---------- dibujo isométrico ----------
const C = $('lienzo'), XM = C.getContext('2d'); let X = XM;
const IMG = { pj:new Image(), mon:new Image() }; IMG.mon.src = 'img/moneda.png';
// los gatos: si el navegador entrega una imagen vieja (otro tamaño) o falla la conexión, se pide otra vez sin usar lo guardado
const HOJA = [3168, 2432];   // tamaño de img/gatos.webp; si se cambia la imagen, cambiar también aquí
const hojaLista = () => IMG.pj.naturalWidth === HOJA[0] && IMG.pj.naturalHeight === HOJA[1];
function cargarGatos(n = 0){
  const otra = () => setTimeout(() => cargarGatos(n + 1), Math.min(15000, 300 * 2 ** n));
  IMG.pj.onerror = otra; IMG.pj.onload = () => { if (!hojaLista()) return otra(); armarGatos(); pintarVista(); };   // también los retratos de las tarjetas
  IMG.pj.src = 'img/gatos.webp?v=3' + (n ? '&t=' + Date.now() : '');
}
const NREF = 11, KR = NREF / 8, LINEA = '#5a3d2b';
let N = NREF, K = KR;   // tamaño de la sala que se ve (la oficina crece al ampliarla)
const TAM_OFI = [7, 8, 9, 11];
const tamPiso = p => PISOS[p].id === 'oficina' ? TAM_OFI[Math.min(3, nv('amp'))] : NREF;
function fijarN(){ const n = tamPiso(S.piso); if (n === N && (!G || G.nK === n)) return; N = n; K = N / 8; NC = N * RES; rejilla = new Uint8Array(NC * NC); rejK = ''; fondo = null; if (G){ G.nK = n; encuadre(); } }
// la cámara encuadra la sala que se ve, a todo lo ancho
function encuadre(){
  const W = G.W - 46, H = G.H, nf = Math.min(NREF, N + 0.3);
  const tw = Math.min((W * 0.94) / nf, (H - 80) / (nf / 2 + 0.55 * 3.4), 100);
  const V = tw * 0.55, alto = N * tw / 2 + V * 3.6;
  Object.assign(G, { tw, V, hw:tw / 2, hh:tw / 4, cx:W / 2 + 2, oy:Math.max(30, (H - 66 - alto) / 2 + 16) + V * 2.0 });
  G.oy = Math.max(G.oy, Math.min(122 + V * 2.6, H - 64 - N * tw / 2 - V * 1.6));   // si hay sitio, baja para que los carteles de arriba no lo tapen
  fondo = null; rejK = '';
}
const Q = (i, j, z = 0) => P(i * K, j * K, z);
let G = null;
if (document.fonts) document.fonts.load('700 16px Fredoka').then(() => { fondoK = ''; }).catch(() => {});   // el letrero se vuelve a pintar cuando llega la letra del juego
function medir(){
  const r = $('escena').getBoundingClientRect(), d = Math.min(2.5, devicePixelRatio || 1);
  C.width = Math.round(r.width * d); C.height = Math.round(r.height * d);
  const H = r.height;   // a la derecha va el ascensor
  G = { W:r.width, H, d, cw:$('escena').clientWidth, ch:$('escena').clientHeight, nK:-1 };
  fijarN();
  const b = Math.max(22, Math.min(34, (H - 30) / PISOS.length - 4)); $('ascensor').style.setProperty('--b', b + 'px');
  document.body.classList.toggle('ascAlto', (H - PISOS.length * (b + 4) - 12) / 2 < 54);   // si el ascensor llega abajo, el botón del menú se pone al lado
}
const P = (i, j, z = 0) => [G.cx + (i - j) * G.hw, G.oy + (i + j) * G.hh - z];
function poli(pts, color, borde = true){ X.beginPath(); X.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) X.lineTo(pts[k][0], pts[k][1]); X.closePath(); if (color){ X.fillStyle = color; X.fill(); } if (borde){ X.strokeStyle = LINEA; X.lineWidth = 1.3; X.lineJoin = 'round'; X.stroke(); } }
function caja(i, j, z, si, sj, h, arriba, izq, der){
  poli([P(i, j + sj, z), P(i + si, j + sj, z), P(i + si, j + sj, z + h), P(i, j + sj, z + h)], izq);
  poli([P(i + si, j, z), P(i + si, j + sj, z), P(i + si, j + sj, z + h), P(i + si, j, z + h)], der);
  poli([P(i, j, z + h), P(i + si, j, z + h), P(i + si, j + sj, z + h), P(i, j + sj, z + h)], arriba);
}
const enParedD = (i0, i1, z0, z1, c) => poli([P(i0, 0, z0), P(i1, 0, z0), P(i1, 0, z1), P(i0, 0, z1)], c);
const enParedI = (j0, j1, z0, z1, c) => poli([P(0, j0, z0), P(0, j1, z0), P(0, j1, z1), P(0, j0, z1)], c);
const ventanaD = (i0, i1) => { const V = G.V; enParedD(i0, i1, V * 0.95, V * 2.0, '#bfe3f0'); const m = (i0 + i1) / 2; enParedD(m - 0.05, m + 0.05, V * 0.95, V * 2.0, '#fff'); };
