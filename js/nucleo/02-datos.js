// Gatos Corp · Pisos, departamentos, empleados y mejoras
// ---------- datos ----------
const PISOS = [
  { id:'sotano',  n:'Sótano',               ico:'🧹', abre:0,       precio:300 },
  { id:'oficina', n:'Sala de trading',      ico:'📈', abre:0,       precio:0 },
  { id:'escuela', n:'Escuela',              ico:'🎓', abre:1500,    precio:1200 },
  { id:'cafe',    n:'Cocina y comedor',     ico:'🍳', abre:5000,    precio:4000 },
  { id:'enfer',   n:'Enfermería',           ico:'🏥', abre:18000,   precio:12000 },
  { id:'juntas',  n:'Sala de análisis',     ico:'📊', abre:50000,   precio:35000 },
  { id:'server',  n:'Algoritmos',           ico:'🗄️', abre:150000,  precio:100000 },
  { id:'ejec',    n:'Fondos de inversión',  ico:'👔', abre:500000,  precio:350000 },
  { id:'azotea',  n:'Azotea',               ico:'☀️', abre:2000000, precio:1200000 },
];
const PI = Object.fromEntries(PISOS.map((p, k) => [p.id, k]));   // número de cada piso por su nombre
// departamentos que atienden órdenes de clientes (y cobran comisión)
const DEP = {
  ofi: { n:'Trading',    ico:'📈', emp:'escr',  p:1, precio:1.2, quien:'traders',
    trabajos:['Comprar 500 ATUN', 'Vender acciones de Banco Garra', 'Cubrir el riesgo de Café Miau', 'Cambiar divisas', 'Invertir unos ahorros', 'Abrir una cartera nueva'] },
  srv: { n:'Algoritmos', ico:'🗄️', emp:'srv',   p:6, precio:1.5, quien:'racks (luz y técnicos)',
    trabajos:['Arbitraje automático', 'Bot de alta frecuencia', 'Analizar mil gráficos', 'Ejecutar órdenes rápidas', 'Detectar fraudes'] },
  eje: { n:'Fondos',     ico:'👔', emp:'ejec',  p:7, precio:2,   quien:'gestores de fondos',
    trabajos:['Gestionar un fondo de pensiones', 'Comprar una empresa', 'Sacar a bolsa a un cliente', 'Unir dos bancos', 'Invertir en atún mundial'] },
};
// salario por día de cada tipo de empleado
const SAL = { limp:12, maestro:70, escr:90, coci:35, enfe:60, cafe:150, gere:400, srv:450, ejec:3200 };
const NOM_EMP = { gere:'Gerente', maestro:'Maestros', limp:'Limpiadores', escr:'Traders', coci:'Cocineros', enfe:'Enfermeras', cafe:'Analistas', srv:'Racks', ejec:'Gestores' };
// iconos dibujados (img/iconos.webp, 6 por fila, en este orden)
const ICONOS = ['equipo', 'ordenes', 'mercado', 'monedas', 'jefe', 'empresa', 'sotano', 'trading', 'escuela', 'cocina', 'enfermeria', 'analisis', 'algoritmos', 'fondos', 'azotea', 'candado', 'escoba', 'trapo', 'mueble', 'amp', 'compu', 'secre', 'mesa', 'sofa', 'cama', 'proy', 'srv', 'frio', 'trofeo', 'solar', 'antena', 'pupitre', 'libros', 'birrete', 'arreglo', 'regalo'];
const icono = n => { const k = ICONOS.indexOf(n); return `<i class="im" style="background-position:${k % 6 * 20}% ${Math.floor(k / 6) * 20}%"></i>`; };
const IM_PISO = { sotano:'sotano', oficina:'trading', escuela:'escuela', cafe:'cocina', enfer:'enfermeria', juntas:'analisis', server:'algoritmos', ejec:'fondos', azotea:'azotea' };
const IM_EMP = { gere:'jefe', maestro:'birrete', limp:'sotano', escr:'trading', coci:'cocina', enfe:'enfermeria', cafe:'analisis', srv:'algoritmos', ejec:'fondos' };
const CLIENTES = ['Doña Michi', 'Bigotes S.A.', 'Pescadería Ronron', 'Banco Garra', 'Café Miau', 'Hotel Siete Vidas', 'Tienda Ovillo', 'Club Ronin', 'Familia Zarpa', 'Radio Maullido', 'Pastelería Pelusa', 'Grupo Felino'];
const MEJ = [
  { id:'limp',   p:0, n:'Gatos limpiadores',   c:'Limpiadores',  pj:4,     c0:20,     r:1.13, staff:true, txt:'Edificio limpio = menos enfermos' },
  { id:'escoba', p:0, n:'Escobas nuevas',      c:'Escobas',      ico:'🧹', c0:60,     r:1.6,  txt:'Limpieza +25%' },
  { id:'trapo',  p:0, n:'Cubo y trapeador',    c:'Trapeador',    ico:'🪣', c0:300,    r:1.9,  txt:'Limpieza +25%' },
  { id:'arreglo',p:1, n:'Arreglar la casa',    c:'Arreglar',     c0:35,     r:1.9,  max:6, txt:'' },
  { id:'ropa',   p:1, n:'Ropa nueva',          c:'Ropa',         pj:12,    c0:60,     r:12,   max:2, txt:'' },
  { id:'mueble', p:1, n:'Escritorio y silla',  c:'Escritorio',   ico:'🪑', c0:80,     r:1,    max:1, txt:'Adiós a la caja: tú trabajas +20%' },
  { id:'amp',    p:1, n:'Ampliar la oficina',  c:'Ampliar',      ico:'📐', c0:1500,   r:6,    max:3, txt:'Más espacio y más escritorios' },
  { id:'escr',   p:1, n:'Traders',             c:'Traders',      pj:1,     c0:150,    r:1.15, base:3, emp:true },
  { id:'compu',  p:1, n:'Pantallas de trading',c:'Pantallas',    ico:'🖥️', c0:1500,   r:1.9,  txt:'Trading +25% y más límite' },
  { id:'secre',  p:1, n:'Secretaria',          c:'Secretaria',   ico:'📞', c0:2500,   r:1,    max:1, txt:'Firma las órdenes sola' },
  { id:'maestro',p:2, n:'Maestro',             c:'Maestros',     pj:11,    c0:400,    r:2.5,  max:3, staff:true, txt:'Los alumnos aprenden más rápido' },
  { id:'pupitre',p:2, n:'Pupitres',            c:'Pupitres',     ico:'🪑', c0:300,    r:2.2,  max:3, txt:'+2 alumnos a la vez' },
  { id:'libros', p:2, n:'Libros',              c:'Libros',       ico:'📚', c0:500,    r:2,    max:8, txt:'Aprenden +25% más rápido' },
  { id:'coci',   p:3, n:'Cocineros',           c:'Cocineros',    pj:5,    c0:150,    r:1.15, staff:true, txt:'Cada uno cocina para 6' },
  { id:'mesa',   p:3, n:'Mesas del comedor',   c:'Mesas',        ico:'🍽️', c0:300,    r:1.5,  txt:'+4 sitios para almorzar' },
  { id:'sofa',   p:3, n:'Sofás de descanso',   c:'Sofás',        ico:'🛋️', c0:250,    r:1.3,  txt:'+4 sitios de descanso' },
  { id:'cama',   p:4, n:'Camas',               c:'Camas',        ico:'🛏️', c0:1200,   r:1.6,  txt:'Cada cama cura 1 enfermo por día' },
  { id:'enfe',   p:4, n:'Enfermeras',          c:'Enfermeras',   pj:6,     c0:2500,   r:1.4,  staff:true, txt:'Curan más y evitan contagios' },
  { id:'cafe',   p:5, n:'Analistas',           c:'Analistas',    pj:7,     c0:5000,   r:1.35, staff:true, txt:'+10% a todo y mejores pronósticos' },
  { id:'gere',   p:5, n:'Gerente',             c:'Gerente',      pj:2,    c0:15000,  r:1,    max:1, staff:true, txt:'Paga las cuentas y decide asuntos por ti' },
  { id:'proy',   p:5, n:'Pantalla de datos',   c:'Datos',        ico:'📽️', c0:9000,   r:1.8,  txt:'Órdenes pagan +10%' },
  { id:'srv',    p:6, n:'Racks de servidores', c:'Racks',        ico:'🗄️', c0:30000,  r:1.13, base:15, emp:true },
  { id:'frio',   p:6, n:'Refrigeración',       c:'Frío',         ico:'❄️', c0:120000, r:1.9,  txt:'Algoritmos +25%' },
  { id:'ejec',   p:7, n:'Gestores de fondos',  c:'Gestores',     pj:9,    c0:120000, r:1.13, base:70, emp:true },
  { id:'trofeo', p:7, n:'Vitrina de trofeos',  c:'Trofeos',      ico:'🏆', c0:500000, r:1.8,  txt:'+5% a todo' },
  { id:'solar',  p:8, n:'Paneles solares',     c:'Paneles',      ico:'☀️', c0:900000, r:1.13, txt:'Venden luz: +ingreso fijo' },
  { id:'antena', p:8, n:'Antena',              c:'Antena',       ico:'📡', c0:1.5e6,  r:3,    max:6, txt:'+1 h ganando sin estar' },
];
const M = Object.fromEntries(MEJ.map(m => [m.id, m]));
// lo que se arregla con cada nivel de «Arreglar» y cómo se visten los gatos de la oficina
const ARREGLOS = ['Sacar la basura', 'Tapar las goteras', 'Arreglar la ventana', 'Pintar las paredes', 'Arreglar el piso', 'Muebles nuevos'];
const ROPAS = ['Ropa rota', 'Traje usado', 'Traje elegante'];
const HITOS = [10, 25, 50, 100, 150, 200, 300, 400];
const nvVacio = () => Object.fromEntries(MEJ.map(m => [m.id, 0]));
const remVacio = () => ({ sotano:0, oficina:0, escuela:0, cafe:0, enfer:0, juntas:0, server:0, ejec:0, azotea:0 });
const nuevo = () => ({ rem:remVacio(), bct:25, total:0, nv:nvVacio(), piso:1, vistos:2, acc:0, mh:[],
  st:{ hechos:0, aceptados:0, nominas:0, eventos:0, bolsa:0, ganado:0, mejorDia:0, ops:0, mejorOp:0, sinHambre:0 },
  ofertas:[], activos:[], dia:1, diaT:0, hoy:{ in:0, out:0 }, ayer:null, deuda:0, impagos:0, aumentos:{ ofi:0, srv:0, eje:0 }, enf:{}, hambre:0, comidos:0, comidaHoy:0, pausas:'normales', pos:{}, mk:null, ver:10, alumnos:[], pisos:['oficina'], tuto:0,
  animo:0, pend:null, efectos:[], rep:50, horario:'normal', marketing:'nada', prestamo:null, imp:null, ganImp:0, estrellas:{ ofi:0, srv:0, eje:0 }, premio:0, autoAcepta:true, media:0, cuanto:1, last:Date.now() });
