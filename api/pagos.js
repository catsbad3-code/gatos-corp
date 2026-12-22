'use strict';
// Gatos Corp · /api/pagos — estado, cuenta, cotizar y confirmar
const N = require('./_nucleo');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const b = req.method === 'POST' ? (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {}) : req.query || {};
    const a = String(b.accion || 'estado');
    if (!N.activo()) return res.status(a === 'estado' ? 200 : 503).json(a === 'estado' ? { activo:false } : { error:'apagado' });
    await N.limite(String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() || 'x');
    if (a === 'estado') return res.status(200).json(await N.estado());
    if (a === 'confirmar' && req.method === 'POST') return res.status(200).json(await N.confirmar(String(b.id || ''), String(b.tx || '').trim().toLowerCase()));
    const w = N.norm(b.w); if (!N.dirOk(w)) return res.status(400).json({ error:'datos' });
    if (a === 'cuenta') return res.status(200).json(await N.cuenta(w));
    if (a === 'cotizar' && req.method === 'POST') return res.status(200).json(await N.cotizar(w, String(b.item || '')));
    return res.status(400).json({ error:'datos' });
  } catch (e) {
    if (e instanceof N.Fallo) return res.status(e.estado).json({ error:e.message });
    console.error('[pagos]', e); return res.status(500).json({ error:'servidor' });
  }
};
