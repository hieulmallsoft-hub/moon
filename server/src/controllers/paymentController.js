const mongoose = require('mongoose');
const Order = require('../models/Order');
const { buildPaymentReference, enrollCoursesForOrder } = require('../utils/orderPaymentUtils');

const CLIENT_URL = process.env.CLIENT_URL || 'http://localhost:5173';

const getVietQrConfig = () => {
    const config = {
        bankId: process.env.VIETQR_BANK_ID || '',
        accountNo: process.env.VIETQR_ACCOUNT_NO || '',
        accountName: process.env.VIETQR_ACCOUNT_NAME || '',
        template: process.env.VIETQR_TEMPLATE || 'compact2',
        usingFallback: false
    };

    const hasRequiredConfig = Boolean(config.bankId && config.accountNo && config.accountName);
    const allowDevFallback = process.env.VIETQR_ALLOW_DEV_FALLBACK !== 'false';
    const isProduction = process.env.NODE_ENV === 'production';

    if (!hasRequiredConfig && !isProduction && allowDevFallback) {
        return {
            bankId: config.bankId || '970422',
            accountNo: config.accountNo || '0123456789',
            accountName: config.accountName || 'MOON E-LEARNING',
            template: config.template,
            usingFallback: true
        };
    }

    return config;
};

const isVietQrConfigured = (config) => {
    return Boolean(config.bankId && config.accountNo && config.accountName);
};

const buildVietQrImageUrl = ({ bankId, accountNo, template, amount, transferContent, accountName }) => {
    const params = new URLSearchParams({
        amount: String(amount),
        addInfo: transferContent,
        accountName
    });

    return `https://img.vietqr.io/image/${bankId}-${accountNo}-${template}.png?${params.toString()}`;
};

const normalizeVndAmount = (value) => {
    const amount = Math.round(Number(value) || 0);
    return amount > 0 ? amount : 0;
};

const isManualConfirmEnabled = () => {
    return process.env.VIETQR_ALLOW_MANUAL_CONFIRM === 'true';
};

const buildPaymentPayload = (order, config = getVietQrConfig()) => {
    const amount = normalizeVndAmount(order.totalAmount);
    const transferContent = order.paymentReference || buildPaymentReference(order._id);
    const qrImageUrl = buildVietQrImageUrl({
        bankId: config.bankId,
        accountNo: config.accountNo,
        template: config.template,
        amount,
        transferContent,
        accountName: config.accountName
    });

    return {
        orderId: order._id,
        amount,
        transferContent,
        paymentStatus: order.paymentStatus,
        orderStatus: order.orderStatus,
        paymentMethod: 'vietqr',
        allowManualConfirm: isManualConfirmEnabled(),
        usingFallbackConfig: Boolean(config.usingFallback),
        qrImageUrl,
        bankInfo: {
            bankId: config.bankId,
            accountNo: config.accountNo,
            accountName: config.accountName,
            template: config.template
        }
    };
};

const finalizeOrderAsPaid = async (order, options = {}) => {
    if (order.paymentStatus === 'paid') {
        return { alreadyPaid: true, order };
    }

    order.paymentStatus = 'paid';
    order.orderStatus = 'confirmed';
    order.paymentMethod = 'vietqr';
    order.paymentProvider = options.paymentProvider || 'vietqr';
    order.paymentTransactionId = options.transactionId
        ? String(options.transactionId)
        : order.paymentTransactionId;
    order.paidAt = new Date();

    await order.save();
    await enrollCoursesForOrder(order);

    return { alreadyPaid: false, order };
};

const validateOrderOwner = (order, userId) => {
    return order.user && order.user.toString() === userId.toString();
};

const getOrCreatePaymentReference = async (order) => {
    if (!order.paymentReference) {
        order.paymentReference = buildPaymentReference(order._id);
        await order.save();
    }
    return order.paymentReference;
};

const createPaymentUrl = async (req, res) => {
    try {
        const { orderId } = req.body;
        const config = getVietQrConfig();

        if (!isVietQrConfigured(config)) {
            return res.status(500).json({
                message: 'VietQR is not configured. Please set VIETQR_BANK_ID, VIETQR_ACCOUNT_NO and VIETQR_ACCOUNT_NAME.'
            });
        }

        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (!validateOrderOwner(order, req.user._id)) {
            return res.status(403).json({ message: 'Not authorized to access this order payment' });
        }

        await getOrCreatePaymentReference(order);

        if (order.paymentStatus === 'paid') {
            return res.json({
                alreadyPaid: true,
                successUrl: `${CLIENT_URL}/payment/success?orderId=${order._id}`,
                ...buildPaymentPayload(order, config)
            });
        }

        order.paymentMethod = 'vietqr';
        order.paymentProvider = 'vietqr';
        await order.save();

        res.json(buildPaymentPayload(order, config));
    } catch (error) {
        if (error?.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid order id' });
        }
        console.error('Error creating VietQR payment:', error);
        res.status(500).json({ message: error.message });
    }
};

const getVietQRPaymentInfo = async (req, res) => {
    try {
        const config = getVietQrConfig();
        if (!isVietQrConfigured(config)) {
            return res.status(500).json({
                message: 'VietQR is not configured. Please set VIETQR_BANK_ID, VIETQR_ACCOUNT_NO and VIETQR_ACCOUNT_NAME.'
            });
        }

        const { orderId } = req.params;
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (!validateOrderOwner(order, req.user._id)) {
            return res.status(403).json({ message: 'Not authorized to view this payment' });
        }

        await getOrCreatePaymentReference(order);

        res.json(buildPaymentPayload(order, config));
    } catch (error) {
        if (error?.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid order id' });
        }
        console.error('Error getting VietQR payment info:', error);
        res.status(500).json({ message: error.message });
    }
};

