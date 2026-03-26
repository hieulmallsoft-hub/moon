const User = require('../models/User');
const Course = require('../models/Course');

// Get user's enrolled courses
const getEnrolledCourses = async (req, res) => {
    try {
        const user = await User.findById(req.user._id)
            .populate('enrolledCourses.course')
            .select('-password');

        if (user) {
            res.json(user.enrolledCourses);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Enroll in a course
const enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const user = await User.findById(req.user._id);

        // Check if already enrolled
        const alreadyEnrolled = user.enrolledCourses.some(
            enrollment => enrollment.course.toString() === courseId
        );

        if (alreadyEnrolled) {
            return res.status(400).json({ message: 'Already enrolled in this course' });
        }

        // Add course to enrolled courses
        user.enrolledCourses.push({
            course: courseId,
            progress: 0
        });

        await user.save();

        // Populate the course details
        await user.populate('enrolledCourses.course');

        res.status(200).json(user.enrolledCourses);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update course progress
const updateCourseProgress = async (req, res) => {
    try {
        const { courseId, progress } = req.body;
        const user = await User.findById(req.user._id);

        const enrollment = user.enrolledCourses.find(
            e => e.course.toString() === courseId
        );

        if (enrollment) {
            enrollment.progress = progress;
            await user.save();
            res.json({ message: 'Progress updated', progress });
        } else {
            res.status(404).json({ message: 'Course enrollment not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update user profile
const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id);

        if (user) {
            user.name = req.body.name || user.name;
            user.avatar = req.body.avatar || user.avatar;

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                avatar: updatedUser.avatar,
                role: updatedUser.role
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Change password
const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user._id);

        if (user && (await user.comparePassword(currentPassword))) {
            user.password = newPassword;
            await user.save();
            res.json({ message: 'Password changed successfully' });
        } else {
            res.status(401).json({ message: 'Mật khẩu hiện tại không chính xác' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getEnrolledCourses,
    enrollCourse,
    updateCourseProgress,
    updateUserProfile,
    changePassword
};
