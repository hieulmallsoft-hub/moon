import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, Package, Award, ArrowRight, Download } from 'lucide-react';
import { motion as Motion } from 'framer-motion';
import { useCart } from '../context/CartContext';
import axios from 'axios';
import confetti from 'canvas-confetti';

const PaymentSuccess = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const { clearCart } = useCart();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let confettiInterval = null;

        const startConfetti = () => {
            const duration = 3 * 1000;
            const animationEnd = Date.now() + duration;

            return setInterval(() => {
                const timeLeft = animationEnd - Date.now();

                if (timeLeft <= 0) {
                    clearInterval(confettiInterval);
                    return;
                }

                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: ['#6366f1', '#8b5cf6', '#ec4899']
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: ['#6366f1', '#8b5cf6', '#ec4899']
                });
            }, 250);
        };

        const fetchOrder = async () => {
            if (!orderId) {
                setLoading(false);
                return;
            }

            try {
                const token = localStorage.getItem('token');
                const { data } = await axios.get(
                    `http://localhost:5000/api/orders/${orderId}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        }
                    }
                );

                if (data.paymentStatus !== 'paid') {
                    window.location.href = `/payment/vietqr?orderId=${orderId}`;
                    return;
                }

                setOrder(data);
                clearCart();
                confettiInterval = startConfetti();
            } catch (error) {
                console.error('Error fetching order:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrder();

        return () => {
            if (confettiInterval) {
                clearInterval(confettiInterval);
            }
        };
    }, [orderId, clearCart]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-indigo-50 flex flex-col items-center justify-center px-4 py-20">
            <Motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.5 }}
                className="max-w-2xl w-full"
            >
                {/* Success Icon */}
                <div className="flex justify-center mb-8">
                    <Motion.div
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="w-32 h-32 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-2xl"
                    >
                        <CheckCircle className="w-20 h-20 text-white" strokeWidth={3} />
                    </Motion.div>
                </div>

                {/* Success Message */}
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">Payment Successful! 🎉</h1>
                    <p className="text-xl text-gray-600">
                        Thank you for your purchase. Your courses have been added to your account!
                    </p>
                </Motion.div>

                {/* Order Details Card */}
                {!loading && order && (
                    <Motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-100"
                    >
                        <div className="flex items-center justify-between mb-6 pb-6 border-b">
                            <div>
                                <p className="text-sm text-gray-500 mb-1">Order Number</p>
                                <p className="font-mono font-bold text-gray-900">#{order._id.slice(-8).toUpperCase()}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-gray-500 mb-1">Total Paid</p>
                                <p className="text-3xl font-bold text-green-600">${order.totalAmount}</p>
                            </div>
                        </div>

                        <div className="space-y-4 mb-6">
                            <h3 className="font-bold text-gray-900 flex items-center gap-2">
                                <Package className="w-5 h-5 text-indigo-600" />
                                Purchased Courses ({order.courses.length})
                            </h3>
                            {order.courses.map((item, index) => (
                                <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                                    <img
                                        src={item.course?.image || 'https://via.placeholder.com/100'}
                                        alt={item.course?.title}
                                        className="w-16 h-16 object-cover rounded-lg"
                                    />
                                    <div className="flex-1">
                                        <h4 className="font-semibold text-gray-900">{item.course?.title}</h4>
                                        <p className="text-sm text-gray-500">{item.course?.instructor}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900">${item.price}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-lg">
                            <Award className="w-6 h-6 text-green-600 flex-shrink-0" />
                            <div>
                                <p className="font-semibold text-green-900">Courses Enrolled Successfully!</p>
                                <p className="text-sm text-green-700">You can now access all your courses in "My Learning"</p>
                            </div>
                        </div>
                    </Motion.div>
                )}

                {/* Action Buttons */}
                <Motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link
                        to="/my-courses"
                        className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-violet-700 transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
                    >
                        <span>Start Learning</span>
                        <ArrowRight className="w-5 h-5" />
                    </Link>

                    {orderId && (
                        <button
                            onClick={() => window.print()}
                            className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                        >
                            <Download className="w-5 h-5" />
                            <span>Download Receipt</span>
                        </button>
                    )}
                </Motion.div>

                {/* Additional Info */}
                <Motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="mt-8 text-center"
                >
                    <p className="text-gray-500 text-sm mb-2">
                        📧 A confirmation email has been sent to your registered email address
                    </p>
                    <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                        Continue Shopping →
                    </Link>
                </Motion.div>
            </Motion.div>
        </div>
    );
};

export default PaymentSuccess;


