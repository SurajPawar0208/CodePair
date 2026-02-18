import React, { useState, useEffect } from 'react';
import TinderCard from 'react-tinder-card';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useSocket } from '../context/SocketContext';
import toast from 'react-hot-toast';
import { Users, Wifi, MapPin, Code } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();
    const socket = useSocket();
    const navigate = useNavigate();

    useEffect(() => {
        fetchMatches();
    }, []);

    const fetchMatches = async () => {
        try {
            const { data } = await axios.get('http://localhost:5005/api/matches/explore', {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setMatches(data);
            setLoading(false);
        } catch (err) {
            toast.error('Failed to fetch matches');
            setLoading(false);
        }
    };

    const onSwipe = async (direction, targetUserId) => {
        if (direction === 'right') {
            try {
                const { data } = await axios.post('http://localhost:5005/api/matches/swipe',
                    { targetUserId, direction: 'right' },
                    { headers: { Authorization: `Bearer ${user.token}` } }
                );

                if (data.isMatch) {
                    toast.success("IT'S A MATCH!", {
                        duration: 5000,
                        icon: '🔥',
                        style: {
                            background: '#39FF14',
                            color: '#000',
                            fontWeight: 'bold'
                        }
                    });
                    confetti({
                        particleCount: 150,
                        spread: 70,
                        origin: { y: 0.6 },
                        colors: ['#39FF14', '#ffffff', '#000000']
                    });

                    setTimeout(() => navigate('/team-chat'), 3000);
                }
            } catch (err) {
                toast.error('Swipe action failed');
            }
        }
    };

    if (loading) return <div className="min-h-screen bg-dark flex items-center justify-center neon-text text-2xl animate-pulse uppercase italic tracking-tighter">Scanning for nearby developers...</div>;

    return (
        <div className="min-h-screen pt-10 px-4 overflow-hidden relative">
            <div className="absolute top-10 left-1/2 -translate-x-1/2 text-center pointer-events-none opacity-20">
                <h1 className="text-[12rem] font-black italic tracking-tighter select-none">MATCHING_</h1>
            </div>

            <div className="max-w-md mx-auto relative h-[600px] z-10">
                {matches.length > 0 ? (
                    matches.map((match) => (
                        <TinderCard
                            className="absolute"
                            key={match._id}
                            onSwipe={(dir) => onSwipe(dir, match._id)}
                            preventSwipe={['up', 'down']}
                        >
                            <div className="w-[350px] h-[500px] glass border-2 border-white/10 rounded-3xl p-8 flex flex-col justify-between cursor-grab active:cursor-grabbing select-none backdrop-blur-xl">
                                <div className="space-y-6">
                                    <div className="flex justify-between items-start">
                                        <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-neon to-dark flex items-center justify-center text-3xl font-bold border border-white/20 text-dark">
                                            {match.name[0]}
                                        </div>
                                        <div className="flex flex-col items-end gap-2">
                                            <span className="bg-neon/20 text-neon px-3 py-1 rounded-full text-xs font-bold border border-neon/30 flex items-center gap-1 uppercase tracking-tighter shadow-[0_0_10px_rgba(57,255,20,0.2)]">
                                                <span className="w-2 h-2 bg-neon rounded-full animate-pulse" />
                                                {match.matchScore}% Match
                                            </span>
                                            {match.isOnline && (
                                                <span className="text-[10px] text-neon/60 font-mono uppercase tracking-widest">Active_</span>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className="text-3xl font-black italic tracking-tighter uppercase text-white">{match.name}</h2>
                                        <p className="text-gray-400 flex items-center gap-1 mt-1 text-sm">
                                            <MapPin size={14} /> {match.preferredContest}
                                        </p>
                                    </div>

                                    <div className="space-y-3 pt-4 border-t border-white/5">
                                        <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em]">Core Arsenal_</label>
                                        <div className="flex flex-wrap gap-2">
                                            {match.skills.map((skill, i) => (
                                                <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 text-xs font-mono text-white">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono italic uppercase tracking-widest pt-6 border-t border-white/5">
                                    <span>Swipe Left to Ignore</span>
                                    <span>Right to Pair</span>
                                </div>
                            </div>
                        </TinderCard>
                    ))
                ) : (
                    <div className="text-center pt-24 space-y-4">
                        <Users size={64} className="mx-auto text-gray-700 mb-4 animate-pulse" />
                        <h3 className="text-2xl font-bold text-gray-400 uppercase italic tracking-tighter">End of the line_</h3>
                        <p className="text-gray-600 text-sm max-w-xs mx-auto">All eligible developers have been scanned. Check back when more hackers sync to the grid.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
