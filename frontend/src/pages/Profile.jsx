import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';
import { User, Mail, Code, Shield } from 'lucide-react';

const Profile = () => {
    const { user } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        skills: '',
        preferredContest: 'CodeStreet'
    });

    useEffect(() => {
        if (user) {
            setFormData({
                name: user.name,
                email: user.email,
                skills: user.skills ? user.skills.join(', ') : '',
                preferredContest: user.preferredContest || 'CodeStreet'
            });
        }
    }, [user]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        toast.success('System parameters synchronized.', {
            style: {
                background: '#0a0a0a',
                color: '#39FF14',
                border: '1px solid #39FF14'
            }
        });
    };

    return (
        <div className="min-h-screen py-20 px-6 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="flex flex-col md:flex-row gap-12 items-start">
                    {/* Sidebar */}
                    <div className="w-full md:w-1/3 glass p-8 border border-white/10 space-y-8 text-center relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-full h-1 bg-neon opacity-20 group-hover:opacity-100 transition-opacity" />
                        <div className="w-32 h-32 mx-auto rounded-none bg-white/5 flex items-center justify-center text-6xl font-black border-2 border-white/10 text-neon italic tracking-tighter shadow-[0_0_20px_rgba(57,255,20,0.1)]">
                            {user?.name[0]}
                        </div>
                        <div className="space-y-1">
                            <h2 className="text-3xl font-black uppercase tracking-tighter italic text-white leading-none">{user?.name}</h2>
                            <p className="text-gray-500 font-mono text-xs tracking-widest">{user?.email}</p>
                        </div>
                        <div className="pt-8 border-t border-white/5 space-y-4">
                            <div className="flex justify-between text-[10px] uppercase font-black tracking-widest text-gray-500">
                                <span>Connection_</span>
                                <span className="text-neon animate-pulse">Established</span>
                            </div>
                            <div className="flex justify-between text-[10px] uppercase font-black tracking-widest text-gray-500">
                                <span>Node_Type_</span>
                                <span className="text-white opacity-40">{user?.role}</span>
                            </div>
                            <div className="flex justify-between text-[10px] uppercase font-black tracking-widest text-gray-500">
                                <span>Assignment_</span>
                                <span className={user?.currentTeamId ? 'text-neon' : 'text-red-500/50'}>
                                    {user?.currentTeamId ? 'Active Team' : 'Unassigned'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="flex-1 glass p-10 border border-white/10 relative">
                        <div className="absolute top-0 right-0 p-4">
                            <Shield size={40} className="text-white opacity-[0.02]" />
                        </div>

                        <h3 className="text-2xl font-black neon-text mb-10 flex items-center gap-3 uppercase italic tracking-tighter underline underline-offset-8">
                            System_Identity_Params_
                        </h3>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Public Alias_</label>
                                <div className="relative">
                                    <User size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neon/40" />
                                    <input
                                        type="text"
                                        className="w-full bg-white/[0.03] border border-white/10 p-4 pl-12 outline-none focus:border-neon font-mono text-sm text-white"
                                        value={formData.name}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Secure Endpoint_</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neon/40" />
                                    <input
                                        type="email"
                                        className="w-full bg-white/[0.03] border border-white/10 p-4 pl-12 outline-none focus:border-neon font-mono text-sm text-white"
                                        value={formData.email}
                                        readOnly
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Tech Stack Matrix_</label>
                                <div className="relative">
                                    <Code size={16} className="absolute left-4 top-5 text-neon/40" />
                                    <textarea
                                        className="w-full bg-white/[0.03] border border-white/10 p-6 pl-12 outline-none focus:border-neon min-h-[120px] font-mono text-sm text-white"
                                        value={formData.skills}
                                        onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                                        placeholder="React, Node.js, Python, Three.js..."
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-2 space-y-2">
                                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Target Objective_</label>
                                <select
                                    className="w-full bg-dark border border-white/10 p-4 outline-none focus:border-neon text-white font-mono text-sm uppercase"
                                    value={formData.preferredContest}
                                    onChange={(e) => setFormData({ ...formData, preferredContest: e.target.value })}
                                >
                                    <option value="CodeStreet">CodeStreet</option>
                                    <option value="HackSlash">HackSlash</option>
                                    <option value="BitCode">BitCode</option>
                                </select>
                            </div>

                            <div className="md:col-span-2 pt-6">
                                <button className="w-full md:w-auto px-10 py-4 bg-neon text-dark font-black uppercase italic tracking-tighter hover:shadow-[0_0_30px_#39FF14] transition-all border border-neon active:scale-95">
                                    Sync Params_
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
