const express = require('express');
const router = express.Router();
const {
  getMuseums, getMuseum, createMuseum, updateMuseum, deleteMuseum,
  approveMuseum, getFeaturedMuseums, getAdminMuseums,
} = require('../controllers/museumController');
const { protect, authorize } = require('../middleware/auth');
const { uploadImages } = require('../middleware/upload');

router.get('/featured', getFeaturedMuseums);
router.get('/admin/all', protect, authorize('admin'), getAdminMuseums);

router.route('/').get(getMuseums).post(protect, authorize('researcher', 'admin'), uploadImages, createMuseum);
router.route('/:id')
  .get(getMuseum)
  .put(protect, authorize('researcher', 'admin'), updateMuseum)
  .delete(protect, authorize('researcher', 'admin'), deleteMuseum);

router.put('/:id/approve', protect, authorize('admin'), approveMuseum);

module.exports = router;
