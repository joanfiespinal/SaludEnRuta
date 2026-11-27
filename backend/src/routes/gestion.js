const express = require('express');
const bd = require('../data/bd');
const { requerirAutenticacion } = require('../middleware/autenticacion');
const router = express.Router();

router.get('/citas', requerirAutenticacion, (req, res) => res.json({ total: bd.citas.length, citas: bd.citas }));
router.post('/citas', (req, res) => {
  const { establecimiento_id, servicio_id, usuario, fecha } = req.body || {};
  if (!bd.establecimientos.some((e) => e.id === Number(establecimiento_id)) || !bd.servicios.some((s) => s.id === Number(servicio_id)) || !usuario || !/^\d{4}-\d{2}-\d{2}$/.test(fecha || '')) {
    return res.status(400).json({ error: 'Datos de cita inválidos' });
  }
  const cita = { id: bd.siguienteId(bd.citas), establecimiento_id: Number(establecimiento_id), servicio_id: Number(servicio_id), usuario: usuario.trim(), fecha, estado: 'solicitada' };
  bd.citas.push(cita); bd.guardar(); res.status(201).json(cita);
});
router.get('/referencias', (req, res) => res.json({ total: bd.referencias.length, referencias: bd.referencias }));
router.get('/historial', requerirAutenticacion, (req, res) => res.json({ total: bd.historial.length, historial: bd.historial.slice().reverse() }));

module.exports = router;
