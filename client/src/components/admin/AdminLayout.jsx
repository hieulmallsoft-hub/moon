import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    BookOpen,
    Settings,
    LogOut,
    ChevronRight,
    Search,
    Bell,
    MessageSquare
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import axios from 'axios';

const AdminLayout = ({ children }) => {
    const location = useLocation();
    const { logout, user } = useAuth();
    const [lastOrderId, setLastOrderId] = useState(null);

    // Short-polling for new orders
    useEffect(() => {
        const checkNewOrders = async () => {
            try {
                const token = localStorage.getItem('token');
                if (!token) return;

                const { data } = await axios.get('http://localhost:5000/api/admin/orders', {
                    headers: { Authorization: `Bearer ${token}` }
                });

                if (data && data.length > 0) {
                    const latestOrder = data[0];
                    if (lastOrderId && latestOrder._id !== lastOrderId) {
                        toast.success(`🔔 Đơn hàng mới từ ${latestOrder.user.name}: $${latestOrder.totalAmount}`, {
                            duration: 5000,
                            position: 'top-right',
                            style: {
                                background: '#1e293b',
                                color: '#fff',
                                borderRadius: '12px',
                                fontSize: '14px',
                                fontWeight: 'bold'
                            }
                        });
                    }
                    setLastOrderId(latestOrder._id);
                }
            } catch (error) {
                console.error('Polling error:', error);
            }
        };

        const interval = setInterval(checkNewOrders, 10000); // Check every 10s
        checkNewOrders();
        return () => clearInterval(interval);
    }, [lastOrderId]);

    const menuItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/admin/orders', icon: ShoppingBag, label: 'Đơn hàng' },
        { path: '/admin/products', icon: BookOpen, label: 'Kho khóa học' },
        { path: '/admin/users', icon: Users, label: 'Người dùng' },
        { path: '/admin/messages', icon: MessageSquare, label: 'Hỗ trợ chat' },
        { path: '/admin/settings', icon: Settings, label: 'Cài đặt' },
    ];

    return (
        <div className="flex min-h-screen bg-slate-50">
            {/* Sidebar */}
            <aside className="w-72 bg-white border-r border-slate-200 sticky top-0 h-screen hidden lg:flex flex-col">
                <div className="p-8 border-b border-slate-100">
                    <Link to="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                            <span className="text-white font-bold text-xl">M</span>
                        </div>
                        <span className="text-xl font-bold text-slate-900 tracking-tight">MoonAdmin</span>
                    </Link>
                </div>

                <nav className="flex-1 p-6 space-y-2">
                    {menuItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all group ${location.pathname === item.path
                                ? 'bg-indigo-50 text-indigo-600 shadow-sm'
                                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                        >
                            <item.icon className={`w-5 h-5 transition-colors ${location.pathname === item.path ? 'text-indigo-600' : 'text-slate-400 group-hover:text-slate-600'
                                }`} />
                            <span className="font-semibold">{item.label}</span>
                            {location.pathname === item.path && (
                                <ChevronRight className="w-4 h-4 ml-auto" />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="p-6 border-t border-slate-100">
                    <button
                        onClick={logout}
                        className="flex items-center gap-4 px-4 py-3.5 w-full text-left text-red-500 hover:bg-red-50 rounded-xl transition-all font-semibold"
                    >
                        <LogOut className="w-5 h-5" />
                        <span>Đăng xuất</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Header */}
                <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-96 hidden md:block">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                placeholder="Tìm kiếm đơn hàng, khóa học..."
                                className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2.5 text-slate-400 hover:bg-slate-50 rounded-xl transition-all">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                        </button>

                        <div className="flex items-center gap-4 pl-6 border-l border-slate-100">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-900 leading-none mb-1">{user?.name}</p>
                                <p className="text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full inline-block">Administrator</p>
                            </div>
                            <img
                                src={user?.avatar || "https://ui-avatars.com/api/?name=Admin"}
                                className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-50 shadow-sm"
                                alt="Admin Avatar"
                            />
                        </div>
                    </div>
                </header>

                <main className="p-8">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
