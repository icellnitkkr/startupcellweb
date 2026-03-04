'use client';

import { motion } from 'framer-motion';
import { Lightbulb, Handshake, Rocket } from 'lucide-react';

const features = [
    {
        title: 'IDEATION\nSUPPORT',
        icon: <Lightbulb className="w-12 h-12 text-yellow-400 mb-4" strokeWidth={1.5} />,
    },
    {
        title: 'NETWORK &\nMENTORSHIP',
        icon: <Handshake className="w-12 h-12 text-yellow-400 mb-4" strokeWidth={1.5} />,
    },
    {
        title: 'FUNDING\nPATHWAYS',
        icon: <Rocket className="w-12 h-12 text-yellow-400 mb-4" strokeWidth={1.5} />,
    },
];

export default function FeatureCards() {
    return (
        <section className="relative w-full px-6 md:px-20 py-10 z-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.2 }}
                        whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(250, 204, 21, 0.3)' }}
                        className="relative p-8 rounded-xl border border-yellow-500/40 bg-black/40 backdrop-blur-sm flex flex-col items-center justify-center text-center overflow-hidden group cursor-pointer"
                    >
                        {/* Subtle glow effect behind card */}
                        <div className="absolute inset-0 bg-gradient-to-b from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                        <div className="relative z-10 flex flex-col items-center">
                            {feature.icon}
                            <h3 className="text-white font-bold text-lg md:text-xl uppercase tracking-wider whitespace-pre-line">
                                {feature.title}
                            </h3>
                        </div>

                        {/* Bottom glowing border effect */}
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
