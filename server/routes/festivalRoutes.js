const express = require('express');
const router = express.Router();
const {
  getFestivals, getFestival, createFestival, updateFestival, deleteFestival,
  approveFestival, getFeaturedFestivals, getAdminFestivals,
} = require('../controllers/festivalController');
const { protect, authorize } = require('../middleware/auth');
const { uploadImages } = require('../middleware/upload');

router.get('/featured', getFeaturedFestivals);
router.get('/admin/all', protect, authorize('admin'), getAdminFestivals);

router.route('/').get(getFestivals).post(protect, authorize('researcher', 'admin'), uploadImages, createFestival);
router.route('/:id')
  .get(getFestival)
  .put(protect, authorize('researcher', 'admin'), updateFestival)
  .delete(protect, authorize('researcher', 'admin'), deleteFestival);

router.put('/:id/approve', protect, authorize('admin'), approveFestival);

module.exports = router;
