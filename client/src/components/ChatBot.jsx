import React, { useState, useRef, useEffect, useContext } from 'react';
import { MessageCircle, X, Send, Bot, User, Headphones, Sparkles, LogIn } from 'lucide-react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ChatBot = () => {
    const { user } = useContext(AuthContext);
    const [isOpen, setIsOpen] = useState(false);
    const [chatMode, setChatMode] = useState('ai'); // 'ai' or 'admin'
    const [aiMessages, setAiMessages] = useState([
        { role: 'bot', content: 'Chào bạn! Tôi là MoonAI. Tôi có thể giúp gì cho quá trình học tập của bạn?' }
    ]);
    const [adminMessages, setAdminMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [aiMessages, adminMessages, isTyping, chatMode]);

    // Polling for admin messages when in admin mode
    useEffect(() => {
        let interval;
        if (isOpen && chatMode === 'admin' && user) {
            fetchAdminMessages();
            interval = setInterval(fetchAdminMessages, 5000);
        }
        return () => clearInterval(interval);
    }, [isOpen, chatMode, user]);

    useEffect(() => {
        const handleOpenSupport = () => {
            setIsOpen(true);
            setChatMode('admin');
        };
        window.addEventListener('open-admin-chat', handleOpenSupport);
        return () => window.removeEventListener('open-admin-chat', handleOpenSupport);
    }, []);

    const fetchAdminMessages = async () => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get('http://localhost:5000/api/messages/user-history', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setAdminMessages(data);
        } catch (error) {
            console.error('Fetch error:', error);
        }
    };

    const handleSendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        if (chatMode === 'ai') {
            const userMessage = { role: 'user', content: input };
            setAiMessages(prev => [...prev, userMessage]);
            setInput('');
            setIsTyping(true);

            try {
                const { data } = await axios.post('http://localhost:5000/api/chat', { message: input });
                setAiMessages(prev => [...prev, { role: 'bot', content: data.response }]);
            } catch (error) {
                setAiMessages(prev => [...prev, { role: 'bot', content: 'Xin lỗi, tôi gặp chút trục trặc. Bạn thử lại sau nhé!' }]);
            } finally {
                setIsTyping(false);
            }
        } else {
            // Admin Chat Mode
            if (!user) return;
            try {
                const token = localStorage.getItem('token');
                const content = input;
                setInput('');
                await axios.post('http://localhost:5000/api/messages/user-send', { content }, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                fetchAdminMessages();
            } catch (error) {
                console.error('Send error:', error);
            }
        }
    };

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">
            {/* Chat Window */}
            {isOpen && (
                <div className="mb-4 w-[380px] h-[580px] bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-300">
                    {/* Mode Toggle Header */}
                    <div className="flex bg-slate-100 p-1.5 rounded-t-3xl border-b border-slate-200">
                        <button
                            onClick={() => setChatMode('ai')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${chatMode === 'ai' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <Sparkles size={14} /> Trợ lý AI
                        </button>
                        <button
                            onClick={() => setChatMode('admin')}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-2xl text-[11px] font-black uppercase tracking-widest transition-all ${chatMode === 'admin' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                                }`}
                        >
                            <Headphones size={14} /> Support Admin
                        </button>
                    </div>

                    {/* Chat Content */}
                    <div className="flex-1 flex flex-col min-h-0">
                        {chatMode === 'admin' && !user ? (
                            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-slate-50/50">
                                <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-3xl flex items-center justify-center mb-6">
                                    <LogIn size={32} />
                                </div>
                                <h4 className="text-xl font-black text-slate-900 leading-tight">Đăng nhập để chat với Admin</h4>
                                <p className="text-slate-500 text-sm font-medium mt-3">Chúng tôi sẵn sàng hỗ trợ bạn bất cứ lúc nào!</p>
                                <Link
                                    to="/login"
                                    onClick={() => setIsOpen(false)}
                                    className="mt-8 px-8 py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
                                >
                                    Đăng nhập ngay
                                </Link>
                            </div>
                        ) : (
                            <>
                                <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50 custom-scrollbar">
                                    {chatMode === 'ai' ? (
                                        aiMessages.map((msg, index) => (
                                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`p-3.5 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                                                    }`}>
                                                    {msg.content}
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        adminMessages.map((msg, index) => (
                                            <div key={index} className={`flex ${!msg.isAdmin ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`p-3.5 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${!msg.isAdmin ? 'bg-rose-500 text-white rounded-tr-none' : 'bg-white text-slate-700 rounded-tl-none border border-slate-100'
                                                    }`}>
                                                    {msg.content}
                                                    {msg.isAdmin && <p className="text-[9px] font-black text-rose-500 mt-1 uppercase tracking-tighter">Admin Response</p>}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                    {isTyping && chatMode === 'ai' && (
                                        <div className="flex justify-start">
                                            <div className="bg-white border border-slate-100 p-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
                                                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                                                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                                                <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                                            </div>
                                        </div>
                                    )}
                                    <div ref={messagesEndRef} />
                                </div>

                                {/* Input */}
                                <form onSubmit={handleSendMessage} className="p-4 bg-white border-t border-slate-100">
                                    <div className="relative flex items-center">
                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => setInput(e.target.value)}
                                            placeholder={chatMode === 'ai' ? "Hỏi MoonAI..." : "Chat với hỗ trợ viên..."}
                                            className="w-full pl-4 pr-12 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm font-medium"
                                        />
                                        <button
                                            type="submit"
                                            disabled={!input.trim()}
                                            className={`absolute right-2 p-2.5 text-white rounded-xl shadow-lg transition-all disabled:opacity-50 ${chatMode === 'ai' ? 'bg-indigo-600 shadow-indigo-100' : 'bg-rose-500 shadow-rose-100'
                                                }`}
                                        >
                                            <Send className="w-4 h-4" />
                                        </button>
                                    </div>
                                </form>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`w-16 h-16 rounded-3xl flex items-center justify-center shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 group ${isOpen ? 'bg-slate-900 border-2 border-white/10' : 'bg-indigo-600 shadow-indigo-200'
                    }`}
            >
                {isOpen ? <X className="w-7 h-7 text-white" /> : <MessageCircle className="w-7 h-7 text-white group-hover:rotate-12 transition-transform" />}
            </button>
        </div>
    );
};

export default ChatBot;
