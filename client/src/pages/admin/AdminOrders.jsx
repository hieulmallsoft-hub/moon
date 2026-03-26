import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Clock,
    CheckCircle,
    XCircle,
    MoreHorizontal,
    Search,
    Filter,
    ArrowRight,
    User,
    Package
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminOrders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get('http://localhost:5000/api/admin/orders', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setOrders(data);
        } catch (error) {
            console.error('Error fetching orders:', error);
            toast.error('Không thể tải danh sách đơn hàng');
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
        try {
            const token = localStorage.getItem('token');
            await axios.put(`http://localhost:5000/api/admin/orders/${id}`,
                { orderStatus: status },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            toast.success('Cập nhật trạng thái thành công');
            fetchOrders();
        } catch (error) {
            toast.error('Cập nhật thất bại');
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case 'processing':
                return <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
                    <Clock className="w-3.5 h-3.5" /> Chờ xử lý
                </span>;
            case 'confirmed':
                return <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
                    <CheckCircle className="w-3.5 h-3.5" /> Đã xác nhận
                </span>;
            case 'delivered':
                return <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
                    <Package className="w-3.5 h-3.5" /> Đã giao
                </span>;
            case 'cancelled':
                return <span className="px-3 py-1 bg-red-50 text-red-600 rounded-full text-xs font-bold flex items-center gap-1.5 w-fit">
                    <XCircle className="w-3.5 h-3.5" /> Đã hủy
                </span>;
            default:
                return status;
        }
    };

    const getPaymentBadge = (status) => {
        return status === 'paid'
            ? <span className="text-emerald-500 font-bold text-xs uppercase">Đã thanh toán</span>
            : <span className="text-orange-500 font-bold text-xs uppercase">Chưa thanh toán</span>;
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Quản Lý Đơn Hàng</h1>
                    <p className="text-slate-500 font-medium">Theo dõi và cập nhật trạng thái đơn hàng thời gian thực.</p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 flex items-center gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Mã đơn, email khách hàng..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-semibold hover:bg-slate-50 transition-all">
                        <Filter className="w-4 h-4" />
                        <span>Bộ lọc</span>
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Mã Đơn Hàng</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Khách Hàng</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Khóa Học</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Tổng Tiền</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Trạng Thái</th>
                                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 uppercase tracking-wider">Thanh Toán</th>
                                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 uppercase tracking-wider">Thao Tác</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                            {orders.map((order) => (
                                <tr key={order._id} className="hover:bg-slate-50 transition-colors group">
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-bold text-slate-900 font-mono">#{order._id.slice(-8).toUpperCase()}</span>
                                            <span className="text-[10px] text-slate-400 font-semibold">{new Date(order.createdAt).toLocaleString('vi-VN')}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-xs uppercase">
                                                {order.user?.name?.charAt(0)}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-bold text-slate-900 leading-none">{order.user?.name}</span>
                                                <span className="text-[10px] text-slate-500 font-semibold mt-1">{order.user?.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-1">
                                            <span className="px-2 py-0.5 bg-slate-100 rounded text-[10px] font-bold text-slate-600">
                                                {order.courses.length} Khóa
                                            </span>
                                            <span className="text-[10px] text-slate-400 truncate max-w-[150px] font-medium italic">
                                                {order.courses[0]?.course?.title}...
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className="text-sm font-bold text-indigo-600">${order.totalAmount}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getStatusBadge(order.orderStatus)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        {getPaymentBadge(order.paymentStatus)}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {order.orderStatus === 'processing' && (
                                                <button
                                                    onClick={() => updateStatus(order._id, 'confirmed')}
                                                    className="p-1.5 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                                    title="Xác nhận"
                                                >
                                                    <CheckCircle className="w-4 h-4" />
                                                </button>
                                            )}
                                            {order.orderStatus === 'confirmed' && (
                                                <button
                                                    onClick={() => updateStatus(order._id, 'delivered')}
                                                    className="p-1.5 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
                                                    title="Hoàn tất"
                                                >
                                                    <ArrowRight className="w-4 h-4" />
                                                </button>
                                            )}
                                            <button className="p-1.5 bg-slate-50 text-slate-400 rounded-lg hover:bg-slate-100 transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminOrders;
