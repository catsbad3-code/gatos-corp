// Gatos Corp · Qué muebles hay en cada piso
// ---------- lo que hay en cada piso ----------
function cosasDelPiso(p){
  const L = [], V = G.V, HU = [], id = PISOS[p].id, add = o => { if (o.r) HU.push(o.r); Array.isArray(o) ? L.push(...o) : L.push(o); };
  // dir: hacia dónde mira sentado ('izq' abajo a la izquierda, 'der' abajo a la derecha, 'atras' de espaldas, arriba a la derecha)
  const sienta = (g, i, j, dir, z) => { const atras = dir === 'atras'; if (!g || !g.sentado) return null; g.si = i; g.sj = j; g.sz = z; if (g.estado !== 'silla') return null; g.i = i; g.j = j; g.z = z; return () => pintarGato(g.c, atras ? POSE.espaldaSienta : POSE.frenteSienta, i, j, dir !== 'izq', z + Math.abs(Math.sin(reloj * 3 + g.k)) * 1.2); };
  if (id === 'sotano'){
    const basura = Math.max(0, 12 - limpieza());
    const TR = [() => caja2(5.2 * K, 0.4 * K, 0.9), () => papel(2.2 * K, 3.4 * K), () => archivador(0.3 * K, 0.6 * K), () => vaso(3.1 * K, 6.2 * K), () => caja2(0.5 * K, 2.2 * K, 0.7), () => papel(5.4 * K, 4.8 * K), () => palet(2.2 * K, 0.4 * K), () => vaso(6.6 * K, 2.6 * K), () => papel(1.2 * K, 5.4 * K), () => caja2(6.4 * K, 5.6 * K, 0.6), () => papel(4.2 * K, 6.8 * K), () => vaso(1.8 * K, 2.4 * K)];
    TR.slice(0, basura).forEach(f => add(f()));
    add(viejo(3.2 * K, 2.8 * K));
    if (nv('trapo')) add(cubo(6.9 * K, 3.6 * K));
    if (nv('limp') >= 10) add(planta(6.8 * K, 0.5 * K));
    if (nv('escoba') >= 5) add(agua(0.5 * K, 6.8 * K));
  }
  if (id === 'oficina'){
    const sit = sitiosOfi(), a = Math.min(3, nv('amp'));
    for (let k = 0; k < mesasOfi(); k++){ const [i, j] = sit[k];
      if (!nv('mueble')){ add(mesaCaja(i, j, sienta(gatos[0], i + 0.45, j + 1.05, 'atras', V * 0.09))); continue; }
      add(escritorio(i, j, sienta(gatos[k * 2], i + 0.75, j + 1.25, 'atras', V * 0.34), false, sienta(gatos[k * 2 + 1], i + 0.75, j - 0.3, 'izq', V * 0.34))); }
    if (a >= 1) add(planta(N - 0.8, N - 0.8));
    if (a >= 2){ add(estante(0.05, N - 1.8)); if (nivelCasa() >= 1) add(agua(N - 0.8, 0.3)); }
    if (a >= 3){ add(impresora(5.6 * K, 0.3)); if (nv('escr') >= 4) add(planta(0.3, 0.3)); }
    if (nv('secre')) add(recepcion(N - 1.6, N * 0.45));
    if (a < 3) trastos(nivelCasa(), a).forEach(add);
  }
  if (id === 'cafe'){
    let s = 0;
    if (almuerzo()) for (let k = 0; k < mesasCom(); k++){ const [i, j] = MESAS_COM[k], a = gatos[s++], b = gatos[s++];
      add(mesaCom(i, j, sienta(a, i + 0.75, j + 1.25, 'atras', V * 0.32), sienta(b, i + 0.75, j - 0.3, 'izq', V * 0.32))); }
    else for (let k = 0; k < mesasCom(); k++){ const [i, j] = MESAS_COM[k]; add(mesaCom(i, j)); }
    for (let k = 0; k < sofasCafe(); k++){ const [i, j] = SOFAS_CAFE[k], a = gatos[s++], b = gatos[s++], fa = sienta(a, i + 0.5, j + 0.4, 'der', V * 0.37), fb = sienta(b, i + 0.5, j + 1.15, 'der', V * 0.37);
      add(sofa(i, j, () => { if (fa) fa(); if (fb) fb(); }, ['#8fcf9a', '#6fb07b', '#7fc08a'], 1.6)); add(mesaCentro(i + 1.05, j + 0.1, 1.4)); }
    add(estufa(1.0 * K, 0.3 * K)); add(nevera(0.25 * K, 0.3 * K)); add(encimera(2.2 * K, 0.3 * K)); add(cafetera(3.9 * K, 0.3 * K)); add(agua(6.9 * K, 1.6 * K)); add(planta(0.3 * K, 7.2 * K));
  }
  if (id === 'enfer'){
    for (let k = 0; k < camasVis(); k++){ const [i, j] = CAMAS[k], g = gatos[k] && gatos[k].cama ? gatos[k] : null;
      if (g){ g.si = i + 0.5; g.sj = j + 0.4; g.i = i + 0.5; g.j = j + 0.4; g.z = 0; } add(cama(i, j, g ? () => cabezaEnCama(g.c, i + 0.5, j + 0.42, V * 0.4) : null)); }
    add(botiquin(6.9 * K, 0.4 * K)); add(agua(6.9 * K, 1.8 * K)); add(planta(7.1 * K, 7.1 * K)); add(mesita(5.2 * K, 0.3 * K));
  }
  if (id === 'juntas'){
    add(mesaJuntas(1.9 * K, 3.2 * K)); const a0 = 1.9 * K, b0 = 3.2 * K, sillas = [0, 1, 2, 0, 1, 2].map((q, k) => [a0 + 0.45 + q * 1.6, k < 3 ? b0 - 0.6 : b0 + 1.6]);
    sillas.forEach(([i, j], k) => add(sillaJ(i, j, sienta(gatos[k], i + 0.25, j + 0.25, k < 3 ? 'izq' : 'atras', V * 0.36), k >= 3)));
    add(cafetera(6.6 * K, 0.3 * K)); add(planta(0.3 * K, 7.1 * K)); if (nv('cafe') >= 3) add(agua(0.3 * K, 0.3 * K));
  }
  if (id === 'escuela'){
    for (let k = 0; k < Math.min(8, sitiosEsc()); k++){ const [i, j] = PUPITRES[k], g = gatos[k] && gatos[k].alumno ? gatos[k] : null; add(pupitre(i, j, sienta(g, i + 0.47, j + 0.92, 'atras', V * 0.34))); }
    add(globo(6.6 * K, 0.3 * K)); add(estante(0.05, 5.2 * K)); add(planta(0.3 * K, 0.5 * K, 1)); add(planta(7.2 * K, 7.1 * K, 0));
    if (nv('libros') >= 3) add(estante(0.05, 3.6 * K));
  }
  if (id === 'server'){
    for (let k = 0; k < Math.min(12, nv('srv')); k++) add(rack(K * (0.6 + (k % 6) * 1.1), K * (1.0 + Math.floor(k / 6) * 2.4)));
    add(planta(7.2 * K, 7.1 * K));
  }
  if (id === 'ejec'){
    for (let k = 0; k < mesasEje(); k++){ const [i, j] = SITIOS_EJEC[k]; add(escritorio(i, j, sienta(gatos[k], i + 0.75, j + 1.25, 'atras', V * 0.34), true)); }
    const m = mesasEje(), sx = 6.0 * K;
    add(estante(0.05 * K, 3.6 * K)); add(trofeos(4.6 * K, 0.2 * K, Math.min(3, 1 + nv('trofeo'))));
    if (nv('trofeo') >= 3) add(trofeos(6.1 * K, 0.2 * K, 3));
    add(sofa(sx, 5.4 * K, sienta(gatos[m], sx + 0.5, 5.4 * K + 0.45, 'der', V * 0.37))); add(mesaCentro(sx + 1.05, 5.4 * K + 0.05, 0.8));
    if (nv('ejec') >= 6){ add(sofa(sx, 6.6 * K, sienta(gatos[m + 1], sx + 0.5, 6.6 * K + 0.45, 'der', V * 0.37))); add(mesaCentro(sx + 1.05, 6.6 * K + 0.05, 0.8)); }
    add(planta(7.2 * K, 0.3 * K));
  }
  if (id === 'azotea'){
    for (let k = 0; k < Math.min(12, nv('solar')); k++) add(panel(K * (0.5 + (k % 4) * 1.8), K * (0.5 + Math.floor(k / 4) * 1.6)));
    add(tanque(6.3 * K, 6.2 * K)); if (nv('antena')) add(antena(5.4 * K, 6.6 * K));
  }
  if (S.rem[id] >= 2 && id !== 'azotea' && id !== 'server' && id !== 'escuela') { add(planta(0.25 * K, 4.6 * K)); }
  revisarRejilla(p, HU);
  for (const g of gatos) if (!g.sentado || g.estado !== 'silla') L.push({ d:g.i + g.j, f:() => {
    const mov = !!(g.ruta && g.ruta.length) && !(g.espera > 0), dx = g.ti - g.tj, atras = g.ti + g.tj < -0.05, paso = mov ? Math.sin(reloj * 9 + g.k) : 0, anda = Math.abs(paso) > 0.45;
    if (Math.abs(dx) > 0.05) g.der = dx > 0;   // recuerda hacia qué lado mira al parar
    pintarGato(g.c, atras && mov ? (anda ? POSE.espaldaAnda : POSE.espalda) : anda ? POSE.frenteAnda : POSE.frente, g.i, g.j, !!g.der, 0, paso);
  } });
  return L;
}
