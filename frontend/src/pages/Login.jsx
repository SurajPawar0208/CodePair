import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await login(email, password);
            toast.success('Login Successful!');
            navigate('/dashboard');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login Failed');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6">
            <div className="max-w-md w-full glass p-10 border border-white/10 space-y-8">
                <div className="text-center">
                    <h2 className="text-3xl font-black neon-text uppercase tracking-widest">Login_</h2>
                    <p className="text-gray-400 mt-2">Enter the system to find partners</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Email Address</label>
                        <input
                            type="email"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="hacker@codepair.io"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold uppercase text-gray-400">Password</label>
                        <input
                            type="password"
                            className="w-full bg-white/5 border border-white/10 p-4 focus:border-neon outline-none transition-all text-white"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button className="w-full py-4 bg-neon text-dark font-black text-lg hover:shadow-[0_0_20px_#39FF14] transition-all uppercase">
                        Access System
                    </button>
                </form>

                <p className="text-center text-gray-400">
                    New here? <Link to="/signup" className="text-neon hover:underline">Register New User</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
