import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, Zap, MessageSquare, Target } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen pt-20 px-6">
            <div className="max-w-6xl mx-auto text-center space-y-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter text-white">
                        FIND YOUR <span className="neon-text underline">PERFECT</span> <br />
                        CODING PARTNER.
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        CodePair matches you with top developers for live hackathons based on skill, contest, and real-time availability.
                    </p>
                    <div className="flex justify-center gap-4 pt-6">
                        <Link to="/signup" className="px-10 py-4 bg-neon text-dark font-black text-xl rounded-none hover:translate-x-1 hover:-translate-y-1 transition-transform shadow-[5px_5px_0px_#fff]">
                            GET STARTED_
                        </Link>
                        <Link to="/login" className="px-10 py-4 border-2 border-white font-bold text-xl hover:bg-white hover:text-dark transition-all text-white">
                            LOGIN_
                        </Link>
                    </div>
                </motion.div>

                <div className="grid md:grid-cols-4 gap-8 pt-20">
                    <FeatureIcon icon={<Zap className="text-neon" />} title="Real-time" desc="Instant matching in < 30s" />
                    <FeatureIcon icon={<Target className="text-neon" />} title="Smart Score" desc="Skill-based compatibility" />
                    <FeatureIcon icon={<Users className="text-neon" />} title="Team Up" desc="Automated team creation" />
                    <FeatureIcon icon={<MessageSquare className="text-neon" />} title="Live Chat" desc="Co-ordinate instantly" />
                </div>
            </div>
        </div>
    );
};

const FeatureIcon = ({ icon, title, desc }) => (
    <div className="glass p-8 border border-white/10 hover:border-neon transition-colors text-left space-y-4">
        {icon}
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <p className="text-gray-400 text-sm">{desc}</p>
    </div>
);

export default Landing;
