import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import { Send, Users, Shield, Terminal } from 'lucide-react';
import axios from 'axios';

const TeamChat = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [team, setTeam] = useState(null);
    const { user } = useAuth();
    const socket = useSocket();
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        if (user?.currentTeamId) {
            fetchTeam();
        }
    }, [user]);

    useEffect(() => {
        if (socket && user?.currentTeamId) {
            socket.emit('join_chat', user.currentTeamId);

            socket.on('message_received', (newMessage) => {
                setMessages((prev) => [...prev, newMessage]);
            });

            return () => {
                socket.off('message_received');
            };
        }
    }, [socket, user]);

    useEffect(scrollToBottom, [messages]);

    const fetchTeam = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5005/api/teams/${user.currentTeamId}`, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setTeam(data);
        } catch (err) {
            console.error(err);
        }
    };

    const sendMessage = (e) => {
        e.preventDefault();
        if (!input.trim() || !socket) return;

        socket.emit('new_message', {
            teamId: user.currentTeamId,
            senderId: user._id,
            message: input
        });
        setInput('');
    };

    if (!user?.currentTeamId) {
        return (
            <div className="min-h-screen flex items-center justify-center px-4">
                <div className="glass p-12 text-center max-w-lg border-white/10 border italic space-y-6">
                    <Shield className="mx-auto text-neon opacity-50" size={64} />
                    <h2 className="text-4xl font-black italic tracking-tighter uppercase">No Active Workspace_</h2>
                    <p className="text-gray-400 font-mono text-sm leading-relaxed">System scan shows you are currently unassigned. Establish a connection with a partner via the dashboard to initialize a team workspace.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row p-6 gap-6 relative">
            {/* Sidebar */}
            <div className="w-full md:w-80 glass border border-white/10 p-6 flex flex-col gap-8 hidden md:flex">
                <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Terminal size={12} className="text-neon" /> Workspace Code_
                    </label>
                    <div className="text-2xl font-black neon-text font-mono truncate tracking-tight">{team?.teamCode || '---'}</div>
                </div>

                <div className="space-y-4">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] flex items-center gap-2">
                        <Users size={12} className="text-neon" /> Node Status_
                    </label>
                    <div className="space-y-4">
                        {team?.members?.map((m) => (
                            <div key={m._id} className="flex items-center gap-3 group">
                                <div className="w-10 h-10 rounded-none bg-white/5 border border-white/10 flex items-center justify-center text-neon font-black text-xs uppercase group-hover:bg-neon group-hover:text-dark transition-all">
                                    {m.name[0]}
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-white uppercase tracking-tight">{m.name} {m._id === user._id && '(You)'}</span>
                                    <div className="flex items-center gap-1.5">
                                        <span className={`w-1.5 h-1.5 rounded-full ${m.isOnline ? 'bg-neon animate-pulse' : 'bg-red-500/50'}`} />
                                        <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">{m.isOnline ? 'Active' : 'Offline'}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Chat Area */}
            <div className="flex-1 glass border border-white/10 flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02] backdrop-blur-md">
                    <h3 className="font-bold flex items-center gap-2 uppercase italic tracking-tighter text-lg">
                        <span className="w-2 h-2 bg-neon rounded-full" /> Live Feed_
                    </h3>
                    <span className="text-[10px] text-gray-500 font-mono border border-white/10 px-2 py-1 uppercase">{team?.contestName}</span>
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-6 font-mono text-sm custom-scrollbar bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]">
                    {messages.map((msg, i) => (
                        <div key={i} className={`flex flex-col ${msg.senderId._id === user._id ? 'items-end' : 'items-start'} animate-in fade-in slide-in-from-bottom-2`}>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest">{msg.senderId.name}</span>
                                <span className="text-[8px] text-gray-600 border-l border-white/10 pl-2">{new Date(msg.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <div className={`px-6 py-3 rounded-none border max-w-[80%] ${msg.senderId._id === user._id
                                    ? 'bg-neon/10 border-neon text-neon shadow-[0_0_15px_rgba(57,255,20,0.1)]'
                                    : 'bg-white/5 border-white/20 text-white'
                                }`}>
                                {msg.message}
                            </div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={sendMessage} className="p-6 border-t border-white/10 bg-black/40 backdrop-blur-xl flex gap-4">
                    <input
                        type="text"
                        className="flex-1 bg-white/5 border border-white/10 p-4 outline-none focus:border-neon transition-all text-white placeholder:text-gray-700 font-mono text-sm"
                        placeholder="Broadcast message to team node..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <button className="p-4 bg-neon text-dark hover:shadow-[0_0_30px_#39FF14] transition-all border border-neon active:scale-95">
                        <Send size={24} />
                    </button>
                </form>
            </div>
        </div>
    );
};

export default TeamChat;
