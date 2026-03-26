const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    courses: [{
        course: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true
        },
        price: {
            type: Number,
            required: true
        }
    }],
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed'],
        default: 'pending'
    },
    orderStatus: {
        type: String,
        enum: ['processing', 'confirmed', 'delivered', 'cancelled'],
        default: 'processing'
    },
    paymentMethod: {
        type: String,
        default: 'simple'
    },
    paymentProvider: {
        type: String,
        default: 'internal'
    },
    paymentReference: {
        type: String,
        index: true,
        sparse: true
    },
    paymentTransactionId: {
        type: String
    },
    paidAt: {
        type: Date
    },
    orderInfo: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
