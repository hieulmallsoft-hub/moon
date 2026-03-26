const Order = require('../models/Order');
const { buildPaymentReference, enrollCoursesForOrder } = require('../utils/orderPaymentUtils');

// Create new order
const createOrder = async (req, res) => {
    try {
        const { courses, totalAmount, orderInfo, paymentMethod } = req.body;

        if (!Array.isArray(courses) || courses.length === 0) {
            return res.status(400).json({ message: 'Courses are required' });
        }

        const numericTotalAmount = Number(totalAmount);
        if (!Number.isFinite(numericTotalAmount) || numericTotalAmount <= 0) {
            return res.status(400).json({ message: 'Invalid total amount' });
        }

        const normalizedPaymentMethod = paymentMethod === 'simple' ? 'simple' : 'vietqr';
        const isSimplePayment = normalizedPaymentMethod === 'simple';

        const order = new Order({
            user: req.user._id,
            courses: courses.map((course) => ({
                course: course._id,
                price: course.price
            })),
            totalAmount: numericTotalAmount,
            orderInfo: orderInfo || 'Mua khoa hoc moi',
            paymentStatus: isSimplePayment ? 'paid' : 'pending',
            orderStatus: isSimplePayment ? 'confirmed' : 'processing',
            paymentMethod: normalizedPaymentMethod,
            paymentProvider: isSimplePayment ? 'internal' : 'vietqr',
            paidAt: isSimplePayment ? new Date() : undefined
        });

        let createdOrder = await order.save();

        if (!isSimplePayment) {
            createdOrder.paymentReference = buildPaymentReference(createdOrder._id);
            createdOrder = await createdOrder.save();
            return res.status(201).json(createdOrder);
        }

        const { user } = await enrollCoursesForOrder(createdOrder);

        // Simulated admin notification log
        console.log('NEW ORDER CREATED');
        console.log(`Order: ${createdOrder._id}`);
        console.log(`Customer: ${user?.name || 'Unknown'} (${user?.email || 'Unknown'})`);
        console.log(`Total: $${numericTotalAmount}`);

        res.status(201).json(createdOrder);
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({ message: error.message });
    }
};

// Get user's orders
const getUserOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id })
            .populate('courses.course')
            .sort({ createdAt: -1 });

        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get order by ID
const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('courses.course')
            .populate('user', 'name email');

        if (order) {
            // Check if order belongs to user
            if (order.user._id.toString() !== req.user._id.toString()) {
                return res.status(403).json({ message: 'Not authorized to view this order' });
            }
            res.json(order);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update order payment status
const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);

        if (order) {
            order.paymentStatus = status;
            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createOrder,
    getUserOrders,
    getOrderById,
    updateOrderStatus
};
