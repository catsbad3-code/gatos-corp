// Gatos Corp · Meta de la junta, cursos y noticias
// ---------- la junta de accionistas pone una meta cada 5 días ----------
function nuevaMeta(){ const base = Math.max(400, (S.ayer ? Math.max(0, S.ayer.in) : 0) * 5 * 1.15, (S.meta ? S.meta.obj * 1.1 : 0)); S.meta = { obj:Math.round(base), ini:S.total, dia0:S.dia, fin:S.dia + 5 }; }
const DIAS_ANIO = 30;
const anio = () => Math.floor((S.dia - 1) / DIAS_ANIO) + 1;
const avanceMeta = () => S.meta ? Math.max(0, S.total - S.meta.ini) : 0;
function revisarMeta(){
  if (!S.meta){ nuevaMeta(); return; }
  if (S.dia < S.meta.fin) return;
  const ok = avanceMeta() >= S.meta.obj;
  if (ok){ const b = Math.round(S.meta.obj * 0.1); S.bct += b; cambiarRep(6); S.animo += 0.05; S.st.metas = (S.st.metas || 0) + 1; setTimeout(() => { avisar(`🏆 ¡Cumpliste la meta de la junta! Bono de ${fmt(b)} monedas y +6 ⭐`); fiesta(80); }, 4500); }
  else { cambiarRep(-6); setTimeout(() => avisar(`📉 No cumpliste la meta de la junta (${fmt(avanceMeta())} de ${fmt(S.meta.obj)}). −6 ⭐`), 4500); }
  S.meta = null; nuevaMeta(); if (!ok) S.meta.obj = Math.round(S.meta.obj * 0.85);
}
// cursos para cada departamento
const nivelCurso = d => (S.form || {})[d] || 0;
const costeCurso = d => Math.round((nv(DEP[d].emp) * salarioDe(d) * 1.5 + 100) * (1 + nivelCurso(d)) ** 1.6);
function darCurso(d){ const c = costeCurso(d); if (S.bct < c) return; S.bct -= c; S.hoy.out += c; S.form = S.form || {}; S.form[d] = nivelCurso(d) + 1; efecto(d, 0.5, 30); avisar(`🎓 Los ${DEP[d].quien} están en un curso: 30 s más lentos y luego +10% para siempre`); pintarVista(); }
// noticias que mueven el mercado
const NOTICIAS = {
  ATUN:[['Récord de pesca: hay atún para todos', -1], ['Los gatos de Japón compran más atún', 1], ['Tormenta en el mar: llegan menos barcos', 1], ['Nueva ley limita la pesca de atún', 1], ['Baja el precio del combustible de los barcos', -1]],
  OVI:[['Ovillo Corp lanza un ovillo que no se enreda', 1], ['Falta lana en las granjas', 1], ['Encuentran ovillos defectuosos', -1], ['Los gatos prefieren láseres este año', -1]],
  MIAU:[['Un famoso gato dice que comprará Miau Coin', 1], ['Hackean un banco de Miau Coin', -1], ['Las tiendas empiezan a aceptar Miau Coin', 1], ['El gobierno estudia prohibir Miau Coin', -1]],
};
function noticia(){
  if (!S.mk) return; const a = azar(Object.keys(NOTICIAS)), [t, dir] = azar(NOTICIAS[a]), m = S.mk[a];
  m.tend = Math.random() < 0.7 ? dir : [-1, 0, 1][Math.floor(Math.random() * 3)]; m.tt = 20 + Math.random() * 15; m.pron = dir;   // las noticias aciertan 7 de cada 10 veces
  S.noticias = [{ t, a, dir, dia:S.dia }].concat(S.noticias || []).slice(0, 3);
  avisar(`📰 ${t} (${a} ${dir > 0 ? '📈' : '📉'})`); if (tab === 'mer') pintarVista();
}
