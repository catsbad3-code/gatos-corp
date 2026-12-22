// Gatos Corp · Lo que se gana mientras no estás
// ---------- mientras no estabas ----------
{
  const fuera = Math.min(horasFuera() * 3600, (Date.now() - S.last) / 1000);
  if (fuera > 30 && S.total > 0){
    let gan = 0, hechos = 0;
    // los contratos firmados se terminan
    S.activos.forEach(c => { gan += c.pago; hechos++; }); S.activos = []; S.st.hechos += hechos;
    const grad = estudiar(fuera).length;   // las clases siguen
    // con secretaria la empresa sigue firmando y pagando sola
    let extra = 0; if (nv('secre') && S.autoAcepta && S.media > 0) extra = S.media * fuera * 0.6;
    const luz = ventaLuz() * fuera; gan += extra + luz; ganar(gan);
    capa(`<div style="font-size:54px">😺</div><h2>¡Bienvenido, jefe!</h2><p>Estuviste fuera ${tiempo(fuera)}.</p>
      <div class="filas" style="text-align:left">${hechos ? `<div class="linea"><span class="e">✅</span><div class="t"><b>${hechos} contratos terminados</b></div></div>` : ''}${grad ? `<div class="linea"><span class="e">🎓</span><div class="t"><b>${grad} ${grad > 1 ? 'alumnos se graduaron' : 'alumno se graduó'}</b><small>Ya trabajan en la empresa</small></div></div>` : ''}${extra ? `<div class="linea"><span class="e">📞</span><div class="t"><b>La secretaria siguió firmando</b><small>Ganancia después de salarios</small></div></div>` : ''}${luz ? `<div class="linea"><span class="e">☀️</span><div class="t"><b>La azotea vendió luz</b></div></div>` : ''}</div>
      <h2><span class="mon"></span> +${fmt(gan)} monedas</h2>${nv('secre') ? '' : '<p class="nota">Contrata una secretaria en la oficina para que la empresa siga firmando contratos sin ti.</p>'}<button class="ok" data-cerrar>¡A supervisar!</button>`);
  }
  else if (!S.total && !S.st.aceptados) capa(`<div style="font-size:54px">💻</div><h2>Gatos Corp</h2><p>Empiezas <b>solo</b>, en una casa en ruinas, con la ropa rota, una caja y una laptop. Haz trading, gana tus primeras monedas y convierte tu cuarto en una gran empresa.</p>
    <div class="filas" style="text-align:left"><div class="linea"><span class="e">📄</span><div class="t"><b>Firma órdenes de clientes</b><small>Al principio las haces tú. Luego contratas traders</small></div></div><div class="linea"><span class="e">📐</span><div class="t"><b>Crece poco a poco</b><small>Arregla la casa, compra ropa y un escritorio, amplía la oficina y abre pisos nuevos</small></div></div><div class="linea"><span class="e">📈</span><div class="t"><b>Opera en el Mercado</b><small>Compra si crees que sube, vende si crees que baja</small></div></div><div class="linea"><span class="e">🍳</span><div class="t"><b>Cuida a tu gente</b><small>Comida, descansos y enfermería. Si no, se enferman</small></div></div><div class="linea"><span class="e">💰</span><div class="t"><b>Paga los salarios</b><small>Al final de cada día paga la nómina. Si no alcanza, se enojan</small></div></div><div class="linea"><span class="e">🔔</span><div class="t"><b>Supervisa y decide</b><small>Aumentos, quejas, inspectores, rivales, cumpleaños, horario, publicidad, impuestos…</small></div></div></div>
    <button class="ok" data-cerrar>¡A dirigir!</button>`);
}
