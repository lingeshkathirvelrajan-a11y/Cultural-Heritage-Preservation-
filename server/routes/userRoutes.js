const express = require('express');
const router = express.Router();
const {
  getUsers, getUser, updateUserRole, toggleUserStatus, deleteUser, uploadAvatar, getUserStats,
} = require('../controllers/userController');
const { protect, authorize } = require('../middleware/auth');
const { uploadSingle } = require('../middleware/upload');

router.get('/stats', protect, authorize('admin'), getUserStats);
router.put('/avatar/upload', protect, uploadSingle, uploadAvatar);
router.route('/').get(protect, authorize('admin'), getUsers);
router.route('/:id')
  .get(protect, authorize('admin'), getUser)
  .delete(protect, authorize('admin'), deleteUser);
router.put('/:id/role', protect, authorize('admin'), updateUserRole);
router.put('/:id/toggle-status', protect, authorize('admin'), toggleUserStatus);

module.exports = router;
