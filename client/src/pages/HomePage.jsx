import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';
import { motion, useScroll, useTransform, useSpring, useInView, AnimatePresence } from 'framer-motion';
import { Star, ArrowRight, PlayCircle, Users, Trophy, BookOpen, Layers, Zap, Sparkles, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

// Cinematic Text Reveal Component
const CinematicText = ({ text, className }) => {
    return (
        <span className={`inline-block overflow-hidden ${className}`}>
            {text.split("").map((char, i) => (
                <motion.span
                    key={i}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                        duration: 0.8,
                        delay: i * 0.05,
                        ease: [0.22, 1, 0.36, 1]
                    }}
                    className="inline-block"
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </span>
    );
};

const StatCard = ({ icon: Icon, value, label, delay }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 1, delay, ease: "easeOut" }}
            className="group relative p-8 bg-white/5 backdrop-blur-3xl rounded-[3rem] border border-white/10 overflow-hidden"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="relative z-10 flex flex-col items-center">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                    <Icon size={32} />
                </div>
                <h3 className="text-5xl font-black text-white tracking-tighter mb-1">{value}</h3>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-[0.3em]">{label}</p>
            </div>
        </motion.div>
    );
};

const CourseCard = ({ course, index }) => {
    const cardRef = useRef(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        setRotateX((y - centerY) / 8);
        setRotateY((centerX - x) / 8);
    };

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { setRotateX(0); setRotateY(0); }}
            style={{
                perspective: 1200,
                rotateX: useSpring(rotateX, { stiffness: 400, damping: 40 }),
                rotateY: useSpring(rotateY, { stiffness: 400, damping: 40 })
            }}
            className="group relative"
        >
            {/* Glossy Border Effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-br from-indigo-500 via-transparent to-violet-500 rounded-[3rem] opacity-20 group-hover:opacity-100 transition-opacity duration-700 blur-[1px]"></div>

            <div className="relative bg-slate-900/80 backdrop-blur-2xl rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl transition-all duration-700">
                <div className="relative h-72 overflow-hidden">
                    <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
                    <div className="absolute top-6 left-6">
                        <span className="bg-indigo-600 px-5 py-2 rounded-2xl text-[10px] font-black text-white uppercase tracking-widest shadow-2xl">
                            {course.category}
                        </span>
                    </div>
                </div>

                <div className="p-10 relative">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} className={i < Math.floor(course.rating) ? "text-indigo-400 fill-current" : "text-slate-700"} />
                            ))}
                        </div>
                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Verified Content</span>
                    </div>

                    <h3 className="text-3xl font-black text-white mb-6 leading-[1.1] group-hover:text-indigo-400 transition-colors line-clamp-2">
                        <Link to={`/course/${course._id}`}>{course.title}</Link>
                    </h3>

                    <p className="text-slate-400 text-sm font-medium mb-10 line-clamp-2 leading-relaxed opacity-80 group-hover:opacity-100 transition-opacity">
                        {course.description}
                    </p>

                    <div className="flex items-center justify-between pt-8 border-t border-white/5">
                        <div className="flex items-center gap-4">
                            <div className="relative">
                                <img
                                    src={`https://ui-avatars.com/api/?name=${course.instructor}&background=6366f1&color=fff`}
                                    className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white/10"
                                    alt=""
                                />
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-indigo-500 rounded-lg flex items-center justify-center border-2 border-slate-900">
                                    <Sparkles size={10} className="text-white" />
                                </div>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Architect</p>
                                <p className="text-sm font-bold text-slate-200">{course.instructor}</p>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-black text-white tracking-tighter">${course.price}</p>
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const HomePage = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const giantTextX = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/courses');
                setCourses(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching courses:', error);
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div ref={containerRef} className="bg-slate-950 min-h-screen selection:bg-indigo-500 selection:text-white overflow-hidden">
            {/* Film Grain Overlay */}
            <div className="cinematic-grain"></div>

            {/* Cinematic Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden border-b border-white/5">
                {/* Background Atmosphere */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-0 left-0 w-full h-full animate-mesh opacity-50"></div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.1)_0%,transparent_70%)] pointer-events-none"></div>
                </div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-1 gap-16 items-center z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 2 }}
                    >
                        <motion.div
                            initial={{ letterSpacing: "1em", opacity: 0, filter: "blur(20px)" }}
                            animate={{ letterSpacing: "0.4em", opacity: 1, filter: "blur(0px)" }}
                            transition={{ duration: 2, ease: "easeOut" }}
                            className="inline-flex items-center gap-3 px-8 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full text-[10px] font-black uppercase tracking-[0.5em] text-indigo-400 mb-12 shadow-[0_0_50px_rgba(99,102,241,0.2)]"
                        >
                            <Sparkles size={14} className="animate-pulse" /> Cinematic Experience 2026
                        </motion.div>

                        <h1 className="text-7xl md:text-[8rem] font-black text-white tracking-[-0.05em] leading-[0.85] mb-12">
                            <CinematicText text="MASTERING" className="block text-indigo-500" /><br />
                            <CinematicText text="THE" className="block italic text-parallax-outline" />
                            <CinematicText text="FUTURE" className="block" />
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.5, duration: 1 }}
                            className="text-2xl text-slate-400 font-medium max-w-2xl mx-auto mb-16 leading-relaxed opacity-60 italic"
                        >
                            "Cuộc cách mạng lập trình bắt đầu từ cái nhìn khác biệt. Hãy viết nên câu chuyện của chính mình tại Moon Learning."
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                            className="flex flex-wrap justify-center gap-8"
                        >
                            <Link to="/courses" className="group relative px-12 py-6 bg-white text-slate-950 rounded-[2rem] font-black text-xl shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:scale-105 active:scale-95 transition-all overflow-hidden">
                                <span className="relative z-10 flex items-center gap-3 italic">
                                    KHÁM PHÁ NGAY <ChevronRight size={24} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-violet-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                                <div className="absolute inset-0 bg-white group-hover:opacity-0 transition-opacity"></div>
                            </Link>
                            <button className="px-12 py-6 bg-transparent text-white rounded-[2rem] font-black text-xl border-2 border-white/10 hover:bg-white/5 transition-all flex items-center gap-3 backdrop-blur-sm">
                                <PlayCircle size={24} className="text-indigo-500" /> XEM TRAILER
                            </button>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Vertical Scroll Indicator */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-30"
                >
                    <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
                    <span className="text-[10px] font-black tracking-widest text-white uppercase">SCROLL</span>
                </motion.div>
            </section>

            {/* Giant Parallax Background Text */}
            <div className="relative z-0">
                <motion.div
                    style={{ x: giantTextX }}
                    className="absolute top-0 whitespace-nowrap text-[25rem] font-black text-parallax-outline pointer-events-none select-none italic"
                >
                    MOON LEARNING PLATFORM
                </motion.div>
            </div>

            {/* Cinematic Stats Section */}
            <section className="relative py-48 z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <StatCard icon={Users} value="150" label="SQUAD SIZE" delay={0.1} />
                        <StatCard icon={BookOpen} value="42" label="PROJECTS" delay={0.2} />
                        <StatCard icon={Trophy} value="9.8" label="IMPACT SCORE" delay={0.3} />
                        <StatCard icon={Layers} value="24/7" label="UPTIME" delay={0.4} />
                    </div>
                </div>
            </section>

            {/* Dark Grid Courses Section */}
            <section id="courses" className="relative py-48 z-10 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                        >
                            <span className="text-indigo-500 text-xs font-black uppercase tracking-[0.5em] mb-6 block drop-shadow-[0_0_10px_rgba(99,102,241,0.5)]">The Collection</span>
                            <h2 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">THE <br /><span className="italic text-parallax-outline">CINEMATIC</span> <br />CATALOG</h2>
                        </motion.div>
                        <motion.p
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1 }}
                            className="text-slate-500 font-bold max-w-sm text-lg leading-relaxed uppercase tracking-tighter"
                        >
                            Mỗi lộ trình là một tác phẩm. Mỗi bài học là một khung hình. Chào mừng bạn đến với kỷ nguyên mới của giáo dục số.
                        </motion.p>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-[600px] bg-white/5 rounded-[4rem] border border-white/5 animate-pulse">
                            <div className="w-24 h-24 border-8 border-indigo-500/20 border-t-indigo-500 rounded-full animate-spin mb-8 shadow-[0_0_50px_rgba(99,102,241,0.2)]"></div>
                            <p className="font-black text-slate-500 uppercase tracking-[1em] text-sm italic">Synchronizing Data...</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                            {courses.map((course, index) => (
                                <CourseCard key={course._id} course={course} index={index} />
                            ))}
                        </div>
                    )}

                    <div className="mt-40 text-center">
                        <Link to="/courses" className="group relative inline-flex items-center gap-6 text-2xl font-black text-white italic">
                            KIẾN TẠO TƯƠNG LAI CỦA BẠN
                            <div className="w-20 h-20 bg-white/5 border border-white/10 rounded-[2rem] flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white group-hover:scale-110 transition-all shadow-2xl">
                                <ArrowRight size={32} />
                            </div>
                        </Link>
                    </div>
                </div>
            </section>

            {/* High-Concept CTA Section */}
            <section className="relative py-64 px-6 overflow-hidden">
                {/* Visual Depth Background */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 mix-blend-overlay"></div>
                    <div className="absolute bottom-0 left-0 w-full h-full bg-gradient-to-t from-indigo-500/10 to-transparent"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, filter: "blur(20px)" }}
                    whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className="max-w-7xl mx-auto rounded-[5rem] p-16 md:p-40 text-center relative border border-white/5 bg-slate-900/50 backdrop-blur-3xl shadow-[0_100px_100px_rgba(0,0,0,0.5)]"
                >
                    <div className="relative z-10">
                        <motion.div
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="text-indigo-500 text-[10px] font-black uppercase tracking-[1em] mb-12 block"
                        >
                            Final Chapter
                        </motion.div>
                        <h2 className="text-6xl md:text-[8rem] font-black text-white tracking-[-0.05em] mb-16 italic uppercase leading-[0.85]">WRITTEN BY <br /><span className="text-parallax-outline">YOU.</span></h2>
                        <div className="flex justify-center flex-wrap gap-10">
                            <Link to="/register" className="px-16 py-8 bg-indigo-600 text-white rounded-[2rem] font-black text-2xl hover:bg-indigo-500 transition-all shadow-[0_20px_50px_rgba(99,102,241,0.4)] hover:scale-105 active:scale-95 italic">
                                GIA NHẬP ĐỘI NGŨ
                            </Link>
                            <Link to="/about" className="px-16 py-8 bg-white/5 text-white rounded-[2rem] font-black text-2xl hover:bg-white/10 transition-all border border-white/10 backdrop-blur-md">
                                TÌM HIỂU THÊM
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Global Footer Grain */}
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        </div>
    );
};

export default HomePage;
