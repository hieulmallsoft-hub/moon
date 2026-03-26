const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        // If receiver is null, it's a message to system/admin group
    },
    content: {
        type: String,
        required: true
    },
    isAdmin: {
        type: Boolean,
        default: false // Whether the sender is an admin
    },
    status: {
        type: String,
        enum: ['sent', 'read'],
        default: 'sent'
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Message', messageSchema);
