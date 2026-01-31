const express = require('express');
const analyticsController = require('../controllers/analyticsController');
const { authenticate, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/analytics', authenticate, authorize('management', 'admin'), analyticsController.getAnalytics);
router.get('/dashboard', authenticate, authorize('management', 'admin'), analyticsController.getDashboardMetrics);

module.exports = router;
