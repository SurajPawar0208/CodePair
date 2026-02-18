import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import TeamChat from './pages/TeamChat';
import Profile from './pages/Profile';

function App() {
    return (
        <Router>
            <AuthProvider>
                <SocketProvider>
                    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-neon selection:text-dark font-sans tracking-tight">
                        <Navbar />
                        <Routes>
                            <Route path="/" element={<Landing />} />
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<Signup />} />
                            <Route
                                path="/dashboard"
                                element={
                                    <ProtectedRoute>
                                        <Dashboard />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/team-chat"
                                element={
                                    <ProtectedRoute>
                                        <TeamChat />
                                    </ProtectedRoute>
                                }
                            />
                            <Route
                                path="/profile"
                                element={
                                    <ProtectedRoute>
                                        <Profile />
                                    </ProtectedRoute>
                                }
                            />
                            <Route path="*" element={<div className="min-h-screen flex flex-col items-center justify-center text-4xl font-black neon-text uppercase italic tracking-tighter bg-dark space-y-4">
                                <span className="text-9xl opacity-10">404</span>
                                <span>Access Denied_</span>
                                <p className="text-sm font-mono text-gray-500 tracking-widest normal-case not-italic">Requested resource not found on this node.</p>
                            </div>} />
                        </Routes>
                        <Toaster position="bottom-right" />
                    </div>
                </SocketProvider>
            </AuthProvider>
        </Router>
    );
}

export default App;
