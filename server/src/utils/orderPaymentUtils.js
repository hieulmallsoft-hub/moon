const User = require('../models/User');

const buildPaymentReference = (orderId) => {
    return `MOON${orderId.toString().slice(-8).toUpperCase()}`;
};

const enrollCoursesForOrder = async (order) => {
    const user = await User.findById(order.user);
    if (!user) {
        return { user: null, enrolledCount: 0 };
    }

    let enrolledCount = 0;

    for (const item of order.courses) {
        const courseId = item.course ? item.course.toString() : null;
        if (!courseId) {
            continue;
        }

        const alreadyEnrolled = user.enrolledCourses.some(
            (enrollment) => enrollment.course && enrollment.course.toString() === courseId
        );

        if (!alreadyEnrolled) {
            user.enrolledCourses.push({
                course: item.course,
                progress: 0
            });
            enrolledCount += 1;
        }
    }

    if (enrolledCount > 0) {
        await user.save();
    }

    return { user, enrolledCount };
};

module.exports = {
    buildPaymentReference,
    enrollCoursesForOrder
};
