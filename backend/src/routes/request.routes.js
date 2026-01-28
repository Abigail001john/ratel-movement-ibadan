const express = require('express');
const { body } = require('express-validator');
const requestController = require('../controllers/request.controller');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth.middleware');

const router = express.Router();

// Validation
const createRequestValidation = [
  body('requesterName').trim().notEmpty(),
  body('requesterPhone').matches(/^(\+234|0)[789]\d{9}$/),
  body('requesterEmail').optional().isEmail(),
  body('location').trim().notEmpty(),
  body('issueType').trim().notEmpty(),
  body('description').trim().notEmpty().isLength({ min: 20 })
];

// Public routes
router.post('/', createRequestValidation, requestController.createRequest);
router.get('/track/:uuid', requestController.trackRequest);

// Authenticated routes
router.get('/', authenticate, requestController.getAllRequests);
router.get('/:id', authenticate, requestController.getRequestById);

// Coordinator/Admin routes
router.put('/:id', 
  authenticate, 
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  requestController.updateRequest
);

router.post('/:id/approve',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  requestController.approveRequest
);

router.post('/:id/reject',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  requestController.rejectRequest
);

module.exports = router;
