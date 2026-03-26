const Order = require('../models/Order');
const User = require('../models/User');
const Course = require('../models/Course');

// Get all stats (Sales, Orders, Users)
const getStats = async (req, res) => {
    try {
        const totalSales = await Order.aggregate([
            { $match: { paymentStatus: 'paid' } },
            { $group: { _id: null, total: { $sum: '$totalAmount' } } }
        ]);

        const processingOrders = await Order.countDocuments({ orderStatus: 'processing' });
        const confirmedOrders = await Order.countDocuments({ orderStatus: 'confirmed' });
        const deliveredOrders = await Order.countDocuments({ orderStatus: 'delivered' });
        const cancelledOrders = await Order.countDocuments({ orderStatus: 'cancelled' });

        const orderCount = await Order.countDocuments();
        const userCount = await User.countDocuments();
        const courseCount = await Course.countDocuments();

        // Sales by day (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const salesByDayResult = await Order.aggregate([
            {
                $match: {
                    paymentStatus: 'paid',
                    createdAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    total: { $sum: "$totalAmount" }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Format salesByDay for chart (ensure all 7 days exist)
        const salesByDay = [];
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const dateStr = date.toISOString().split('T')[0];
            const found = salesByDayResult.find(s => s._id === dateStr);
            salesByDay.push({
                name: dateStr,
                revenue: found ? found.total : 0
            });
        }

        // Top selling courses
        const topCourses = await Order.aggregate([
            { $match: { paymentStatus: 'paid' } },
            { $unwind: '$courses' },
            {
                $group: {
                    _id: '$courses.course',
                    totalSold: { $sum: 1 },
                    revenue: { $sum: '$courses.price' }
                }
            },
            { $sort: { totalSold: -1 } },
            { $limit: 5 },
            {
                $lookup: {
                    from: 'courses',
                    localField: '_id',
                    foreignField: '_id',
                    as: 'courseDetails'
                }
            },
            { $unwind: '$courseDetails' }
        ]);

        // Recent orders
        const recentOrders = await Order.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name email')
            .populate('courses.course', 'title');

        res.json({
            stats: {
                revenue: totalSales[0]?.total || 0,
                orders: orderCount,
                users: userCount,
                courses: courseCount,
                statusCounts: {
                    processing: processingOrders,
                    confirmed: confirmedOrders,
                    delivered: deliveredOrders,
                    cancelled: cancelledOrders
                }
            },
            salesByDay,
            topCourses,
            recentOrders
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all orders
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate('user', 'name email')
            .populate('courses.course')
            .sort({ createdAt: -1 });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update order status
const updateOrderStatus = async (req, res) => {
    try {
        const { orderStatus, paymentStatus } = req.body;
        const order = await Order.findById(req.params.id);

        if (order) {
            if (orderStatus) order.orderStatus = orderStatus;
            if (paymentStatus) order.paymentStatus = paymentStatus;

            const updatedOrder = await order.save();
            res.json(updatedOrder);
        } else {
            res.status(404).json({ message: 'Order not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Course/Product management (Inventory)
const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find().sort({ createdAt: -1 });
        res.json(courses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const createCourse = async (req, res) => {
    try {
        const course = new Course(req.body);
        const createdCourse = await course.save();
        res.status(201).json(createdCourse);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const updateCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json(course);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByIdAndDelete(req.params.id);
        if (!course) return res.status(404).json({ message: 'Course not found' });
        res.json({ message: 'Course deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// User Management
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateUserRole = async (req, res) => {
    try {
        const { role } = req.body;
        const user = await User.findById(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.role = role;
        await user.save();
        res.json({ message: 'User role updated', user });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStats,
    getAllOrders,
    updateOrderStatus,
    getAllCourses,
    createCourse,
    updateCourse,
    deleteCourse,
    getAllUsers,
    updateUserRole,
    deleteUser
};
