const express = require('express');
const router = express.Router();
const {
  getStats, getDashboardAnalytics, getResearcherAnalytics,
  aiImageRecognition, aiChatbot, aiTranslation, heritageRecommendation,
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

router.get('/stats', getStats);
router.get('/dashboard', protect, authorize('admin'), getDashboardAnalytics);
router.get('/researcher', protect, authorize('researcher', 'admin'), getResearcherAnalytics);
router.get('/recommendations', heritageRecommendation);

// AI Ready endpoints
router.post('/ai/image-recognition', protect, aiImageRecognition);
router.post('/ai/chatbot', aiChatbot);
router.post('/ai/translate', aiTranslation);

module.exports = router;
