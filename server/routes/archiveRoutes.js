const express = require('express');
const router = express.Router();
const {
  getArchives, getArchive, createArchive, updateArchive, deleteArchive, downloadArchive,
} = require('../controllers/archiveController');
const { protect, authorize } = require('../middleware/auth');
const { uploadDocument } = require('../middleware/upload');

router.route('/').get(getArchives).post(protect, authorize('researcher', 'admin'), uploadDocument, createArchive);
router.route('/:id')
  .get(getArchive)
  .put(protect, updateArchive)
  .delete(protect, deleteArchive);
router.get('/:id/download', protect, downloadArchive);

module.exports = router;
