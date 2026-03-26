import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Users, Award, Globe } from 'lucide-react';

const AboutPage = () => {
    const stats = [
        { icon: <Users className="w-6 h-6 text-indigo-600" />, value: '10K+', label: 'Students' },
        { icon: <BookOpen className="w-6 h-6 text-indigo-600" />, value: '200+', label: 'Courses' },
        { icon: <Award className="w-6 h-6 text-indigo-600" />, value: '50+', label: 'Instructors' },
        { icon: <Globe className="w-6 h-6 text-indigo-600" />, value: '100+', label: 'Countries' },
    ];

    return (
        <div className="pt-24 min-h-screen bg-gray-50">
            {/* Hero Section */}
            <section className="relative pb-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
                    >
                        We Empower <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Learning</span> <br />
                        Without Boundaries
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-600 max-w-2xl mx-auto mb-12"
                    >
                        MoonCourses is a premier destination for online education. We believe everyone should have the opportunity to create progress through technology and develop the skills of tomorrow.
                    </motion.p>
                </div>
            </section>

            {/* Stats */}
            <section className="py-12 bg-white border-y border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="flex flex-col items-center p-6 bg-gray-50 rounded-2xl"
                            >
                                <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mb-4">
                                    {stat.icon}
                                </div>
                                <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                                <p className="text-gray-500 font-medium">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h2>
                        <div className="prose text-gray-600 space-y-4 text-lg">
                            <p>
                                At MoonCourses, our mission is to make high-quality education accessible to everyone, everywhere.
                                We partner with leading instructors and institutions to bring you the latest in technology, business, and creative skills.
                            </p>
                            <p>
                                Whether you're looking to start a new career, advance in your current role, or explore a new hobby,
                                we provide the tools and community you need to succeed.
                            </p>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-3xl transform rotate-3 opacity-20"></div>
                        <img
                            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop"
                            alt="Team working together"
                            className="relative rounded-3xl shadow-xl hover:scale-[1.02] transition-transform duration-500"
                        />
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
