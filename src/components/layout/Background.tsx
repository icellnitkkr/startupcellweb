'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Star {
    id: number;
    width: string;
    height: string;
    top: string;
    left: string;
    initialOpacity: number;
    animateOpacity: number[];
    duration: number;
}

interface GoldParticle extends Star {
    xOffset: number; // Gold particles need this for their "sway"
}

export default function Background() {
    const [stars, setStars] = useState<Star[]>([]);
    const [goldDust, setGoldDust] = useState<GoldParticle[]>([]);
    useEffect(() => {
        // Generate Star Particles
        const generatedStars = [...Array(50)].map((_, i) => ({
            id: i,
            width: Math.random() * 2 + 1 + 'px',
            height: Math.random() * 2 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            initialOpacity: Math.random() * 0.5 + 0.1,
            animateOpacity: [Math.random() * 0.5 + 0.1, Math.random() * 0.8 + 0.4, Math.random() * 0.5 + 0.1],
            duration: Math.random() * 3 + 2,
        }));

        // Generate Gold Dust Particles
        const generatedGold = [...Array(30)].map((_, i) => ({
            id: i,
            width: Math.random() * 3 + 1 + 'px',
            height: Math.random() * 3 + 1 + 'px',
            top: Math.random() * 100 + '%',
            left: Math.random() * 100 + '%',
            initialOpacity: Math.random() * 0.6 + 0.2,
            xOffset: Math.random() * 10 - 5,
            duration: Math.random() * 4 + 3,
            animateOpacity: [0.2, 0.8, 0.2],
        }));

        setStars(generatedStars);
        setGoldDust(generatedGold);
    }, []);

    return (
        <div className="fixed inset-0 z-[-1] bg-[#0a0f16] overflow-hidden">
            {/* Dynamic gradients mimicking dust/glow */}
            <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-yellow-600/10 rounded-full blur-[120px] mix-blend-screen" />
            <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-yellow-500/10 rounded-full blur-[120px] mix-blend-screen" />

            {/* Subtle Star Particles */}
            {stars.map((star) => (
                <motion.div
                    key={`star-${star.id}`}
                    className="absolute bg-white rounded-full"
                    style={{
                        width: star.width,
                        height: star.height,
                        top: star.top,
                        left: star.left,
                        opacity: star.initialOpacity,
                    }}
                    animate={{
                        opacity: star.animateOpacity,
                    }}
                    transition={{
                        duration: star.duration,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            {/* Gold Dust Particles */}
            {goldDust.map((gold) => (
                <motion.div
                    key={`gold-${gold.id}`}
                    className="absolute bg-yellow-500 rounded-full blur-[1px]"
                    style={{
                        width: gold.width,
                        height: gold.height,
                        top: gold.top,
                        left: gold.left,
                        opacity: gold.initialOpacity,
                    }}
                    animate={{
                        y: [0, -20, 0],
                        x: [0, gold.xOffset, 0],
                        opacity: gold.animateOpacity,
                    }}
                    transition={{
                        duration: gold.duration,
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