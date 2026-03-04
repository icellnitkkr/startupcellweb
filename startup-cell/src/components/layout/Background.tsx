'use client';

import { motion } from 'framer-motion';

export default function Background() {
    return (
        <div className="fixed inset-0 z-[-1] bg-[#0a0f16] overflow-hidden">
            {/* Dynamic gradients mimicking dust/glow */}
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-yellow-600/10 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-[120px] mix-blend-screen" />

            {/* Subtle Star Particles */}
            {[...Array(50)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-white rounded-full"
                    style={{
                        width: Math.random() * 2 + 1 + 'px',
                        height: Math.random() * 2 + 1 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        opacity: Math.random() * 0.5 + 0.1,
                    }}
                    animate={{
                        opacity: [Math.random() * 0.5 + 0.1, Math.random() * 0.8 + 0.4, Math.random() * 0.5 + 0.1],
                    }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Gold Dust Particles */}
            {[...Array(30)].map((_, i) => (
                <motion.div
                    key={`gold-${i}`}
                    className="absolute bg-yellow-500 rounded-full blur-[1px]"
                    style={{
                        width: Math.random() * 3 + 1 + 'px',
                        height: Math.random() * 3 + 1 + 'px',
                        top: Math.random() * 100 + '%',
                        left: Math.random() * 100 + '%',
                        opacity: Math.random() * 0.6 + 0.2,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, Math.random() * 10 - 5, 0],
                        opacity: [0.2, 0.8, 0.2],
                    }}
                    transition={{
                        duration: Math.random() * 4 + 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Large Watermark Logo on the right */}
            <div className="absolute top-1/2 right-[10%] transform -translate-y-1/2 opacity-[0.05] pointer-events-none select-none">
                <img src="/bg-watermark.png" alt="Watermark" className="w-[600px] h-auto object-contain opacity-40 mix-blend-screen" />
            </div>
        </div>
    );
}
