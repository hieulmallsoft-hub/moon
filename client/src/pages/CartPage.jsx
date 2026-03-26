import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion as Motion } from 'framer-motion';
import toast from 'react-hot-toast';
import axios from 'axios';

const CartPage = () => {
    const { cartItems, removeFromCart, total } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const handleCheckout = async () => {
        // Check if user is logged in
        if (!user) {
            toast.error('Vui long dang nhap de thanh toan');
            navigate('/login', { state: { from: '/cart' } });
            return;
        }

        if (cartItems.length === 0) {
            toast.error('Gio hang cua ban dang trong');
            return;
        }

        setLoading(true);

        try {
            const token = localStorage.getItem('token');

            // 1) Create order in pending state
            const orderResponse = await axios.post(
                'http://localhost:5000/api/orders',
                {
                    courses: cartItems,
                    totalAmount: total,
                    paymentMethod: 'vietqr',
                    orderInfo: `Don hang thanh toan VietQR - ${cartItems.length} khoa hoc`
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const order = orderResponse.data;

            // 2) Ask backend to build VietQR payment info
            const paymentResponse = await axios.post(
                'http://localhost:5000/api/payment/vietqr/create',
                { orderId: order._id },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            if (paymentResponse.data?.alreadyPaid) {
                toast.success('Thanh toan thanh cong!');
                setTimeout(() => {
                    window.location.href = `/payment/success?orderId=${order._id}`;
                }, 500);
                return;
            }

            toast.success('Don hang da tao. Vui long quet VietQR de thanh toan.');
            setTimeout(() => {
                window.location.href = `/payment/vietqr?orderId=${order._id}`;
            }, 300);
        } catch (error) {
            console.error('Error during checkout:', error);
            toast.error(error.response?.data?.message || 'Dat hang that bai');
        } finally {
            setLoading(false);
        }
    };

    if (cartItems.length === 0) {
        return (
            <div className="pt-32 min-h-screen bg-gray-50 flex flex-col items-center justify-center">
                <ShoppingBag className="w-16 h-16 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
                <p className="text-gray-500 mb-8">Looks like you haven't added any courses yet.</p>
                <Link to="/" className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
                    Browse Courses
                </Link>
            </div>
        );
    }

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        {cartItems.map((item, index) => (
                            <Motion.div
                                key={item._id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-4 rounded-2xl border border-gray-100 flex items-center gap-4 hover:shadow-lg transition-shadow"
                            >
                                <img src={item.image} alt={item.title} className="w-24 h-24 object-cover rounded-xl" />
                                <div className="flex-1">
                                    <h3 className="font-bold text-gray-900">{item.title}</h3>
                                    <p className="text-sm text-gray-500">By {item.instructor}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md">{item.category}</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg text-gray-900">${item.price}</p>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="mt-2 text-gray-400 hover:text-red-500 transition-colors p-2"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </Motion.div>
                        ))}
                    </div>

                    {/* Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
                            <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                            <div className="space-y-4 mb-6">
                                <div className="flex justify-between text-gray-600">
                                    <span>Subtotal</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax</span>
                                    <span>$0.00</span>
                                </div>
                                <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-lg text-gray-900">
                                    <span>Total</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={handleCheckout}
                                disabled={loading}
                                className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2 ${loading
                                    ? 'bg-gray-400 cursor-not-allowed'
                                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                                    }`}
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Processing...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>Proceed to Checkout</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </>
                                )}
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 grayscale opacity-50">
                                {/* Placeholder for payment icons */}
                                <div className="h-8 w-12 bg-gray-200 rounded"></div>
                                <div className="h-8 w-12 bg-gray-200 rounded"></div>
                                <div className="h-8 w-12 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;


