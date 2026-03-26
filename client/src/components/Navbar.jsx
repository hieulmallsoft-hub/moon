import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Search, User, LogOut } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { cartItems } = useCart();
    const { user, logout, triggerTransition } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        triggerTransition(() => {
            logout();
            navigate('/login');
        });
    };

    return (
        <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2">
                        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                            <span className="text-white font-bold text-xl">M</span>
                        </div>
                        <span className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                            MoonCourses
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8">
                        <Link to="/" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Home</Link>
                        <Link to="/courses" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">Courses</Link>
                        <Link to="/about" className="text-gray-600 hover:text-indigo-600 font-medium transition-colors">About</Link>
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent('open-admin-chat'))}
                            className="text-gray-600 hover:text-indigo-600 font-medium transition-colors"
                        >
                            Hỗ trợ
                        </button>
                    </div>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center space-x-6">
                        <div className="relative group">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-10 pr-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500/50 w-64 transition-all"
                            />
                            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" />
                        </div>

                        <Link to="/cart" className="relative p-2.5 hover:bg-gray-100 rounded-xl transition-all group">
                            <ShoppingCart className="w-5 h-5 text-gray-700 group-hover:text-indigo-600 transition-colors" />
                            {cartItems.length > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-indigo-600 text-white text-[10px] font-black rounded-lg flex items-center justify-center border-2 border-white shadow-sm">
                                    {cartItems.length}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center gap-2 pl-4 border-l border-gray-100 font-bold">
                                {user.role === 'admin' && (
                                    <Link to="/admin" className="px-4 py-2 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-xl transition-all text-xs">Admin</Link>
                                )}
                                <Link to="/my-courses" className="px-4 py-2 hover:bg-gray-50 text-gray-700 rounded-xl transition-all text-sm hidden lg:block">My Learning</Link>

                                <div className="flex items-center gap-3 ml-2 group relative">
                                    <Link to="/profile" className="flex items-center gap-3 p-1 pr-3 hover:bg-gray-50 rounded-2xl transition-all">
                                        <img
                                            src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=6366f1&color=fff`}
                                            alt={user.name}
                                            className="w-10 h-10 rounded-xl object-cover ring-2 ring-transparent group-hover:ring-indigo-100 transition-all"
                                        />
                                        <div className="hidden xl:block">
                                            <p className="text-xs text-slate-400 font-black uppercase tracking-widest text-[10px]">Tài khoản</p>
                                            <p className="text-sm text-slate-900 truncate max-w-[100px] font-bold">{user.name}</p>
                                        </div>
                                    </Link>
                                </div>

                                <button
                                    onClick={handleLogout}
                                    className="p-2.5 hover:bg-rose-50 text-gray-400 hover:text-rose-500 rounded-xl transition-all"
                                    title="Đăng xuất"
                                >
                                    <LogOut size={20} />
                                </button>
                            </div>
                        ) : (
                            <Link to="/login" className="flex items-center space-x-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-all shadow-lg shadow-indigo-500/20">
                                <User className="w-4 h-4" />
                                <span>Sign In</span>
                            </Link>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-gray-700">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-gray-100"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-4">
                            <Link to="/" className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">Home</Link>
                            <Link to="/courses" className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">Courses</Link>
                            <Link to="/about" className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">About</Link>
                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    window.dispatchEvent(new CustomEvent('open-admin-chat'));
                                }}
                                className="w-full text-left block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg"
                            >
                                Hỗ trợ trực tuyến
                            </button>
                            {user && (
                                <>
                                    {user.role === 'admin' && (
                                        <Link to="/admin" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-indigo-600 font-bold hover:bg-indigo-50 rounded-lg">Admin Dashboard</Link>
                                    )}
                                    <Link to="/my-courses" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">My Learning</Link>
                                    <Link to="/order-history" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">Đơn hàng</Link>
                                    <Link to="/profile" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-gray-800 font-medium hover:bg-gray-50 rounded-lg">Cài đặt tài khoản</Link>
                                </>
                            )}
                            <div className="pt-4 border-t border-gray-100">
                                {user ? (
                                    <div className="space-y-2">
                                        <div className="flex items-center gap-3 px-3 py-2">
                                            <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full" />
                                            <div>
                                                <p className="font-bold text-gray-900">{user.name}</p>
                                                <p className="text-xs text-gray-500">{user.email}</p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                handleLogout();
                                                setIsOpen(false);
                                            }}
                                            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 text-red-600 rounded-xl font-bold hover:bg-red-100 transition-colors"
                                        >
                                            <LogOut className="w-5 h-5" />
                                            <span>Logout</span>
                                        </button>
                                    </div>
                                ) : (
                                    <Link
                                        to="/login"
                                        onClick={() => setIsOpen(false)}
                                        className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-indigo-600 text-white rounded-xl font-bold"
                                    >
                                        <User className="w-5 h-5" />
                                        <span>Sign In</span>
                                    </Link>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
