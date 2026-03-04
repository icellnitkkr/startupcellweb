'use client';

import { motion } from 'framer-motion';

export default function CTA() {
    return (
        <section className="relative w-full py-20 px-6 z-10">
            <div className="max-w-4xl mx-auto text-center border border-yellow-500/30 rounded-2xl p-10 md:p-16 bg-black/50 backdrop-blur-md relative overflow-hidden group">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 uppercase tracking-wide relative z-10">
                    Ready to Start Your <span className="text-yellow-400">Journey?</span>
                </h2>
                <p className="text-gray-300 mb-10 text-lg relative z-10 max-w-2xl mx-auto">
                    Join the thriving community of entrepreneurs and innovators at NIT Kurukshetra. Bring your ideas to life.
                </p>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-extrabold uppercase px-10 py-4 rounded-full shadow-[0_0_25px_rgba(234,179,8,0.6)] text-lg relative z-10 tracking-widest"
                >
                    Become a Member
                </motion.button>
            </div>
        </section>
    );
}
