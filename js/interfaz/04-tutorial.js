// Gatos Corp · Tutorial para empezar
// ---------- pasos guiados: cada uno se cumple jugando y da un pequeño premio ----------
const TUTO = [
  { t:'¡Bienvenido, jefe! Toca 📄 Órdenes y firma la orden de un cliente.', ok:() => S.st.aceptados >= 1, el:'[data-tab="con"]', prem:10 },
  { t:'Tú mismo haces la orden en tu laptop. Espera a terminarla para cobrar.', ok:() => S.st.hechos >= 1, prem:10 },
  { t:'Ahorra 80 monedas y compra un escritorio en 👥 Equipo.', ok:() => nv('mueble') >= 1, el:'[data-tab="per"]', prem:20 },
  { t:'Contrata a tu primer trader en 👥 Equipo (o mándalo a la escuela cuando la tengas).', ok:() => nv('escr') >= 1 || S.alumnos.some(a => a.id === 'escr'), el:'[data-tab="per"]', prem:30 },
  { t:'Al final del día llegan las cuentas. Págalas con el botón de abajo.', ok:() => S.st.nominas >= 1, el:'#bJefe', prem:30 },
  { t:'Prueba el 📈 Mercado: compra si crees que sube y vende si crees que baja.', ok:() => S.st.ops >= 1, el:'[data-tab="mer"]', prem:30 },
  { t:'Amplía la oficina en 👥 Equipo para que quepan más traders.', ok:() => nv('amp') >= 1, el:'[data-tab="per"]', prem:100 },
  { t:'Compra tu primer piso nuevo: toca un 🔒 del ascensor y pulsa «Comprar el piso».', ok:() => S.pisos.length >= 2, el:'#ascensor', prem:150 },
];
function marcarGuia(sel){ document.querySelectorAll('.guia').forEach(e => { if (!sel || !e.matches(sel)) e.classList.remove('guia'); }); if (sel) document.querySelectorAll(sel).forEach(e => e.classList.add('guia')); }
function tutorial(){
  const caja = $('tuto'); if (!caja) return;
  if (S.tuto >= TUTO.length){ caja.style.display = 'none'; marcarGuia(null); return; }
  const paso = TUTO[S.tuto];
  if (paso.ok()){
    S.bct += paso.prem; S.tuto++; fiesta(30);
    avisar(S.tuto >= TUTO.length ? '🎓 ¡Tutorial terminado! Ya sabes ser el jefe' : `✅ ¡Bien hecho! +${paso.prem} monedas`);
    tutorial.k = null; return tutorial();
  }
  caja.style.display = 'block';
  if (tutorial.k !== S.tuto){ tutorial.k = S.tuto; caja.innerHTML = `<div class="fila"><b>📘 Tutorial ${S.tuto + 1}/${TUTO.length}</b><button data-tuto-saltar="1">Saltar</button></div><p>${paso.t}</p>`; }
  marcarGuia(paso.el || null);
}
function saltarTutorial(){ S.tuto = 99; marcarGuia(null); $('tuto').style.display = 'none'; avisar('📘 Tutorial cerrado'); }
