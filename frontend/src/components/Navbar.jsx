import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Terminal, LogOut, User as UserIcon } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center border-b border-white/10">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold neon-text">
                <Terminal size={28} />
                <span>CodePair</span>
            </Link>

            <div className="flex items-center gap-6">
                {user ? (
                    <>
                        <Link to="/dashboard" className="hover:text-neon transition-colors">Find Partner</Link>
                        <Link to="/profile" className="flex items-center gap-1 hover:text-neon transition-colors">
                            <UserIcon size={18} />
                            <span>{user.name}</span>
                        </Link>
                        <button
                            onClick={handleLogout}
                            className="px-4 py-2 border border-red-500/50 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-all flex items-center gap-2"
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="hover:text-neon transition-colors">Login</Link>
                        <Link
                            to="/signup"
                            className="px-6 py-2 bg-neon text-dark font-bold rounded-md hover:bg-hacker transition-all shadow-[0_0_15px_rgba(57,255,20,0.4)]"
                        >
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
