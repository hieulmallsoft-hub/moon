const express = require('express');
const router = express.Router();
const {
    sendMessageToAdmin,
    adminReply,
    getUserMessages,
    getAdminConversations,
    getUserChatForAdmin
} = require('../controllers/messageController');
const { protect, admin } = require('../middleware/authMiddleware');

// User routes
router.post('/user-send', protect, sendMessageToAdmin);
router.get('/user-history', protect, getUserMessages);

// Admin routes
router.post('/admin-reply', protect, admin, adminReply);
router.get('/admin-conversations', protect, admin, getAdminConversations);
router.get('/admin-chat/:userId', protect, admin, getUserChatForAdmin);

module.exports = router;
