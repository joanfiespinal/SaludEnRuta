const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/establecimientos');
const { completo, parcial } = require('../middleware/validarEstablecimiento');
const { requerirAutenticacion } = require('../middleware/autenticacion');

router.get('/', ctrl.listar);
router.get('/:id', ctrl.obtener);
router.post('/', requerirAutenticacion, completo, ctrl.crear);
router.patch('/:id', requerirAutenticacion, parcial, ctrl.actualizar);
router.delete('/:id', requerirAutenticacion, ctrl.eliminar);

module.exports = router;
