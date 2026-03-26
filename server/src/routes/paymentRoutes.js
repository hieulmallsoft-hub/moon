const express = require('express');
const router = express.Router();
const {
    createPaymentUrl,
    getVietQRPaymentInfo,
    confirmVietQRPayment,
    vietQRWebhook,
    vnpayReturn
} = require('../controllers/paymentController');
const { protect } = require('../middleware/authMiddleware');

// Backward-compatible endpoint name
router.post('/create_payment_url', protect, createPaymentUrl);

// VietQR payment flow
router.post('/vietqr/create', protect, createPaymentUrl);
router.get('/vietqr/:orderId', protect, getVietQRPaymentInfo);
router.post('/vietqr/confirm', protect, confirmVietQRPayment);
router.post('/vietqr/webhook', vietQRWebhook);

// Legacy VNPay callback kept to avoid breaking old links
router.get('/vnpay_return', vnpayReturn);

module.exports = router;
