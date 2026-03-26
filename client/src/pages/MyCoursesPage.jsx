import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PlayCircle, Clock, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const MyCoursesPage = () => {
    const { user } = useAuth();
    const [enrolledCourses, setEnrolledCourses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEnrolledCourses = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) {
                    setLoading(false);
                    return;
                }

                const { data } = await axios.get('http://localhost:5000/api/users/enrolled-courses', {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                setEnrolledCourses(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching enrolled courses:', error);
                setLoading(false);
            }
        };

        if (user) {
            fetchEnrolledCourses();
        } else {
            setLoading(false);
        }
    }, [user]);

    if (loading) {
        return (
            <div className="pt-32 min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-gray-500">Loading your courses...</div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="pt-32 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Please login to view your courses</h2>
                <Link to="/login" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                    Login
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">My Learning</h1>

                {enrolledCourses.length === 0 ? (
                    <div className="text-center py-20">
                        <Award className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No enrolled courses yet</h3>
                        <p className="text-gray-500 mb-8">Start your learning journey today!</p>
                        <Link to="/courses" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors inline-block">
                            Browse Courses
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {enrolledCourses.map((enrollment, index) => (
                            <motion.div
                                key={enrollment._id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-6"
                            >
                                <img
                                    src={enrollment.course?.image || 'https://via.placeholder.com/400x300'}
                                    alt={enrollment.course?.title}
                                    className="w-full sm:w-40 h-40 object-cover rounded-xl"
                                />

                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900 mb-1">{enrollment.course?.title}</h3>
                                        <p className="text-sm text-gray-500 mb-4">{enrollment.course?.instructor}</p>

                                        {/* Progress Bar */}
                                        <div className="w-full bg-gray-100 rounded-full h-2 mb-2">
                                            <div
                                                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                                                style={{ width: `${enrollment.progress}%` }}
                                            ></div>
                                        </div>
                                        <div className="flex justify-between text-xs text-gray-500 mb-4">
                                            <span>{enrollment.progress}% Complete</span>
                                        </div>
                                    </div>

                                    <div className="flex gap-3">
                                        <Link
                                            to={`/course/${enrollment.course?._id}`}
                                            className="flex-1 py-2 bg-indigo-600 text-white rounded-lg font-bold text-sm hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <PlayCircle className="w-4 h-4" /> Continue
                                        </Link>
                                        <button className="px-3 py-2 border border-gray-200 text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                                            <Award className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Upsell Card */}
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-gradient-to-br from-indigo-600 to-violet-600 p-8 rounded-2xl shadow-xl text-white flex flex-col justify-center items-center text-center"
                        >
                            <Award className="w-12 h-12 mb-4 text-white/80" />
                            <h3 className="font-bold text-2xl mb-2">Achieve More</h3>
                            <p className="text-white/80 mb-6">Complete courses to earn certificates and badges to showcase your skills.</p>
                            <Link to="/courses" className="px-6 py-2 bg-white text-indigo-600 rounded-full font-bold hover:bg-indigo-50 transition-colors">
                                Browse More Courses
                            </Link>
                        </motion.div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyCoursesPage;

