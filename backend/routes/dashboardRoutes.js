const express = require('express');
const {
  getDashboardStats,
  getAnalytics
} = require('../controllers/dashboardController');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

router.get('/stats', protect, adminOnly, getDashboardStats);
router.get('/analytics', protect, adminOnly, getAnalytics);

module.exports = router;
