// Gatos Corp · Escuela: clases para gatos principiantes
// ---------- un alumno estudia un oficio y al graduarse entra a trabajar en la empresa ----------
// s: segundos de clase. La matrícula cuesta la mitad que contratar a un gato ya preparado.
const CLASES = { limp:{ n:'Limpieza', s:30 }, escr:{ n:'Trading', s:60 }, coci:{ n:'Cocina', s:45 }, enfe:{ n:'Enfermería', s:75 }, cafe:{ n:'Análisis', s:90 }, ejec:{ n:'Fondos', s:120 } };
const estudian = id => S.alumnos.filter(a => a.id === id).length;
const sitiosEsc = () => 2 + 2 * nv('pupitre');
const ritmoEsc = () => (nvEff('maestro') ? 0.5 + 0.5 * nvEff('maestro') : 0.5) * (1 + 0.25 * nv('libros')) * 2 ** S.rem.escuela;
const costeClase = id => Math.ceil(M[id].c0 * M[id].r ** (nv(id) + estudian(id)) * 0.5);
const faltaClase = a => Math.max(0, CLASES[a.id].s - a.h) / ritmoEsc();
// por qué no se puede matricular (o '' si se puede)
function trabaClase(id){
  if (!abierto(M[id].p)) return 'Piso cerrado';
  if (S.alumnos.length >= sitiosEsc()) return 'Sin pupitres';
  if (id === 'escr' && nv('escr') + estudian('escr') >= capOfi()) return 'Oficina llena';
  return '';
}
function matricular(id){
  if (!CLASES[id] || trabaClase(id)) return; const c = costeClase(id); if (S.bct < c) return;
  S.bct -= c; S.hoy.out += c; const n = azar(NOMBRES); S.alumnos.push({ id, h:0, n });
  avisar(`🎒 ${n} empieza la clase de ${CLASES[id].n}`); armarGatos(); pintarVista();
}
// avanza las clases y devuelve los que se graduaron
function estudiar(dt){
  if (!S.alumnos.length) return []; const r = ritmoEsc(), listos = [];
  S.alumnos = S.alumnos.filter(a => {
    a.h = Math.min(CLASES[a.id].s, a.h + r * dt); if (a.h < CLASES[a.id].s) return true;
    if (a.id === 'escr' && nv('escr') >= capOfi()) return true;   // espera a que haya sitio en la oficina
    S.nv[a.id]++; listos.push(a); return false;
  });
  return listos;
}
function escuela(dt){
  const listos = estudiar(dt); if (!listos.length) return;
  const a = listos[0]; avisar(listos.length > 1 ? `🎓 ¡Se graduaron ${listos.length} alumnos y ya trabajan contigo!` : `🎓 ¡${a.n} se graduó en ${CLASES[a.id].n} y ya trabaja contigo!`);
  fiesta(50); armarGatos(); if (tab === 'per') pintarVista();
}
function vistaEscuela(){
  const al = S.alumnos.map((a, k) => `<div class="linea"><span class="e">${icono('pupitre')}</span><div class="t"><b>${a.n} · ${CLASES[a.id].n}</b><small data-alt="${k}"></small><div class="barra verde"><i data-alu="${k}"></i></div></div></div>`).join('');
  return `<div class="titulo" style="margin-top:8px"><b>Clases para principiantes</b><span class="chip">🎒 ${S.alumnos.length} de ${sitiosEsc()}</span></div>
    <div class="filas">${al}${Object.keys(CLASES).map(id => `<div class="linea"><span class="e">${icono(IM_EMP[id])}</span><div class="t"><b>Clase de ${CLASES[id].n}</b><small>${tiempo(CLASES[id].s / ritmoEsc())} · al graduarse entra a: ${NOM_EMP[id]}</small></div><button class="btnN" data-clase="${id}"></button></div>`).join('')}
    <small style="color:var(--tenue)">La clase cuesta la mitad que contratar. ${nv('maestro') ? 'Más maestros y libros = aprenden más rápido.' : 'Sin maestro aprenden solos, a la mitad de velocidad.'}</small></div>`;
}
function actualizarEscuela(){
  document.querySelectorAll('[data-alu]').forEach(e => { const a = S.alumnos[+e.dataset.alu]; if (a) e.style.width = a.h / CLASES[a.id].s * 100 + '%'; });
  document.querySelectorAll('[data-alt]').forEach(e => { const a = S.alumnos[+e.dataset.alt]; if (a) e.textContent = a.h >= CLASES[a.id].s ? 'Espera sitio: amplía la oficina' : `Se gradúa en ${tiempo(faltaClase(a))}`; });
  document.querySelectorAll('[data-clase]').forEach(b => { const id = b.dataset.clase, t = trabaClase(id), c = costeClase(id); b.disabled = !!t || S.bct < c; b.textContent = t || fmt(c); });
}
