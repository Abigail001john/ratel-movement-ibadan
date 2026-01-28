const express = require('express');
const { body } = require('express-validator');
const eventController = require('../controllers/event.controller');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth.middleware');

const router = express.Router();

// Validation rules
const createEventValidation = [
  body('title').trim().notEmpty().isLength({ max: 255 }),
  body('description').optional(),
  body('category').trim().notEmpty(),
  body('eventDate').isISO8601(),
  body('startTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('endTime').matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/),
  body('meetingPoint').trim().notEmpty(),
  body('maxParticipants').optional().isInt({ min: 1 })
];

// Public routes (with optional auth)
router.get('/', optionalAuth, eventController.getAllEvents);
router.get('/:id', optionalAuth, eventController.getEventById);

// Protected routes (require authentication)
router.post('/:id/register', authenticate, eventController.registerForEvent);
router.delete('/:id/register', authenticate, eventController.cancelRegistration);

// Coordinator/Admin routes
router.post('/', 
  authenticate, 
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  createEventValidation,
  eventController.createEvent
);

router.put('/:id',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  eventController.updateEvent
);

router.delete('/:id',
  authenticate,
  authorize('STATE_COORDINATOR', 'ADMIN'),
  eventController.deleteEvent
);

router.post('/:id/attendance',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  eventController.markAttendance
);

router.get('/:id/registrations',
  authenticate,
  authorize('ZONE_COORDINATOR', 'STATE_COORDINATOR', 'ADMIN'),
  eventController.getEventRegistrations
);

module.exports = router;
