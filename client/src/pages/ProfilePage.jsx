import React, { useState, useContext } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { User, Mail, Shield, Camera, Lock, Save, ArrowRight } from 'lucide-react';

const ProfilePage = () => {
    const { user, setUser } = useAuth();
    const [profileData, setProfileData] = useState({
        name: user?.name || '',
        avatar: user?.avatar || ''
    });
    const [passwords, setPasswords] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);

    const handleProfileUpdate = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.put('http://localhost:5000/api/users/profile', profileData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setUser(data);
            localStorage.setItem('user', JSON.stringify(data));
            toast.success('Cập nhật hồ sơ thành công');
        } catch (error) {
            toast.error('Cập nhật thất bại');
        } finally {
            setLoading(false);
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwords.newPassword !== passwords.confirmPassword) {
            return toast.error('Mật khẩu xác nhận không khớp');
        }
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            await axios.put('http://localhost:5000/api/users/change-password', {
                currentPassword: passwords.currentPassword,
                newPassword: passwords.newPassword
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            toast.success('Đổi mật khẩu thành công');
            setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
        } catch (error) {
            toast.error(error.response?.data?.message || 'Đổi mật khẩu thất bại');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-6">
            <div className="max-w-4xl mx-auto space-y-8">
                <header>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Cài đặt tài khoản</h1>
                    <p className="text-slate-500 font-medium mt-2">Quản lý thông tin cá nhân và bảo mật tài khoản của bạn.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left: Avatar & Info */}
                    <div className="lg:col-span-1 space-y-8">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center">
                            <div className="relative group">
                                <div className="w-32 h-32 rounded-3xl bg-indigo-50 border-4 border-white shadow-xl overflow-hidden">
                                    {user?.avatar ? (
                                        <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-indigo-600">
                                            <User size={48} />
                                        </div>
                                    )}
                                </div>
                                <button className="absolute -bottom-2 -right-2 p-3 bg-indigo-600 text-white rounded-2xl shadow-lg border-2 border-white hover:scale-110 transition-all">
                                    <Camera size={20} />
                                </button>
                            </div>
                            <div className="mt-6 text-center">
                                <h3 className="text-xl font-bold text-slate-900">{user?.name}</h3>
                                <p className="text-sm text-slate-500 font-medium">{user?.email}</p>
                                <span className="inline-flex mt-4 px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-lg border border-indigo-100">
                                    {user?.role === 'admin' ? <Shield className="w-3 h-3 mr-1" /> : <User className="w-3 h-3 mr-1" />}
                                    {user?.role === 'admin' ? 'Quản trị viên' : 'Học viên'}
                                </span>
                            </div>
                        </div>

                        <div className="bg-slate-900 p-8 rounded-3xl text-white relative overflow-hidden">
                            <div className="relative z-10">
                                <h4 className="font-bold text-lg">Moon Learning Plus</h4>
                                <p className="text-white/60 text-sm mt-2">Nâng cấp để mở khóa tất cả khóa học cao cấp và hỗ trợ 1-1.</p>
                                <button className="mt-6 w-full py-3 bg-white text-slate-900 rounded-xl font-bold text-sm shadow-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2">
                                    Nâng cấp ngay <ArrowRight size={16} />
                                </button>
                            </div>
                            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-3xl"></div>
                        </div>
                    </div>

                    {/* Right: Forms */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Profile Info */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                    <User size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">Thông tin cá nhân</h3>
                            </div>

                            <form onSubmit={handleProfileUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Họ và tên</label>
                                    <input
                                        type="text"
                                        value={profileData.name}
                                        onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium text-slate-900"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Email (Không thể đổi)</label>
                                    <input
                                        type="email"
                                        value={user?.email}
                                        disabled
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-slate-400 cursor-not-allowed font-medium"
                                    />
                                </div>
                                <div className="md:col-span-2 space-y-2">
                                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Link ảnh đại diện</label>
                                    <div className="relative">
                                        <Camera className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                                        <input
                                            type="text"
                                            placeholder="https://example.com/avatar.jpg"
                                            value={profileData.avatar}
                                            onChange={(e) => setProfileData({ ...profileData, avatar: e.target.value })}
                                            className="w-full pl-12 pr-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium text-slate-900"
                                        />
                                    </div>
                                </div>
                                <div className="md:col-span-2 pt-4">
                                    <button
                                        disabled={loading}
                                        type="submit"
                                        className="py-4 px-8 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-500/20 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2"
                                    >
                                        <Save size={18} /> Lưu thay đổi
                                    </button>
                                </div>
                            </form>
                        </div>

                        {/* Security Section */}
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="p-2 bg-rose-50 text-rose-600 rounded-lg">
                                    <Lock size={20} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">Bảo mật & Mật khẩu</h3>
                            </div>

                            <form onSubmit={handlePasswordChange} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mật khẩu hiện tại</label>
                                        <input
                                            type="password"
                                            value={passwords.currentPassword}
                                            onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-rose-500/10 focus:border-rose-500 transition-all font-medium"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Mật khẩu mới</label>
                                        <input
                                            type="password"
                                            value={passwords.newPassword}
                                            onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Xác nhận mật khẩu mới</label>
                                        <input
                                            type="password"
                                            value={passwords.confirmPassword}
                                            onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                                            className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all font-medium"
                                        />
                                    </div>
                                </div>
                                <div className="pt-4">
                                    <button
                                        disabled={loading}
                                        type="submit"
                                        className="py-4 px-8 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transition-all"
                                    >
                                        Cập nhật mật khẩu
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
