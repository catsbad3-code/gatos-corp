// Gatos Corp · Billetera (prototipo, sin retiros)
// ---------- wallet (prototipo) ----------
let cuenta = null;
function abrirWallet(){
  capa(`<h2>👛 Wallet</h2>
    <p>${cuenta ? `Conectada: <b>${cuenta.slice(0, 6)}…${cuenta.slice(-4)}</b>` : 'Conecta tu wallet de Ronin para retirar $BCT cuando esté listo.'}</p>
    ${cuenta ? '' : '<button class="ok" data-conectar="1">Conectar wallet</button>'}
    <button class="ok" disabled>Retirar $BCT</button>
    <p class="nota">Esto es un prototipo. Tu saldo de ${fmt(S.bct)} $BCT se guarda solo en este navegador y todavía no se puede retirar: falta conectar el contrato de $BCT. Nunca te pediremos tu frase secreta ni tu clave privada.</p>
    <button data-cerrar style="padding:6px;color:var(--tenue)">Cerrar</button>`);
}
async function conectar(){
  const prov = (window.ronin && window.ronin.provider) || window.ethereum;
  if (!prov){ avisar('Abre el juego dentro del navegador de Ronin Wallet para conectar'); return; }
  try { const a = await prov.request({ method:'eth_requestAccounts' }); cuenta = a && a[0]; abrirWallet(); } catch (e) { avisar('No se pudo conectar la wallet'); }
}
