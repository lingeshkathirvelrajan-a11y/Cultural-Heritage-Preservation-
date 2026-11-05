const Notification = require('../models/Notification');
const asyncHandler = require('../utils/asyncHandler');

exports.getNotifications = asyncHandler(async (req, res, next) => {
  const notifications = await Notification.find({ recipient: req.user.id })
    .populate('sender', 'name avatar')
    .sort('-createdAt')
    .limit(50);

  const unreadCount = await Notification.countDocuments({ recipient: req.user.id, isRead: false });

  res.status(200).json({ success: true, data: notifications, unreadCount });
});

exports.markAsRead = asyncHandler(async (req, res, next) => {
  await Notification.findByIdAndUpdate(req.params.id, { isRead: true });
  res.status(200).json({ success: true });
});

exports.markAllRead = asyncHandler(async (req, res, next) => {
  await Notification.updateMany({ recipient: req.user.id, isRead: false }, { isRead: true });
  res.status(200).json({ success: true, message: 'All notifications marked as read' });
});

exports.deleteNotification = asyncHandler(async (req, res, next) => {
  await Notification.findByIdAndDelete(req.params.id);
  res.status(200).json({ success: true });
});
