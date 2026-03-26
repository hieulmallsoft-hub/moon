import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, BarChart, Bar,
} from 'recharts';
import {
    DollarSign,
    ShoppingBag,
    Users,
    TrendingUp,
    ArrowUpRight,
    Clock,
    CheckCircle2,
    XCircle,
    Package
} from 'lucide-react';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [salesData, setSalesData] = useState([]);
    const [topCourses, setTopCourses] = useState([]);
    const [recentOrders, setRecentOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = localStorage.getItem('token');
                const { data } = await axios.get('http://localhost:5000/api/admin/stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(data.stats);
                setSalesData(data.salesByDay);
                setTopCourses(data.topCourses);
                setRecentOrders(data.recentOrders);
            } catch (error) {
                console.error('Error fetching admin stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, []);

    const StatCard = ({ title, value, icon: Icon, color, trend }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 group hover:shadow-md transition-all"
        >
            <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl ${color} bg-opacity-10 transition-colors group-hover:bg-opacity-20`}>
                    <Icon className={`w-6 h-6 ${color.replace('bg-', 'text-')}`} />
                </div>
                <div className="flex items-center gap-1 text-green-500 bg-green-50 px-2 py-1 rounded-lg text-xs font-bold">
                    <TrendingUp className="w-3 h-3" />
                    <span>+{trend}%</span>
                </div>
            </div>
            <div>
                <p className="text-slate-500 text-sm font-semibold mb-1 uppercase tracking-wider">{title}</p>
                <p className="text-3xl font-bold text-slate-900">{value}</p>
            </div>
        </motion.div>
    );

    if (loading) return <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
    </div>;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard Thống Kê</h1>
                    <p className="text-slate-500 font-medium">Chào mừng trở lại! Đây là tóm tắt nhanh về tình hình kinh doanh.</p>
                </div>
                <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all flex items-center gap-2 text-sm">
                    <ArrowUpRight className="w-4 h-4" />
                    Xuất báo cáo
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Tổng Doanh Thu"
                    value={`$${stats?.revenue || 0}`}
                    icon={DollarSign}
                    color="bg-emerald-500"
                    trend="12.5"
                />
                <StatCard
                    title="Đơn Hàng Mới"
                    value={stats?.orders || 0}
                    icon={ShoppingBag}
                    color="bg-indigo-500"
                    trend="8.2"
                />
                <StatCard
                    title="Học Viên"
                    value={stats?.users || 0}
                    icon={Users}
                    color="bg-blue-500"
                    trend="24.1"
                />
                <StatCard
                    title="Khóa Học"
                    value={stats?.courses || 0}
                    icon={Package}
                    color="bg-violet-500"
                    trend="4.5"
                />
            </div>

            {/* Analysis Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Sales Chart */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Doanh thu 7 ngày qua</h3>
                            <p className="text-sm text-slate-500 font-medium">Xu hướng tăng trưởng doanh thu hệ thống</p>
                        </div>
                    </div>
                    <div className="h-[350px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                <XAxis
                                    dataKey="name"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }}
                                    dy={10}
                                    tickFormatter={(str) => new Date(str).toLocaleDateString('vi-VN', { weekday: 'short' })}
                                />
                                <YAxis
                                    stroke="#94a3b8"
                                    fontSize={12}
                                    tickLine={false}
                                    axisLine={false}
                                    tickFormatter={(value) => `$${value}`}
                                />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                                    cursor={{ stroke: '#6366f1', strokeWidth: 2 }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="total"
                                    stroke="#6366f1"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorTotal)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Order Status & Top Courses Card */}
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-bold text-slate-900">Phân tích chuyên sâu</h3>
                            <p className="text-sm text-slate-500 font-medium">Trạng thái đơn hàng & Khóa học nổi bật</p>
                        </div>
                        <Link to="/admin/orders" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-all">
                            Quản lý đơn
                        </Link>
                    </div>
                    <div className="space-y-8">
                        {/* Status Summary */}
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-4">Trạng Thái Đơn Hàng</h4>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-orange-500 text-white rounded-lg">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <p className="font-bold text-slate-900">Chờ xử lý</p>
                                    </div>
                                    <span className="text-xl font-bold text-orange-600">{stats?.statusCounts?.processing || 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-indigo-50 rounded-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-indigo-500 text-white rounded-lg">
                                            <CheckCircle2 className="w-5 h-5" />
                                        </div>
                                        <p className="font-bold text-slate-900">Đã xác nhận</p>
                                    </div>
                                    <span className="text-xl font-bold text-indigo-600">{stats?.statusCounts?.confirmed || 0}</span>
                                </div>
                                <div className="flex items-center justify-between p-4 bg-emerald-50 rounded-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-emerald-500 text-white rounded-lg">
                                            <Package className="w-5 h-5" />
                                        </div>
                                        <p className="font-bold text-slate-900">Đã giao</p>
                                    </div>
                                    <span className="text-xl font-bold text-emerald-600">{stats?.statusCounts?.delivered || 0}</span>
                                </div>
                            </div>
                        </div>

                        {/* Ranking List */}
                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-4">Xếp Hạng Khóa Học 🔥</h4>
                            <div className="space-y-5">
                                {topCourses.map((item, index) => (
                                    <div key={item._id} className="flex items-center gap-4 group cursor-default">
                                        <div className={`w-6 h-6 rounded flex items-center justify-center font-black text-[10px] ${index === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-400'}`}>
                                            {index + 1}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-bold text-slate-900 truncate group-hover:text-indigo-600 transition-colors">
                                                {item.courseDetails.title}
                                            </p>
                                            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">
                                                {item.totalSold} Đơn hàng
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs font-black text-indigo-600">${item.revenue.toFixed(2)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Recent Sales Section */}
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h3 className="text-xl font-bold text-slate-900">Giao dịch gần đây</h3>
                        <p className="text-sm text-slate-500 font-medium">Theo dõi các đơn hàng mới nhất trên toàn hệ thống</p>
                    </div>
                    <Link to="/admin/orders" className="text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-all">
                        Xem tất cả
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-50 text-[11px] font-black text-slate-400 uppercase tracking-widest">
                                <th className="pb-4 px-2">Khách hàng</th>
                                <th className="pb-4 px-2">Khóa học</th>
                                <th className="pb-4 px-2">Thời gian</th>
                                <th className="pb-4 px-2">Số tiền</th>
                                <th className="pb-4 px-2 text-right">Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {recentOrders.map((order) => (
                                <tr key={order._id} className="group hover:bg-slate-50/50 transition-all">
                                    <td className="py-4 px-2">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">
                                                {order.user?.name?.charAt(0)}
                                            </div>
                                            <span className="text-sm font-bold text-slate-900">{order.user?.name}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 px-2">
                                        <p className="text-sm text-slate-600 font-medium max-w-[200px] truncate">
                                            {order.courses.map(c => c.course?.title).join(', ')}
                                        </p>
                                    </td>
                                    <td className="py-4 px-2">
                                        <span className="text-xs text-slate-500 font-bold">
                                            {new Date(order.createdAt).toLocaleDateString('vi-VN')}
                                        </span>
                                    </td>
                                    <td className="py-4 px-2">
                                        <span className="text-sm font-black text-emerald-600">${order.totalAmount}</span>
                                    </td>
                                    <td className="py-4 px-2 text-right">
                                        <span className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-tighter ${order.orderStatus === 'delivered' ? 'bg-emerald-50 text-emerald-600' :
                                            order.orderStatus === 'cancelled' ? 'bg-red-50 text-red-600' :
                                                'bg-orange-50 text-orange-600'
                                            }`}>
                                            {order.orderStatus === 'delivered' ? 'Hoàn tất' :
                                                order.orderStatus === 'cancelled' ? 'Đã hủy' : 'Đang xử lý'}
                                        </span>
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

export default AdminDashboard;
