const express     = require('express');
const router      = express.Router();
const ctrl        = require('../controllers/appointment.controller');
const verifyToken = require('../middleware/auth.middleware');

// Todas requieren token
router.post('/',              verifyToken, ctrl.create);
router.get('/',               verifyToken, ctrl.getAll);
router.get('/mis-citas',      verifyToken, ctrl.getMyCitas);
router.put('/:id/estado',     verifyToken, ctrl.updateEstado);
router.put('/:id/cancelar',   verifyToken, ctrl.cancel);
router.delete('/:id',         verifyToken, ctrl.remove);

module.exports = router;