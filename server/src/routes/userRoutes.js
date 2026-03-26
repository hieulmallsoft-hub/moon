const express = require('express');
const router = express.Router();
const {
    getEnrolledCourses,
    enrollCourse,
    updateCourseProgress,
    updateUserProfile,
    changePassword
} = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/enrolled-courses', protect, getEnrolledCourses);
router.post('/enroll', protect, enrollCourse);
router.put('/progress', protect, updateCourseProgress);
router.put('/profile', protect, updateUserProfile);
router.put('/change-password', protect, changePassword);

module.exports = router;
