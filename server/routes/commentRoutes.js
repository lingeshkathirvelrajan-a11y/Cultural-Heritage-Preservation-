const express = require('express');
const router = express.Router();
const { getComments, createComment, updateComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/auth');

router.route('/').get(getComments).post(protect, createComment);
router.route('/:id').put(protect, updateComment).delete(protect, deleteComment);

module.exports = router;
