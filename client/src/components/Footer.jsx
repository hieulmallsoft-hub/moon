import React from 'react';
import { Link } from 'react-router-dom';
import {
    Facebook,
    Twitter,
    Instagram,
    Youtube,
    Mail,
    Phone,
    MapPin,
    ArrowRight,
    Github
} from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-950 text-slate-300 pt-20 pb-10 overflow-hidden relative">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px] -z-1"></div>
            <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-emerald-600/10 rounded-full blur-[100px] -z-1"></div>

            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Section */}
                    <div className="space-y-6">
                        <Link to="/" className="flex items-center gap-2">
                            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg shadow-indigo-500/20">
                                M
                            </div>
                            <span className="text-2xl font-black text-white tracking-tight">MoonCourses</span>
                        </Link>
                        <p className="text-slate-400 font-medium leading-relaxed">
                            Nền tảng đào tạo lập trình thực chiến hàng đầu. Chúng tôi giúp bạn chinh phục đỉnh cao sự nghiệp IT với lộ trình bài bản và giảng viên chuyên nghiệp.
                        </p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-all duration-300">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-slate-800 hover:text-white transition-all duration-300">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-rose-600 hover:text-white transition-all duration-300">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all duration-300">
                                <Github className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
                            <span className="w-1 h-5 bg-indigo-600 rounded-full"></span>
                            Khám Phá
                        </h4>
                        <ul className="space-y-4 font-medium">
                            <li><Link to="/courses" className="hover:text-indigo-400 hover:translate-x-1 transition-all flex items-center gap-2">Trang chủ</Link></li>
                            <li><Link to="/courses" className="hover:text-indigo-400 hover:translate-x-1 transition-all flex items-center gap-2">Khóa học</Link></li>
                            <li><Link to="/about" className="hover:text-indigo-400 hover:translate-x-1 transition-all flex items-center gap-2">Về chúng tôi</Link></li>
                            <li><Link to="/login" className="hover:text-indigo-400 hover:translate-x-1 transition-all flex items-center gap-2">Trở thành giảng viên</Link></li>
                            <li><Link to="/register" className="hover:text-indigo-400 hover:translate-x-1 transition-all flex items-center gap-2">Chính sách bảo mật</Link></li>
                        </ul>
                    </div>

                    {/* Categories */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
                            <span className="w-1 h-5 bg-emerald-500 rounded-full"></span>
                            Lộ Trình Học
                        </h4>
                        <ul className="space-y-4 font-medium">
                            <li><a href="#" className="hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-2">Lập trình Front-end</a></li>
                            <li><a href="#" className="hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-2">Lập trình Back-end</a></li>
                            <li><a href="#" className="hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-2">Full-stack Developer</a></li>
                            <li><a href="#" className="hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-2">DevOps & Cloud</a></li>
                            <li><a href="#" className="hover:text-emerald-400 hover:translate-x-1 transition-all flex items-center gap-2">Mobile App Design</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-white font-bold text-lg mb-8 flex items-center gap-2">
                            <span className="w-1 h-5 bg-rose-500 rounded-full"></span>
                            Liên Hệ
                        </h4>
                        <ul className="space-y-5">
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center text-indigo-400 border border-slate-800">
                                    <MapPin className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm font-bold lowercase tracking-tight">Văn phòng chính</p>
                                    <p className="text-white text-sm font-semibold">Tòa nhà Landmark 81, TP. HCM</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center text-emerald-400 border border-slate-800">
                                    <Mail className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm font-bold lowercase tracking-tight">Email hỗ trợ</p>
                                    <p className="text-white text-sm font-semibold">support@moonlearning.vn</p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <div className="w-10 h-10 rounded-xl bg-slate-900 flex-shrink-0 flex items-center justify-center text-rose-400 border border-slate-800">
                                    <Phone className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-slate-400 text-sm font-bold lowercase tracking-tight">Hotline 24/7</p>
                                    <p className="text-white text-sm font-semibold">1900 6688 - 090 123 4567</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-sm font-medium text-slate-500">
                        &copy; {new Date().getFullYear()} <span className="text-indigo-400 font-black">Moon Learning</span>. All rights reserved.
                    </p>
                    <div className="flex items-center gap-8 text-sm font-bold text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Điều khoản</a>
                        <a href="#" className="hover:text-white transition-colors">Bảo mật</a>
                        <a href="#" className="hover:text-white transition-colors">Cookie</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
