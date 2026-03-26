import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, User, Send, CheckCircle, Clock } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminMessages = () => {
    const [conversations, setConversations] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);
    const [messages, setMessages] = useState([]);
    const [reply, setReply] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchConversations();
    }, []);

    useEffect(() => {
        if (selectedUser) {
            fetchChatHistory(selectedUser._id);
            // Polling for new messages
            const interval = setInterval(() => fetchChatHistory(selectedUser._id), 5000);
            return () => clearInterval(interval);
        }
    }, [selectedUser]);

    const fetchConversations = async () => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get('http://localhost:5000/api/messages/admin-conversations', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setConversations(data);
            setLoading(false);
        } catch (error) {
            toast.error('Không thể tải danh sách hội thoại');
        }
    };

    const fetchChatHistory = async (userId) => {
        try {
            const token = localStorage.getItem('token');
            const { data } = await axios.get(`http://localhost:5000/api/messages/admin-chat/${userId}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setMessages(data);
        } catch (error) {
            console.error('Error fetching chat:', error);
        }
    };

    const handleSendReply = async (e) => {
        e.preventDefault();
        if (!reply.trim() || !selectedUser) return;

        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/messages/admin-reply', {
                content: reply,
                userId: selectedUser._id
            }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setReply('');
            fetchChatHistory(selectedUser._id);
        } catch (error) {
            toast.error('Không thể gửi tin nhắn');
        }
    };

    return (
        <div className="h-[calc(100vh-140px)] flex gap-6">
            {/* Left: Conversations List */}
            <div className="w-80 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                <div className="p-6 border-b border-slate-50">
                    <h2 className="text-xl font-black text-slate-900">Hỗ trợ khách hàng</h2>
                    <div className="mt-4 relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Tìm khách hàng..."
                            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium"
                        />
                    </div>
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-2">
                    {conversations.map((conv) => (
                        <button
                            key={conv._id}
                            onClick={() => setSelectedUser(conv.user)}
                            className={`w-full p-4 rounded-2xl flex items-center gap-4 transition-all ${selectedUser?._id === conv.user._id ? 'bg-indigo-50 border border-indigo-100' : 'hover:bg-slate-50 border border-transparent'
                                }`}
                        >
                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex-shrink-0 flex items-center justify-center overflow-hidden">
                                {conv.user.avatar ? (
                                    <img src={conv.user.avatar} alt="" className="w-full h-full object-cover" />
                                ) : (
                                    <User className="text-slate-400" />
                                )}
                            </div>
                            <div className="flex-1 text-left min-w-0">
                                <p className="font-bold text-slate-900 truncate">{conv.user.name}</p>
                                <p className="text-xs text-slate-500 truncate mt-0.5">{conv.latestMessage.content}</p>
                            </div>
                            <div className="text-[10px] text-slate-400 font-bold whitespace-nowrap">
                                {new Date(conv.latestMessage.createdAt).getHours()}:{new Date(conv.latestMessage.createdAt).getMinutes()}
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Right: Chat Window */}
            <div className="flex-1 bg-white rounded-3xl shadow-sm border border-slate-100 flex flex-col overflow-hidden">
                {selectedUser ? (
                    <>
                        {/* Chat Header */}
                        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black">
                                    {selectedUser.name.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900">{selectedUser.name}</h3>
                                    <p className="text-xs text-emerald-500 font-bold flex items-center gap-1">
                                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div> Trực tuyến
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/30">
                            {messages.map((msg, idx) => (
                                <div key={idx} className={`flex ${msg.isAdmin ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[70%] p-4 rounded-2xl text-[13px] font-medium leading-relaxed shadow-sm ${msg.isAdmin
                                            ? 'bg-indigo-600 text-white rounded-tr-none'
                                            : 'bg-white text-slate-700 border border-slate-100 rounded-tl-none'
                                        }`}>
                                        {msg.content}
                                        <div className={`text-[9px] mt-1.5 font-bold uppercase tracking-widest ${msg.isAdmin ? 'text-white/60 text-right' : 'text-slate-400'}`}>
                                            {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Reply Form */}
                        <form onSubmit={handleSendReply} className="p-6 border-t border-slate-50 bg-white">
                            <div className="relative flex items-center">
                                <input
                                    type="text"
                                    placeholder="Nhập câu trả lời..."
                                    value={reply}
                                    onChange={(e) => setReply(e.target.value)}
                                    className="w-full pl-6 pr-16 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/10 transition-all font-medium"
                                />
                                <button
                                    type="submit"
                                    disabled={!reply.trim()}
                                    className="absolute right-2 p-3 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-all disabled:opacity-50"
                                >
                                    <Send size={18} />
                                </button>
                            </div>
                        </form>
                    </>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
                        <div className="w-20 h-20 bg-indigo-50 text-indigo-600 rounded-3xl flex items-center justify-center mb-6">
                            <Clock size={40} />
                        </div>
                        <h3 className="text-2xl font-black text-slate-900">Chưa chọn hội thoại</h3>
                        <p className="max-w-xs text-slate-500 font-medium mt-2">Chọn một khách hàng từ danh sách bên trái để bắt đầu hỗ trợ.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminMessages;
