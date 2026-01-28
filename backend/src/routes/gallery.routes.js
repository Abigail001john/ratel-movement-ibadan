const express = require('express');
const galleryController = require('../controllers/gallery.controller');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth.middleware');
const upload = require('../middleware/upload.middleware');

const router = express.Router();

// Public routes
router.get('/', optionalAuth, galleryController.getAllPhotos);

// Authenticated routes
router.post('/', authenticate, upload.single('photo'), galleryController.uploadPhoto);
router.delete('/:id', authenticate, galleryController.deletePhoto);

// Admin routes
router.put('/:id/feature', 
  authenticate, 
  authorize('STATE_COORDINATOR', 'ADMIN'),
  galleryController.toggleFeatured
);

router.put('/:id/approve',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  galleryController.approvePhoto
);

module.exports = router;
