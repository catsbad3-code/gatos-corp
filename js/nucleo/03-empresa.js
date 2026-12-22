// Gatos Corp · Estado guardado y cálculos de la empresa
// ---------- la lógica de la empresa ----------
const nv = id => S.nv[id] || 0;
const hitos = n => HITOS.filter(h => n >= h).length;
const extra = { limp:() => (1 + 0.25 * nv('escoba')) * (1 + 0.25 * nv('trapo')), escr:() => (1 + 0.25 * nv('compu')) * (1 + 0.05 * nv('arreglo')) * (1 + 0.1 * nv('ropa')), srv:() => 1 + 0.25 * nv('frio'), ejec:() => 1 };
const ESTILOS = ['Básico', 'Moderno', 'Elegante', 'De lujo'];
const COSTE_REM = [800, 6000, 5000, 20000, 40000, 120000, 500000, 2e6, 8e6];
const costeRem = p => COSTE_REM[p] * [1, 15, 180][S.rem[PISOS[p].id]];
const remDe = id => 2 ** S.rem[PISOS[M[id].p].id];
const QUE_REM = { sotano:'Limpieza x2', oficina:'Trading x2', escuela:'Aprenden x2', cafe:'Comedor y descanso +50%', enfer:'Curan el doble', juntas:'+15% a todo', server:'Algoritmos x2', ejec:'Fondos x2', azotea:'Venta de luz x2' };
const gatosTotal = () => nv('gere') + nv('maestro') + nv('limp') + nv('escr') + nv('ejec') + nv('coci') + nv('enfe') + nv('cafe') + Math.ceil(nv('srv') / 4);
// enfermos: siguen cobrando pero no trabajan
const enfDe = id => Math.min(nv(id), S.enf[id] || 0);
const nvEff = id => Math.max(0, nv(id) - enfDe(id));
const totalEnf = () => Object.keys(S.enf).reduce((a, k) => a + enfDe(k), 0);
const higiene = () => Math.min(1, (limpieza() * 2 + 6) / Math.max(1, gatosTotal()));
// el almuerzo
const ALM0 = 50, ALM1 = 68;
const almuerzo = () => S.diaT >= ALM0 && S.diaT < ALM1;
const comedor = () => abierto(PI.cafe) ? Math.min(6 * nvEff('coci'), 6 + 4 * nv('mesa')) * (1 + 0.5 * S.rem.cafe) : 0;
const PAUSAS = { cortas:{ n:'Cortas', t:'+10% trabajo · −10% felicidad · más enfermos', ritmo:1.1, fel:-0.1, enf:0.015 }, normales:{ n:'Normales', t:'Pausas normales', ritmo:1, fel:0, enf:0 }, largas:{ n:'Largas', t:'−10% trabajo · +10% felicidad · menos enfermos', ritmo:0.9, fel:0.1, enf:-0.01 } };
const descanso = () => Math.round((12 + 4 * nv('sofa') + (abierto(PI.cafe) ? 4 + 2 * nv('mesa') : 0)) * (1 + 0.5 * S.rem.cafe) * (S.pausas === 'largas' ? 1.25 : S.pausas === 'cortas' ? 0.8 : 1));
function felicidad(){ const g = Math.max(1, gatosTotal()), q = descanso() / g; let f = 0.5 + 0.5 * Math.min(1, q) + 0.25 * Math.max(0, Math.min(1, (q - 1) / 0.5)); f += S.animo + HORARIOS[S.horario].fel + PAUSAS[S.pausas].fel + (S.premio > 0 ? 0.1 : 0) + (S.dobleDias > 0 ? 0.12 : 0) - (S.diaT >= ALM1 ? S.hambre * 0.2 : 0) - (higiene() < 0.6 ? 0.1 : 0); if (S.deuda > 0) f -= 0.3; return Math.max(0.2, Math.min(1.4, f)); }
const multi = () => (1 + 0.15 * S.rem.juntas) * (1 + 0.1 * nvEff('cafe')) * (1 + 0.05 * nv('trofeo')) * (1 + 0.1 * S.acc) * felicidad();
// decisiones del jefe
const HORARIOS = { normal:{ n:'Normal', t:'Todo normal', ritmo:1, fel:0, sal:1 }, extra:{ n:'Horas extra', t:'+30% trabajo · −15% felicidad · salarios +20%', ritmo:1.3, fel:-0.15, sal:1.2 }, corta:{ n:'Semana corta', t:'−15% trabajo · +15% felicidad', ritmo:0.85, fel:0.15, sal:1 } };
const MARKETING = { nada:{ n:'Nada', t:'Sin gasto', ofertas:1, rep:0, coste:() => 0 }, folletos:{ n:'Folletos', t:'Más clientes · +1 ⭐ al día', ofertas:0.7, rep:1, coste:() => 30 + nomina() * 0.08 }, tele:{ n:'Anuncio en TV', t:'Muchos más clientes y VIP · +3 ⭐ al día', ofertas:0.5, rep:3, coste:() => 300 + nomina() * 0.25 } };
const pagoRep = () => 0.6 + S.rep / 100 * 0.8;
const ALQUILER = [15, 40, 25, 120, 300, 700, 1800, 4500, 10000];
const enUso = k => k === 1 || MEJ.some(m => m.p === k && nv(m.id) > 0);
const alquiler = () => PISOS.reduce((a, P0, k) => a + (abierto(k) && enUso(k) ? ALQUILER[k] : 0), 0);
const NOMBRES = ['Michi', 'Garfio', 'Pelusa', 'Bigotes', 'Luna', 'Tigre', 'Nieve', 'Canela', 'Simba', 'Kira', 'Oreo', 'Manchas', 'Sombra', 'Chispa'];
// efectos de supervisión que frenan un departamento un rato
const frenoDe = d => S.efectos.filter(e => e.dep === d && e.fin > Date.now()).reduce((a, e) => a * e.f, 1);
const yo = d => d === 'ofi' ? (nv('mueble') ? 1.2 : 1) : 0;
const ritmo = d => { const D = DEP[d], id = D.emp; return M[id].base * (nvEff(id) + yo(d)) * (almuerzo() ? 0.25 : 1) * PAUSAS[S.pausas].ritmo * 2 ** hitos(nv(id)) * extra[id]() * remDe(id) * multi() * frenoDe(d) * HORARIOS[S.horario].ritmo * (1 + 0.08 * S.estrellas[d]) * (1 + 0.1 * nivelCurso(d)); };
const ventaLuz = () => nv('solar') * 450 * 2 ** hitos(nv('solar')) * 2 ** S.rem.azotea * (1 + 0.1 * S.acc);
const depDeEmp = id => Object.keys(DEP).find(d => DEP[d].emp === id);
const salarioEmp = id => { const d = depDeEmp(id); return SAL[id] * (1 + (d ? S.aumentos[d] : 0)) * HORARIOS[S.horario].sal; };
const salarioDe = d => salarioEmp(DEP[d].emp);
const nomina = () => Object.keys(SAL).reduce((a, id) => a + nv(id) * salarioEmp(id), 0) + Object.keys(DEP).reduce((a, d) => a + 2 * S.estrellas[d] * salarioDe(d), 0);
const costeSeguro = () => S.seguro ? Math.round(nomina() * 0.04 + 25) : 0;
const cuentas = () => ({ sal:nomina(), alq:alquiler(), pub:MARKETING[S.marketing].coste(), pre:S.prestamo ? S.prestamo.cuota : 0, com:S.comidaHoy || 0, seg:costeSeguro(), soc:S.socio ? Math.round(S.hoy.in * 0.15) : 0 });
const totalCuentas = c => c.sal + c.alq + c.pub + c.pre + (c.com || 0) + (c.seg || 0) + (c.soc || 0);
const DIA = 120;  // segundos que dura un día de trabajo
const horasFuera = () => 2 + nv('antena');
// un piso está abierto si lo compraste; se puede comprar cuando la empresa ganó lo suficiente y el de abajo ya es tuyo
const abierto = p => S.pisos.includes(PISOS[p].id);
const previoDe = p => p >= 2 ? p - 1 : 1;
const listo = p => !abierto(p) && S.total >= PISOS[p].abre && abierto(previoDe(p));
function comprarPiso(p){
  if (!listo(p)) return; if (PAGO.activo) return pagarItem(itemPiso(p), PISOS[p].n);
  if (S.bct < PISOS[p].precio) return; S.bct -= PISOS[p].precio; S.hoy.out += PISOS[p].precio;
  S.pisos.push(PISOS[p].id); S.piso = p; avisar(`🎉 ¡Compraste ${PISOS[p].n}!`); fiesta(80); armarGatos(); pintarPiso();
}
const depAbierto = d => abierto(DEP[d].p) && (nv(DEP[d].emp) > 0 || d === 'ofi');
const capacidad = d => 2 + Math.floor(S.rem[PISOS[DEP[d].p].id] / 2);
function costeDe(m, k){ const n = nv(m.id); let t = 0; for (let q = 0; q < k; q++) t += Math.ceil(m.c0 * m.r ** (n + q)); return t; }
const pagaBct = m => PAGO.activo && m.id === 'amp';   // ampliar la oficina se paga con BCT
function cuantos(m){ if (pagaBct(m)) return nv('mueble') && nv('amp') < 3 ? 1 : 0; let tope = m.max ? m.max - nv(m.id) : 1e9; if (m.id === 'escr') tope = Math.min(tope, capOfi() - nv('escr')); if (m.id === 'amp' && !nv('mueble')) tope = 0; if (tope <= 0) return 0; if (S.cuanto !== 'max') return Math.min(S.cuanto, tope); let k = 0; while (k < tope && costeDe(m, k + 1) <= S.bct) k++; return Math.max(1, k); }
function ganar(v){ S.bct += v; S.total += v; S.st.ganado += v; S.hoy.in += v; }
const accionesPosibles = () => Math.floor(4 * Math.sqrt(S.total / 1e6));