let S = nuevo();
try {
  const g = JSON.parse(localStorage.getItem('gatoscorp-v3'));
  if (g) S = Object.assign(nuevo(), g, { rem:Object.assign(remVacio(), g.rem), nv:Object.assign(nvVacio(), g.nv), st:Object.assign(nuevo().st, g.st), aumentos:Object.assign(nuevo().aumentos, g.aumentos), estrellas:Object.assign(nuevo().estrellas, g.estrellas) });
  else { const v = JSON.parse(localStorage.getItem('gatoscorp-v2')); if (v){ S.bct = (v.bct || 0) + 40; S.total = v.total || 0; Object.keys(S.nv).forEach(k => { if (v.nv && v.nv[k] !== undefined) S.nv[k] = v.nv[k]; }); S.nv.limp = Math.max(2, S.nv.limp); S.rem = Object.assign(remVacio(), v.rem); S.acc = v.acc || 0; } }
} catch (e) {}
if ((S.ver || 0) < 6){ S.ver = 6; S.mh = []; S.nv.escr = Math.max(2, S.nv.escr || 0); S.enf = S.enf || {}; S.pos = {}; S.ofertas = S.ofertas.filter(o => DEP[o.dep]); S.activos = S.activos.filter(o => DEP[o.dep]); if (S.evento && !DEP[S.evento.dep]) S.evento = null; S.estrellas = Object.assign({ ofi:0, srv:0, eje:0 }, S.estrellas); delete S.estrellas.limp; S.aumentos = Object.assign({ ofi:0, srv:0, eje:0 }, S.aumentos); delete S.aumentos.limp; S.st = Object.assign({ ops:0, mejorOp:0, sinHambre:0 }, S.st); }
if ((S.ver || 0) < 7){ S.ver = 7; S.nv.amp = 3; S.nv.mueble = 1; }   // partidas viejas ya tienen la oficina grande
if ((S.ver || 0) < 8){ S.ver = 8; if (S.piso >= PI.escuela) S.piso++; if (S.vistos > PI.escuela) S.vistos++; }   // la escuela se metió entre la oficina y la cocina
if ((S.ver || 0) < 9){ S.ver = 9; const a = S.nv.amp; S.nv.arreglo = a >= 2 ? 6 : a ? 3 : 0; S.nv.ropa = Math.min(2, a); }   // quien ya creció no vuelve al cuarto en ruinas
// los pisos ahora se compran: quien ya los tenía abiertos los conserva y no repite el tutorial
if ((S.ver || 0) < 10){ S.ver = 10; S.pisos = PISOS.filter(x => S.total >= x.abre && x.id !== 'sotano' || x.id === 'oficina' || x.id === 'sotano' && (S.nv.limp > 0 || S.total > 300)).map(x => x.id); S.tuto = S.total > 300 ? 99 : 0; }
if (!Array.isArray(S.pisos)) S.pisos = ['oficina'];
const save = () => { S.last = Date.now(); try { localStorage.setItem('gatoscorp-v3', JSON.stringify(S)); } catch (e) {} };
