import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    Star, ShoppingCart, ArrowLeft, Heart, Share2,
    CheckCircle, Users, Clock, PlayCircle, Award,
    TrendingUp, MessageCircle, ThumbsUp, ChevronRight,
    Package, Shield, Truck
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

const CourseDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [course, setCourse] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [activeTab, setActiveTab] = useState('description');
    const [quantity, setQuantity] = useState(1);
    const [relatedCourses, setRelatedCourses] = useState([]);
    const { addToCart, cartItems } = useCart();

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/courses/${id}`);
                setCourse(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };
        fetchCourse();
    }, [id]);

    useEffect(() => {
        const fetchRelatedCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                setRelatedCourses(data.filter(c => c._id !== id).slice(0, 4));
            } catch (error) {
                console.error(error);
            }
        };
        if (course) {
            fetchRelatedCourses();
        }
    }, [course, id]);

    const handleAddToCart = () => {
        addToCart(course);
        toast.success(
            <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span>Added to cart successfully!</span>
            </div>,
            { duration: 3000 }
        );
    };

    const handleBuyNow = () => {
        addToCart(course);
        navigate('/cart');
    };

    const isInCart = cartItems.some(item => item._id === course?._id);

    // Mock data cho images, reviews
    const courseImages = course?.image ? [
        course.image,
        course.image,
        course.image,
        course.image
    ] : [];

    const mockReviews = [
        {
            id: 1,
            userName: 'Nguyễn Văn A',
            avatar: 'https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random',
            rating: 5,
            date: '2025-01-05',
            comment: 'Khóa học rất tuyệt vời! Giảng viên giảng dạy dễ hiểu, nội dung chất lượng. Highly recommended!',
            helpful: 24
        },
        {
            id: 2,
            userName: 'Trần Thị B',
            avatar: 'https://ui-avatars.com/api/?name=Tran+Thi+B&background=random',
            rating: 4,
            date: '2025-01-03',
            comment: 'Nội dung hay, cập nhật mới. Tuy nhiên mình mong có thêm bài tập thực hành.',
            helpful: 12
        },
        {
            id: 3,
            userName: 'Lê Minh C',
            avatar: 'https://ui-avatars.com/api/?name=Le+Minh+C&background=random',
            rating: 5,
            date: '2024-12-28',
            comment: 'Best course ever! Đã học được rất nhiều điều bổ ích. Cảm ơn instructor!',
            helpful: 18
        }
    ];

    const ratingBreakdown = [
        { stars: 5, count: 450, percentage: 75 },
        { stars: 4, count: 120, percentage: 20 },
        { stars: 3, count: 20, percentage: 3 },
        { stars: 2, count: 6, percentage: 1 },
        { stars: 1, count: 4, percentage: 1 }
    ];

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="text-center">
                    <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600">Loading course...</p>
                </div>
            </div>
        );
    }

    if (!course) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h2>
                <Link to="/courses" className="text-indigo-600 hover:underline">
                    Browse all courses
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Breadcrumb */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <Link to="/" className="hover:text-indigo-600">Home</Link>
                        <ChevronRight className="w-4 h-4" />
                        <Link to="/courses" className="hover:text-indigo-600">Courses</Link>
                        <ChevronRight className="w-4 h-4" />
                        <span className="text-gray-900 font-medium truncate">{course.title}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column - Product Images & Info */}
                    <div className="lg:col-span-8">
                        {/* Image Gallery */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white rounded-2xl overflow-hidden shadow-sm mb-6"
                        >
                            {/* Main Image */}
                            <div className="relative aspect-video bg-gray-100">
                                <img
                                    src={courseImages[selectedImage]}
                                    alt={course.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 flex gap-2">
                                    <button className="p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition-colors">
                                        <Heart className="w-5 h-5 text-gray-700" />
                                    </button>
                                    <button className="p-2 bg-white/90 backdrop-blur rounded-full hover:bg-white transition-colors">
                                        <Share2 className="w-5 h-5 text-gray-700" />
                                    </button>
                                </div>
                            </div>

                            {/* Thumbnail Navigation */}
                            <div className="p-4 flex gap-2 overflow-x-auto">
                                {courseImages.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setSelectedImage(idx)}
                                        className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx
                                                ? 'border-indigo-600 ring-2 ring-indigo-200'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        </motion.div>

                        {/* Product Info */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="bg-white rounded-2xl p-6 shadow-sm mb-6"
                        >
                            <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-semibold mb-4">
                                {course.category}
                            </div>

                            <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>

                            <div className="flex items-center gap-6 mb-6 flex-wrap">
                                <div className="flex items-center gap-2">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`w-5 h-5 ${i < Math.floor(course.rating)
                                                        ? 'text-yellow-400 fill-current'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="font-bold text-gray-900">{course.rating}</span>
                                    <span className="text-gray-500">({course.numReviews} reviews)</span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600">
                                    <Users className="w-5 h-5" />
                                    <span>1,234 students</span>
                                </div>

                                <div className="flex items-center gap-2 text-gray-600">
                                    <TrendingUp className="w-5 h-5" />
                                    <span>Best Seller</span>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 mb-6">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${course.instructor}&background=6366f1&color=fff`}
                                    alt={course.instructor}
                                    className="w-12 h-12 rounded-full"
                                />
                                <div>
                                    <p className="text-sm text-gray-500">Created by</p>
                                    <p className="font-semibold text-gray-900">{course.instructor}</p>
                                </div>
                            </div>

                            <p className="text-gray-700 text-lg leading-relaxed">{course.description}</p>
                        </motion.div>

                        {/* Tabs */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="bg-white rounded-2xl shadow-sm overflow-hidden"
                        >
                            {/* Tab Headers */}
                            <div className="flex border-b border-gray-200">
                                {['description', 'reviews', 'instructor'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`flex-1 px-6 py-4 font-semibold capitalize transition-colors ${activeTab === tab
                                                ? 'text-indigo-600 border-b-2 border-indigo-600'
                                                : 'text-gray-600 hover:text-gray-900'
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content */}
                            <div className="p-6">
                                <AnimatePresence mode="wait">
                                    {activeTab === 'description' && (
                                        <motion.div
                                            key="description"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                        >
                                            <h3 className="text-xl font-bold text-gray-900 mb-4">What you'll learn</h3>
                                            <div className="grid md:grid-cols-2 gap-3 mb-8">
                                                {[
                                                    'Master core concepts and fundamentals',
                                                    'Build real-world projects from scratch',
                                                    'Learn industry best practices',
                                                    'Get job-ready skills and knowledge',
                                                    'Understand advanced techniques',
                                                    'Work with modern tools and technologies'
                                                ].map((item, i) => (
                                                    <div key={i} className="flex items-start gap-2">
                                                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                                        <span className="text-gray-700">{item}</span>
                                                    </div>
                                                ))}
                                            </div>

                                            <h3 className="text-xl font-bold text-gray-900 mb-4">Course Content</h3>
                                            <div className="space-y-3">
                                                {[
                                                    { title: 'Introduction to the Course', lessons: 5, duration: '45 min' },
                                                    { title: 'Getting Started', lessons: 8, duration: '1h 20min' },
                                                    { title: 'Core Concepts', lessons: 12, duration: '2h 15min' },
                                                    { title: 'Advanced Topics', lessons: 10, duration: '1h 50min' },
                                                    { title: 'Final Project', lessons: 6, duration: '1h 30min' }
                                                ].map((section, i) => (
                                                    <div key={i} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors">
                                                        <div className="flex items-center justify-between">
                                                            <div className="flex items-center gap-3">
                                                                <PlayCircle className="w-5 h-5 text-indigo-600" />
                                                                <span className="font-semibold text-gray-900">{section.title}</span>
                                                            </div>
                                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                                <span>{section.lessons} lessons</span>
                                                                <span>•</span>
                                                                <span>{section.duration}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'reviews' && (
                                        <motion.div
                                            key="reviews"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                        >
                                            {/* Rating Overview */}
                                            <div className="flex flex-col md:flex-row gap-8 mb-8 p-6 bg-gray-50 rounded-xl">
                                                <div className="text-center">
                                                    <div className="text-5xl font-bold text-gray-900 mb-2">{course.rating}</div>
                                                    <div className="flex items-center justify-center mb-2">
                                                        {[...Array(5)].map((_, i) => (
                                                            <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                                                        ))}
                                                    </div>
                                                    <p className="text-gray-600">{course.numReviews} ratings</p>
                                                </div>

                                                <div className="flex-1">
                                                    {ratingBreakdown.map((rating) => (
                                                        <div key={rating.stars} className="flex items-center gap-3 mb-2">
                                                            <div className="flex items-center gap-1 w-16">
                                                                <span className="text-sm font-medium text-gray-700">{rating.stars}</span>
                                                                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                            </div>
                                                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                                <div
                                                                    className="h-full bg-yellow-400 rounded-full"
                                                                    style={{ width: `${rating.percentage}%` }}
                                                                />
                                                            </div>
                                                            <span className="text-sm text-gray-600 w-12">{rating.percentage}%</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Reviews List */}
                                            <div className="space-y-6">
                                                {mockReviews.map((review) => (
                                                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-0">
                                                        <div className="flex items-start gap-4">
                                                            <img
                                                                src={review.avatar}
                                                                alt={review.userName}
                                                                className="w-12 h-12 rounded-full"
                                                            />
                                                            <div className="flex-1">
                                                                <div className="flex items-center justify-between mb-2">
                                                                    <div>
                                                                        <p className="font-semibold text-gray-900">{review.userName}</p>
                                                                        <p className="text-sm text-gray-500">{review.date}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="flex items-center gap-1 mb-2">
                                                                    {[...Array(5)].map((_, i) => (
                                                                        <Star
                                                                            key={i}
                                                                            className={`w-4 h-4 ${i < review.rating
                                                                                    ? 'text-yellow-400 fill-current'
                                                                                    : 'text-gray-300'
                                                                                }`}
                                                                        />
                                                                    ))}
                                                                </div>
                                                                <p className="text-gray-700 mb-3">{review.comment}</p>
                                                                <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-indigo-600">
                                                                    <ThumbsUp className="w-4 h-4" />
                                                                    <span>Helpful ({review.helpful})</span>
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {activeTab === 'instructor' && (
                                        <motion.div
                                            key="instructor"
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: 10 }}
                                        >
                                            <div className="flex items-start gap-6">
                                                <img
                                                    src={`https://ui-avatars.com/api/?name=${course.instructor}&background=6366f1&color=fff&size=128`}
                                                    alt={course.instructor}
                                                    className="w-24 h-24 rounded-full"
                                                />
                                                <div className="flex-1">
                                                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{course.instructor}</h3>
                                                    <p className="text-gray-600 mb-4">Senior Developer & Instructor</p>
                                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <div className="font-bold text-gray-900">4.8</div>
                                                            <div className="text-sm text-gray-600">Rating</div>
                                                        </div>
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <div className="font-bold text-gray-900">12,450</div>
                                                            <div className="text-sm text-gray-600">Students</div>
                                                        </div>
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <div className="font-bold text-gray-900">25</div>
                                                            <div className="text-sm text-gray-600">Courses</div>
                                                        </div>
                                                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                                                            <div className="font-bold text-gray-900">8+</div>
                                                            <div className="text-sm text-gray-600">Years Exp</div>
                                                        </div>
                                                    </div>
                                                    <p className="text-gray-700 leading-relaxed">
                                                        A passionate educator with over 8 years of experience in software development and teaching.
                                                        Specializes in web development, mobile apps, and cloud technologies. Committed to helping
                                                        students achieve their career goals through practical, hands-on learning.
                                                    </p>
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </motion.div>

                        {/* Related Courses */}
                        {relatedCourses.length > 0 && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="mt-8"
                            >
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Courses</h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {relatedCourses.map((relatedCourse) => (
                                        <Link
                                            key={relatedCourse._id}
                                            to={`/course/${relatedCourse._id}`}
                                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all group"
                                        >
                                            <div className="relative h-40 overflow-hidden">
                                                <img
                                                    src={relatedCourse.image}
                                                    alt={relatedCourse.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                                                />
                                            </div>
                                            <div className="p-4">
                                                <h3 className="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors">
                                                    {relatedCourse.title}
                                                </h3>
                                                <div className="flex items-center justify-between">
                                                    <div className="flex items-center gap-1">
                                                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                                                        <span className="text-sm font-semibold text-gray-700">{relatedCourse.rating}</span>
                                                    </div>
                                                    <span className="text-lg font-bold text-indigo-600">${relatedCourse.price}</span>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </motion.div>
                        )}
                    </div>

                    {/* Right Column - Purchase Box (Sticky) */}
                    <div className="lg:col-span-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="sticky top-24"
                        >
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
                                {/* Price */}
                                <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-indigo-50 to-white">
                                    <div className="flex items-baseline gap-3 mb-2">
                                        <span className="text-4xl font-bold text-indigo-600">${course.price}</span>
                                        <span className="text-xl text-gray-400 line-through">$199</span>
                                    </div>
                                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-semibold">
                                        <TrendingUp className="w-4 h-4" />
                                        <span>70% OFF - Limited Time</span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className="p-6 space-y-4">
                                    {/* Quantity (hidden for courses but shown for demo) */}
                                    <div className="hidden">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Quantity</label>
                                        <div className="flex items-center gap-3">
                                            <button
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-bold"
                                            >
                                                -
                                            </button>
                                            <input
                                                type="number"
                                                value={quantity}
                                                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                                                className="w-20 h-10 text-center border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            />
                                            <button
                                                onClick={() => setQuantity(quantity + 1)}
                                                className="w-10 h-10 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-bold"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    {/* Buy Now Button */}
                                    <button
                                        onClick={handleBuyNow}
                                        className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold text-lg hover:from-orange-600 hover:to-red-600 transition-all shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2"
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        <span>Buy Now</span>
                                    </button>

                                    {/* Add to Cart Button */}
                                    <button
                                        onClick={handleAddToCart}
                                        disabled={isInCart}
                                        className={`w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${isInCart
                                                ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/30'
                                            }`}
                                    >
                                        <ShoppingCart className="w-5 h-5" />
                                        <span>{isInCart ? 'In Cart' : 'Add to Cart'}</span>
                                    </button>

                                    {/* Features */}
                                    <div className="pt-4 border-t border-gray-200 space-y-3">
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Package className="w-5 h-5 text-indigo-600" />
                                            <span className="text-sm">Lifetime access</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Shield className="w-5 h-5 text-indigo-600" />
                                            <span className="text-sm">30-day money-back guarantee</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Award className="w-5 h-5 text-indigo-600" />
                                            <span className="text-sm">Certificate of completion</span>
                                        </div>
                                        <div className="flex items-center gap-3 text-gray-700">
                                            <Truck className="w-5 h-5 text-indigo-600" />
                                            <span className="text-sm">Instant delivery</span>
                                        </div>
                                    </div>

                                    {/* Course Stats */}
                                    <div className="pt-4 border-t border-gray-200 space-y-2">
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">Enrolled</span>
                                            <span className="font-semibold text-gray-900">1,234 students</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">Duration</span>
                                            <span className="font-semibold text-gray-900">8 hours</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">Last Updated</span>
                                            <span className="font-semibold text-gray-900">January 2026</span>
                                        </div>
                                        <div className="flex items-center justify-between text-sm">
                                            <span className="text-gray-600">Language</span>
                                            <span className="font-semibold text-gray-900">English</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Mobile Bottom Sticky Bar */}
            <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 shadow-lg z-40">
                <div className="flex items-center gap-3">
                    <div className="flex-1">
                        <div className="text-2xl font-bold text-indigo-600">${course.price}</div>
                        <div className="text-xs text-gray-500">70% OFF</div>
                    </div>
                    <button
                        onClick={handleAddToCart}
                        disabled={isInCart}
                        className={`px-6 py-3 rounded-xl font-bold transition-all ${isInCart
                                ? 'bg-gray-200 text-gray-500'
                                : 'bg-indigo-600 text-white hover:bg-indigo-700'
                            }`}
                    >
                        Add to Cart
                    </button>
                    <button
                        onClick={handleBuyNow}
                        className="px-6 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-xl font-bold hover:from-orange-600 hover:to-red-600 transition-all"
                    >
                        Buy Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CourseDetailPage;
