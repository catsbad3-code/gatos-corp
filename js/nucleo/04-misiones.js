// Gatos Corp · Misiones (también las infinitas)
// ---------- misiones ----------
const MISIONES = [
  ['Firma la orden de un cliente',         () => S.st.aceptados, 1, 30],
  ['Haz una operación en el Mercado',      () => S.st.ops, 1, 50],
  ['Termina 3 órdenes',                    () => S.st.hechos, 3, 80],
  ['Ten 5 traders',                        () => nv('escr'), 5, 200],
  ['Paga las cuentas de un día',           () => S.st.nominas, 1, 100],
  ['Gana 300 en una operación',            () => S.st.mejorOp, 300, 400],
  ['Compra la cocina',                       () => abierto(PI.cafe) ? 1 : 0, 1, 600],
  ['Que todos almuercen un día',           () => S.st.sinHambre, 1, 800],
  ['Contrata una secretaria',              () => nv('secre'), 1, 1500],
  ['Compra la enfermería',                   () => abierto(PI.enfer) ? 1 : 0, 1, 2000],
  ['Resuelve 5 asuntos como jefe',         () => S.st.eventos, 5, 2500],
  ['Llega a 70 de reputación',             () => S.rep, 70, 3000],
  ['Compra la sala de análisis',             () => abierto(PI.juntas) ? 1 : 0, 1, 5000],
  ['Termina 25 órdenes',                   () => S.st.hechos, 25, 6000],
  ['Elige un empleado del mes',            () => S.st.mes ? 1 : 0, 1, 4000],
  ['Remodela un piso',                     () => Object.values(S.rem).some(v => v >= 1) ? 1 : 0, 1, 8000],
  ['Gana 10K en una operación',            () => S.st.mejorOp, 10000, 15000],
  ['Compra la sala de algoritmos',           () => abierto(PI.server) ? 1 : 0, 1, 25000],
  ['Gana 50K en un solo día',              () => S.st.mejorDia, 50000, 40000],
  ['Compra fondos de inversión',             () => abierto(PI.ejec) ? 1 : 0, 1, 100000],
  ['Termina 100 órdenes',                  () => S.st.hechos, 100, 150000],
  ['Compra la azotea',                       () => abierto(PI.azotea) ? 1 : 0, 1, 500000],
  ['Deja un piso de lujo',                 () => Object.values(S.rem).some(v => v >= 3) ? 1 : 0, 1, 800000],
  ['Cumple una meta de la junta',          () => S.st.metas || 0, 1, 3000],
  ['Contrata un gerente',                  () => nv('gere'), 1, 20000],
  ['Sal a bolsa una vez',                  () => S.st.bolsa, 1, 2e6],
];
function mision(k){
  if (k < MISIONES.length){ const [t, f, meta, prem] = MISIONES[k]; return { t, v:f(), meta, prem:Math.round(prem * 0.5) }; }
  const e = k - MISIONES.length, tipo = e % 4, n = Math.floor(e / 4);
  if (tipo === 0){ const meta = 1e5 * 4 ** n; return { t:`Gana ${fmt(meta)} en un solo día`, v:S.st.mejorDia, meta, prem:meta * 0.5 }; }
  if (tipo === 1){ const meta = 150 * 2 ** n; return { t:`Termina ${fmt(meta)} órdenes`, v:S.st.hechos, meta, prem:2e5 * 3 ** n }; }
  if (tipo === 2){ const meta = 2 + 2 * n; return { t:`Cumple ${meta} metas de la junta`, v:S.st.metas || 0, meta, prem:1e5 * 3 ** n }; }
  const meta = 1 + n; return { t:`Llega al año ${meta + 1} de la empresa`, v:anio() - 1, meta, prem:3e5 * 3 ** n };
}
function visibles(){ const r = []; for (let k = 0; r.length < 3 && k < 500; k++) if (!S.mh.includes(k)) r.push(k); return r; }
const listas = () => visibles().filter(k => { const m = mision(k); return m.v >= m.meta; }).length;
