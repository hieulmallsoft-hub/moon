import React from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { XCircle, AlertTriangle, ArrowLeft, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const PaymentFailed = () => {
    const [searchParams] = useSearchParams();
    const orderId = searchParams.get('orderId');
    const errorCode = searchParams.get('code');
    const error = searchParams.get('error');

    const getErrorMessage = () => {
        if (error === 'invalid_signature') {
            return 'Payment verification failed. Please try again.';
        }
        if (error === 'server_error') {
            return 'A server error occurred. Please contact support.';
        }
        switch (errorCode) {
            case '07':
                return 'Transaction was suspicious and blocked for security reasons.';
            case '09':
                return 'Your card has not been registered for Internet Banking.';
            case '10':
                return 'Incorrect card information or authentication failed.';
            case '11':
                return 'Payment timeout. Please try again.';
            case '12':
                return 'Your card is locked. Please contact your bank.';
            case '13':
                return 'Incorrect OTP code. Please try again.';
            case '24':
                return 'Transaction was cancelled by user.';
            case '51':
                return 'Insufficient account balance.';
            case '65':
                return 'Daily transaction limit exceeded.';
            case '75':
                return 'Your bank is under maintenance.';
            case '79':
                return 'Incorrect payment password. Please try again.';
            default:
                return 'Payment failed. Please try again or contact support.';
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-50 flex flex-col items-center justify-center px-4 py-20">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="max-w-2xl w-full"
            >
                {/* Error Icon */}
                <div className="flex justify-center mb-8">
                    <motion.div
                        initial={{ scale: 0, rotate: 180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.1, type: 'spring', stiffness: 200 }}
                        className="w-32 h-32 bg-gradient-to-br from-red-400 to-red-600 rounded-full flex items-center justify-center shadow-2xl"
                    >
                        <XCircle className="w-20 h-20 text-white" strokeWidth={3} />
                    </motion.div>
                </div>

                {/* Error Message */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-5xl font-bold text-gray-900 mb-4">Payment Failed</h1>
                    <p className="text-xl text-gray-600">
                        {getErrorMessage()}
                    </p>
                </motion.div>

                {/* Error Details Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-red-100"
                >
                    <div className="flex items-start gap-4 p-4 bg-orange-50 border border-orange-200 rounded-lg mb-6">
                        <AlertTriangle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                        <div>
                            <p className="font-semibold text-orange-900 mb-1">What happened?</p>
                            <p className="text-sm text-orange-700">
                                Your payment was not processed. Don't worry, you have not been charged.
                            </p>
                        </div>
                    </div>

                    {orderId && (
                        <div className="mb-6 pb-6 border-b">
                            <p className="text-sm text-gray-500 mb-1">Order Reference</p>
                            <p className="font-mono font-bold text-gray-900">#{orderId.slice(-8).toUpperCase()}</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-900">Next Steps:</h3>
                        <ul className="space-y-2 text-gray-700">
                            <li className="flex items-start gap-2">
                                <span className="text-indigo-600 font-bold">1.</span>
                                <span>Check your payment information and try again</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-indigo-600 font-bold">2.</span>
                                <span>Try a different payment method</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-indigo-600 font-bold">3.</span>
                                <span>Contact your bank if the problem persists</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-indigo-600 font-bold">4.</span>
                                <span>Contact our support team for assistance</span>
                            </li>
                        </ul>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Link
                        to="/cart"
                        className="flex-1 px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-xl font-bold text-lg hover:from-indigo-700 hover:to-violet-700 transition-all shadow-lg shadow-indigo-500/30 flex items-center justify-center gap-2"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        <span>Try Again</span>
                    </Link>

                    <a
                        href="mailto:support@mooncourses.com"
                        className="px-8 py-4 bg-white text-gray-700 border-2 border-gray-200 rounded-xl font-bold text-lg hover:bg-gray-50 transition-all flex items-center justify-center gap-2"
                    >
                        <Mail className="w-5 h-5" />
                        <span>Contact Support</span>
                    </a>
                </motion.div>

                {/* Additional Help */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 text-center"
                >
                    <p className="text-gray-500 text-sm mb-2">
                        Need help? Our support team is available 24/7
                    </p>
                    <div className="flex items-center justify-center gap-4 text-sm">
                        <Link to="/courses" className="text-indigo-600 hover:underline font-medium">
                            Continue Shopping
                        </Link>
                        <span className="text-gray-300">•</span>
                        <Link to="/" className="text-indigo-600 hover:underline font-medium">
                            Back to Home
                        </Link>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
};

export default PaymentFailed;
