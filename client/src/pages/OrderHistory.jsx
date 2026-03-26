import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
    ShoppingBag,
    Clock,
    CheckCircle,
    Package,
    XCircle,
    ChevronRight,
    ArrowUpRight
} from 'lucide-react';
import { motion as Motion } from 'framer-motion';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                const { data } = await axios.get('http://localhost:5000/api/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setOrders(data);
            } catch (error) {
                console.error('Error fetching order history:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'processing':
                return <Clock className="w-5 h-5 text-orange-500" />;
            case 'confirmed':
                return <Package className="w-5 h-5 text-indigo-500" />;
            case 'delivered':
                return <CheckCircle className="w-5 h-5 text-emerald-500" />;
            case 'cancelled':
                return <XCircle className="w-5 h-5 text-red-500" />;
            default:
                return null;
        }
    };

    const getStatusText = (status) => {
        switch (status) {
            case 'processing':
                return 'Dang xu ly';
            case 'confirmed':
                return 'Da xac nhan';
            case 'delivered':
                return 'Da hoan tat';
            case 'cancelled':
                return 'Da huy';
            default:
                return status;
        }
    };

    if (loading) {
        return <div className="min-h-screen py-20 flex justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-slate-50 py-20 px-4">
            <div className="max-w-4xl mx-auto">
                <div className="mb-10 text-center">
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Lich su don hang</h1>
                    <p className="text-slate-500 font-medium">Theo doi cac don da mua va trang thai thanh toan.</p>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-3xl p-12 text-center shadow-xl shadow-slate-200/50 border border-slate-100">
                        <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <ShoppingBag className="w-10 h-10 text-slate-300" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 mb-2">Ban chua co don hang nao</h2>
                        <p className="text-slate-500 font-medium mb-8">Hay kham pha them cac khoa hoc moi.</p>
                        <a href="/courses" className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all">
                            Kham pha khoa hoc
                            <ChevronRight className="w-5 h-5" />
                        </a>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, index) => (
                            <Motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                key={order._id}
                                className="bg-white rounded-3xl p-6 shadow-xl shadow-slate-200/50 border border-slate-100 hover:border-indigo-100 transition-all group"
                            >
                                <div className="flex flex-col md:flex-row gap-6">
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-50">
                                            <div className="flex items-center gap-4">
                                                <div className="p-3 bg-slate-50 rounded-2xl">
                                                    {getStatusIcon(order.orderStatus)}
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Ma don hang</p>
                                                    <p className="font-mono font-bold text-slate-900 leading-none">#{order._id.slice(-8).toUpperCase()}</p>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Ngay mua</p>
                                                <p className="text-sm font-bold text-slate-600 leading-none">{new Date(order.createdAt).toLocaleDateString('vi-VN')}</p>
                                            </div>
                                        </div>

                                        <div className="space-y-4">
                                            {order.courses.map((item, idx) => (
                                                <div key={idx} className="flex items-center gap-4 group/item">
                                                    <div className="w-16 h-12 rounded-xl overflow-hidden shadow-sm">
                                                        <img src={item.course?.image} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform" alt="" />
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h4 className="text-sm font-bold text-slate-900 truncate leading-tight">{item.course?.title}</h4>
                                                        <p className="text-xs font-semibold text-slate-400 mt-1">{item.course?.instructor}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <span className="text-sm font-black text-slate-900 tracking-tight">${item.price}</span>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="md:w-56 bg-slate-50 rounded-2xl p-6 flex flex-col justify-between border border-slate-100">
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-3">Trang thai</p>
                                            <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-100 mb-4">
                                                <p className="text-xs font-black text-slate-900 text-center">{getStatusText(order.orderStatus)}</p>
                                            </div>
                                        </div>

                                        <div className="pt-4 border-t border-slate-200/50">
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-[10px] font-bold text-slate-400 uppercase">Tong tien</span>
                                                <span className={`text-xs font-bold uppercase ${order.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-orange-500'}`}>
                                                    {order.paymentStatus === 'paid' ? 'Da thanh toan' : 'Chua thanh toan'}
                                                </span>
                                            </div>
                                            <p className="text-2xl font-black text-indigo-600 tracking-tighter leading-none">${order.totalAmount}</p>
                                        </div>

                                        <button className="mt-4 w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all opacity-0 group-hover:opacity-100 shadow-lg shadow-slate-200">
                                            <span>Chi tiet</span>
                                            <ArrowUpRight className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </Motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderHistory;
