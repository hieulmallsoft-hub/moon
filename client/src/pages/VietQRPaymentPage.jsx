import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { motion as Motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Copy, RefreshCw, CheckCircle2, ArrowLeft, Landmark } from 'lucide-react';

const VietQRPaymentPage = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const orderId = searchParams.get('orderId');

    const [paymentInfo, setPaymentInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const token = localStorage.getItem('token');

    const fetchPaymentInfo = useCallback(async (silent = false) => {
        if (!orderId) {
            setLoading(false);
            return;
        }

        if (!silent) {
            setLoading(true);
        } else {
            setRefreshing(true);
        }

        try {
            const { data } = await axios.get(`http://localhost:5000/api/payment/vietqr/${orderId}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            if (data.paymentStatus === 'paid') {
                navigate(`/payment/success?orderId=${orderId}`);
                return;
            }

            setPaymentInfo(data);
        } catch (error) {
            toast.error(error.response?.data?.message || 'Khong tai duoc thong tin thanh toan');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [navigate, orderId, token]);

    useEffect(() => {
        fetchPaymentInfo();

        const intervalId = setInterval(() => {
            fetchPaymentInfo(true);
        }, 15000);

        return () => clearInterval(intervalId);
    }, [fetchPaymentInfo]);

    const handleCopy = async (value, label) => {
        try {
            await navigator.clipboard.writeText(value);
            toast.success(`Da copy ${label}`);
        } catch {
            toast.error('Copy that bai');
        }
    };

    const handleConfirm = () => {
        toast('He thong se tu dong xac nhan khi ngan hang bao co. Vui long doi trong giay lat.');
    };

    if (!orderId) {
        return (
            <div className="min-h-screen pt-28 px-4 bg-gray-50">
                <div className="max-w-xl mx-auto bg-white border border-gray-100 rounded-2xl p-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-3">Thieu ma don hang</h1>
                    <p className="text-gray-600 mb-6">Vui long quay lai gio hang va tao don thanh toan moi.</p>
                    <Link to="/cart" className="inline-flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-xl font-semibold">
                        <ArrowLeft className="w-4 h-4" />
                        Quay lai gio hang
                    </Link>
                </div>
            </div>
        );
    }

    if (loading) {
        return (
            <div className="min-h-screen pt-28 px-4 bg-gray-50 flex items-center justify-center">
                <div className="text-gray-600">Dang tai thong tin VietQR...</div>
            </div>
        );
    }

    if (!paymentInfo) {
        return (
            <div className="min-h-screen pt-28 px-4 bg-gray-50 flex items-center justify-center">
                <div className="text-gray-600">Khong tim thay thong tin thanh toan.</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-16 px-4 bg-gradient-to-b from-slate-50 to-white">
            <Motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Thanh toan bang VietQR</h1>
                    <p className="text-gray-600 text-sm mb-6">
                        Quet QR ben duoi bang app ngan hang de chuyen khoan dung so tien va noi dung.
                    </p>
                    {paymentInfo.usingFallbackConfig && (
                        <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-700 text-sm">
                            Ban dang o che do demo VietQR. Hay cap nhat VIETQR_BANK_ID, VIETQR_ACCOUNT_NO, VIETQR_ACCOUNT_NAME de nhan tien that.
                        </div>
                    )}

                    <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                        <img
                            src={paymentInfo.qrImageUrl}
                            alt="VietQR"
                            className="w-full max-w-xs mx-auto rounded-xl"
                        />
                    </div>

                    <div className="mt-5 flex items-center justify-center text-sm text-gray-500 gap-2">
                        <Landmark className="w-4 h-4" />
                        <span>Tu dong cap nhat trang thai moi 15 giay</span>
                    </div>
                </div>

                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-4">Thong tin chuyen khoan</h2>

                    <div className="space-y-4 text-sm">
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                            <p className="text-slate-500 mb-1">So tien</p>
                            <p className="text-2xl font-black text-indigo-600">{paymentInfo.amount?.toLocaleString('vi-VN')} VND</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-100">
                            <p className="text-gray-500 mb-1">Ngan hang</p>
                            <p className="font-bold text-gray-900">{paymentInfo.bankInfo?.bankId}</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-100 flex items-center justify-between gap-3">
                            <div>
                                <p className="text-gray-500 mb-1">So tai khoan</p>
                                <p className="font-bold text-gray-900">{paymentInfo.bankInfo?.accountNo}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy(paymentInfo.bankInfo?.accountNo || '', 'so tai khoan')}
                                className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-100"
                            >
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-100">
                            <p className="text-gray-500 mb-1">Chu tai khoan</p>
                            <p className="font-bold text-gray-900">{paymentInfo.bankInfo?.accountName}</p>
                        </div>

                        <div className="p-4 rounded-xl border border-gray-100 flex items-center justify-between gap-3">
                            <div>
                                <p className="text-gray-500 mb-1">Noi dung chuyen khoan</p>
                                <p className="font-bold text-emerald-600">{paymentInfo.transferContent}</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => handleCopy(paymentInfo.transferContent || '', 'noi dung')}
                                className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-100"
                            >
                                <Copy className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="mt-6 space-y-3">
                        {!paymentInfo.allowManualConfirm && (
                            <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-3 text-sm text-emerald-700">
                                He thong chi chuyen sang thanh toan thanh cong khi ngan hang xac nhan chuyen khoan.
                            </div>
                        )}

                        {paymentInfo.allowManualConfirm && (
                            <button
                                onClick={handleConfirm}
                                className="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 flex items-center justify-center gap-2"
                            >
                                <CheckCircle2 className="w-5 h-5" />
                                Toi da chuyen khoan xong
                            </button>
                        )}

                        <button
                            onClick={() => fetchPaymentInfo(true)}
                            disabled={refreshing}
                            className="w-full py-3 rounded-xl bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-100 disabled:opacity-70 flex items-center justify-center gap-2"
                        >
                            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
                            Kiem tra lai trang thai
                        </button>

                        <Link
                            to={`/payment/failed?orderId=${orderId}`}
                            className="block text-center text-sm text-gray-500 hover:text-gray-700"
                        >
                            Huy thanh toan
                        </Link>
                    </div>
                </div>
            </Motion.div>
        </div>
    );
};

export default VietQRPaymentPage;
