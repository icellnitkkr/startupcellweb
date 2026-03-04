'use client';

import { motion } from 'framer-motion';

export default function Hero() {
    return (
        <section className="relative w-full min-h-[60vh] flex flex-col justify-center px-6 md:px-20 pt-10 pb-20 z-10">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="max-w-3xl"
            >
                <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6">
                    WHERE <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-600">IDEAS IGNITE.</span>
                </h1>
                <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
                    The central hub for entrepreneurship and innovation at NIT Kurukshetra.
                </p>

                <div className="flex flex-wrap gap-4">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-yellow-400 hover:bg-yellow-500 text-black font-bold uppercase text-sm md:text-base px-8 py-3 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.4)] transition"
                    >
                        Apply Now
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-transparent border-2 border-yellow-500 text-white hover:bg-yellow-500/10 font-bold uppercase text-sm md:text-base px-8 py-3 rounded-full transition"
                    >
                        Discover Programs
                    </motion.button>
                </div>
            </motion.div>
        </section>
    );
}
