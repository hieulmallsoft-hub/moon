import React from 'react';
import {
    Settings,
    Globe,
    Bell,
    Lock,
    CreditCard,
    Palette,
    Save,
    RefreshCw
} from 'lucide-react';
import toast from 'react-hot-toast';

const AdminSettings = () => {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Cài Đặt Hệ Thống</h1>
                <p className="text-slate-500 font-medium">Cấu hình tham số vận hành và bảo mật của nền tảng.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Navigation Sidebar for settings */}
                <div className="space-y-2">
                    {[
                        { id: 'general', label: 'Cấu hình chung', icon: Globe, active: true },
                        { id: 'security', label: 'Bảo mật & Quyền', icon: Lock },
                        { id: 'notifications', label: 'Thông báo', icon: Bell },
                        { id: 'payment', label: 'Thanh toán', icon: CreditCard },
                        { id: 'appearance', label: 'Giao diện', icon: Palette },
                    ].map((item) => (
                        <button
                            key={item.id}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-sm transition-all ${item.active
                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-100'
                                : 'bg-white text-slate-500 hover:bg-slate-50 border border-transparent hover:border-slate-100'
                                }`}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Settings Form */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm space-y-8">
                        <section>
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-indigo-600 rounded-full"></span>
                                Thông tin Website
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Tên nền tảng</label>
                                    <input
                                        type="text"
                                        defaultValue="Moon Learning Platform"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Email hỗ trợ</label>
                                    <input
                                        type="email"
                                        defaultValue="support@moon.edu.vn"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold"
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Mô tả ngắn (SEO)</label>
                                    <textarea
                                        rows="3"
                                        defaultValue="Nền tảng học trực tuyến hàng đầu về công nghệ và lập trình."
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-semibold resize-none"
                                    ></textarea>
                                </div>
                            </div>
                        </section>

                        <div className="h-px bg-slate-50"></div>

                        <section>
                            <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <span className="w-1.5 h-6 bg-amber-500 rounded-full"></span>
                                Cấu hình bảo trì
                            </h3>
                            <div className="flex items-center justify-between p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                <div>
                                    <p className="font-bold text-amber-900">Chế độ bảo trì</p>
                                    <p className="text-xs text-amber-700 font-medium">Chỉ quản trị viên mới có thể truy cập hệ thống khi bật.</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" className="sr-only peer" />
                                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
                                </label>
                            </div>
                        </section>

                        <div className="flex items-center justify-between pt-6">
                            <button className="flex items-center gap-2 text-slate-400 font-bold text-xs hover:text-indigo-600 transition-colors">
                                <RefreshCw className="w-4 h-4" />
                                Khôi phục mặc định
                            </button>
                            <button
                                onClick={() => toast.success('Cấu hình đã được lưu')}
                                className="flex items-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all active:scale-95"
                            >
                                <Save className="w-4 h-4" />
                                Lưu cấu hình
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminSettings;
