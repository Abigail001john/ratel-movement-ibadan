const express = require('express');
const userController = require('../controllers/user.controller');
const { authenticate, authorize } = require('../middleware/auth.middleware');

const router = express.Router();

// Current user routes
router.get('/me', authenticate, userController.getCurrentUser);
router.put('/me', authenticate, userController.updateCurrentUser);
router.get('/me/events', authenticate, userController.getMyEvents);
router.get('/me/stats', authenticate, userController.getMyStats);

// Admin routes
router.get('/', authenticate, authorize('ADMIN', 'STATE_COORDINATOR'), userController.getAllUsers);
router.get('/:id', authenticate, userController.getUserById);
router.put('/:id/role', authenticate, authorize('ADMIN', 'STATE_COORDINATOR'), userController.updateUserRole);
router.put('/:id/status', authenticate, authorize('ADMIN', 'STATE_COORDINATOR'), userController.updateUserStatus);

module.exports = router;