const confirmVietQRPayment = async (req, res) => {
    try {
        if (!isManualConfirmEnabled()) {
            return res.status(403).json({
                message: 'Manual confirmation is disabled. Please wait for webhook confirmation.'
            });
        }

        const { orderId, transactionId, transferredAmount } = req.body;
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        if (!validateOrderOwner(order, req.user._id)) {
            return res.status(403).json({ message: 'Not authorized to confirm this payment' });
        }

        if (transferredAmount !== undefined) {
            const numericTransferredAmount = Number(transferredAmount);
            if (!Number.isFinite(numericTransferredAmount) || numericTransferredAmount < Number(order.totalAmount)) {
                return res.status(400).json({
                    message: 'Transferred amount is lower than order total'
                });
            }
        }

        const result = await finalizeOrderAsPaid(order, {
            transactionId: transactionId || `MANUAL-${Date.now()}`,
            paymentProvider: 'vietqr-manual'
        });

        res.json({
            success: true,
            alreadyPaid: result.alreadyPaid,
            orderId: order._id,
            successUrl: `${CLIENT_URL}/payment/success?orderId=${order._id}`
        });
    } catch (error) {
        if (error?.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid order id' });
        }
        console.error('Error confirming VietQR payment:', error);
        res.status(500).json({ message: error.message });
    }
};

const extractReferenceToken = (rawValue) => {
    if (rawValue === undefined || rawValue === null) {
        return null;
    }

    const text = String(rawValue).trim();
    if (!text) {
        return null;
    }

    const moonRefMatch = text.toUpperCase().match(/MOON[A-Z0-9]{8}/);
    if (moonRefMatch) {
        return { type: 'reference', value: moonRefMatch[0] };
    }

    if (mongoose.Types.ObjectId.isValid(text)) {
        return { type: 'orderId', value: text };
    }

    return { type: 'reference', value: text.toUpperCase() };
};

const resolveReferenceFromPayload = (payload = {}) => {
    return (
        extractReferenceToken(payload.paymentReference) ||
        extractReferenceToken(payload.transferContent) ||
        extractReferenceToken(payload.addInfo) ||
        extractReferenceToken(payload.description) ||
        extractReferenceToken(payload.content) ||
        extractReferenceToken(payload.orderCode) ||
        extractReferenceToken(payload.orderId)
    );
};

const parseTransferredAmount = (payload = {}) => {
    const candidates = [
        payload.amount,
        payload.transferAmount,
        payload.transferredAmount,
        payload.totalAmount,
        payload.value
    ];

    for (const candidate of candidates) {
        if (candidate === undefined || candidate === null || candidate === '') {
            continue;
        }

        const numericValue = Number(candidate);
        if (Number.isFinite(numericValue)) {
            return numericValue;
        }
    }

    return null;
};

const isSuccessStatus = (status) => {
    if (status === undefined || status === null || status === '') {
        return true;
    }

    const normalized = String(status).trim().toLowerCase();
    return ['00', 'success', 'paid', 'completed', '1', 'true'].includes(normalized);
};

const vietQRWebhook = async (req, res) => {
    try {
        const expectedSecret = process.env.VIETQR_WEBHOOK_SECRET;
        if (expectedSecret) {
            const providedSecret = req.headers['x-webhook-secret'];
            if (!providedSecret || providedSecret !== expectedSecret) {
                return res.status(401).json({ message: 'Invalid webhook secret' });
            }
        }

        if (!isSuccessStatus(req.body?.status)) {
            return res.status(200).json({ message: 'Webhook ignored due to non-success status' });
        }

        const resolvedReference = resolveReferenceFromPayload(req.body);
        if (!resolvedReference) {
            return res.status(400).json({ message: 'Cannot resolve payment reference from webhook payload' });
        }

        const order = resolvedReference.type === 'orderId'
            ? await Order.findById(resolvedReference.value)
            : await Order.findOne({ paymentReference: resolvedReference.value });

        if (!order) {
            return res.status(404).json({ message: 'Order not found for webhook payload' });
        }

        const transferredAmount = parseTransferredAmount(req.body);
        if (transferredAmount !== null && transferredAmount < Number(order.totalAmount)) {
            return res.status(400).json({
                message: 'Transferred amount is lower than order total'
            });
        }

        const result = await finalizeOrderAsPaid(order, {
            transactionId: req.body?.transactionId || req.body?.bankTransactionId || req.body?.reference,
            paymentProvider: 'vietqr-webhook'
        });

        res.json({
            success: true,
            alreadyPaid: result.alreadyPaid,
            orderId: order._id,
            paymentStatus: order.paymentStatus
        });
    } catch (error) {
        console.error('Error handling VietQR webhook:', error);
        res.status(500).json({ message: error.message });
    }
};

const vnpayReturn = async (req, res) => {
    res.redirect(`${CLIENT_URL}/my-courses`);
};

module.exports = {
    createPaymentUrl,
    getVietQRPaymentInfo,
    confirmVietQRPayment,
    vietQRWebhook,
    vnpayReturn
};
