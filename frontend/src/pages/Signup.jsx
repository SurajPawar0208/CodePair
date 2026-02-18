import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Signup = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        skills: '',
        preferredContest: 'CodeStreet'
    });

    const { signup } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const userData = {
                ...formData,
                skills: formData.skills.split(',').map(s => s.trim())
            };
            await signup(userData);
            toast.success('Account Created!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Signup Failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 py-12">
            <div className="max-w-md w-full glass p-10 border border-white/10 space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-black neon-text uppercase tracking-widest">Register_</h2>
                    <p className="text-gray-400 mt-2">Join the elite hacking community</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Full Name</label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="Elliot Alderson"
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Email</label>
                        <input
                            type="email"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="fsociety@codepair.io"
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Skills (Comma separated)</label>
                        <input
                            type="text"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="React, Node.js, Python"
                            onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Preferred Contest</label>
                        <select
                            className="w-full bg-dark border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            onChange={(e) => setFormData({ ...formData, preferredContest: e.target.value })}
                        >
                            <option value="CodeStreet">CodeStreet</option>
                            <option value="HackSlash">HackSlash</option>
                            <option value="BitCode">BitCode</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Password</label>
                        <input
                            type="password"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="••••••••"
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            required
                        />
                    </div>

                    <button className="w-full py-4 bg-neon text-dark font-black text-lg hover:shadow-[0_0_20px_#39FF14] transition-all uppercase">
                        Initialize Account
                    </button>
                </form>

                <p className="text-center text-gray-400">
                    Existing user? <Link to="/login" className="text-neon hover:underline">Access Login</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;
