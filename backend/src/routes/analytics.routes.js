const express = require('express');
const analyticsController = require('../controllers/analytics.controller');
const { optionalAuth } = require('../middleware/auth.middleware');

const router = express.Router();

// Public analytics
router.get('/overview', optionalAuth, analyticsController.getOverview);
router.get('/zones', optionalAuth, analyticsController.getZoneStats);
router.get('/events/:id', optionalAuth, analyticsController.getEventStats);

module.exports = router;
