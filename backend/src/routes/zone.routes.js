const express = require('express');
const zoneController = require('../controllers/zone.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

// Public routes
router.get('/', zoneController.getAllZones);
router.get('/:id', zoneController.getZoneById);

// Admin routes
router.post('/',
  authenticate,
  authorize('STATE_COORDINATOR', 'ADMIN'),
  zoneController.createZone
);

router.put('/:id',
  authenticate,
  authorize('STATE_COORDINATOR', 'ADMIN'),
  zoneController.updateZone
);

module.exports = router;
