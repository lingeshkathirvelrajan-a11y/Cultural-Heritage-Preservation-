const express = require('express');
const router = express.Router();
const {
  getHeritages, getHeritage, createHeritage, updateHeritage, deleteHeritage,
  approveHeritage, toggleBookmark, toggleLike, getFeaturedHeritages,
  getMySubmissions, getAdminHeritages,
} = require('../controllers/heritageController');
const { protect, authorize } = require('../middleware/auth');
const { uploadImages } = require('../middleware/upload');

router.get('/featured', getFeaturedHeritages);
router.get('/my-submissions', protect, getMySubmissions);
router.get('/admin/all', protect, authorize('admin'), getAdminHeritages);

router
  .route('/')
  .get(getHeritages)
  .post(protect, authorize('researcher', 'admin'), uploadImages, createHeritage);

router
  .route('/:id')
  .get(getHeritage)
  .put(protect, authorize('researcher', 'admin'), updateHeritage)
  .delete(protect, authorize('researcher', 'admin'), deleteHeritage);

router.put('/:id/approve', protect, authorize('admin'), approveHeritage);
router.put('/:id/bookmark', protect, toggleBookmark);
router.put('/:id/like', protect, toggleLike);

module.exports = router;
