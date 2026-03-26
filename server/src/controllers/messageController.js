const Message = require('../models/Message');
const User = require('../models/User');

// Send message to admin
const sendMessageToAdmin = async (req, res) => {
    try {
        const { content } = req.body;
        const message = await Message.create({
            sender: req.user._id,
            content,
            isAdmin: false
        });
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin replies to a user
const adminReply = async (req, res) => {
    try {
        const { content, userId } = req.body;
        const message = await Message.create({
            sender: req.user._id, // admin
            receiver: userId,
            content,
            isAdmin: true
        });
        res.status(201).json(message);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get messages for current user
const getUserMessages = async (req, res) => {
    try {
        const messages = await Message.find({
            $or: [
                { sender: req.user._id },
                { receiver: req.user._id }
            ]
        }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Get all conversations (latest message per user)
const getAdminConversations = async (req, res) => {
    try {
        const conversations = await Message.aggregate([
            {
                $match: { isAdmin: false } // Get user messages
            },
            {
                $sort: { createdAt: -1 }
            },
            {
                $group: {
                    _id: "$sender",
                    latestMessage: { $first: "$$ROOT" }
                }
            },
            {
                $lookup: {
                    from: 'users',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            {
                $unwind: '$user'
            },
            {
                $project: {
                    user: { name: 1, email: 1, avatar: 1 },
                    latestMessage: 1
                }
            }
        ]);
        res.json(conversations);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Admin: Get specific user conversation
const getUserChatForAdmin = async (req, res) => {
    try {
        const { userId } = req.params;
        const messages = await Message.find({
            $or: [
                { sender: userId, isAdmin: false },
                { receiver: userId, isAdmin: true }
            ]
        }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    sendMessageToAdmin,
    adminReply,
    getUserMessages,
    getAdminConversations,
    getUserChatForAdmin
};
