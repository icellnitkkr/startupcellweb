'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="relative z-50 w-full px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
                {/* Startup Cell Logo */}
                <img src="/logo.png" alt="Startup Cell Logo" className="h-12 w-auto cursor-pointer" />
            </div>

            <div className="hidden md:flex items-center gap-8">
                <Link href="/" className="text-gray-300 hover:text-white transition uppercase text-sm font-semibold">Home</Link>
                <Link href="#about" className="text-gray-300 hover:text-white transition uppercase text-sm font-semibold">About</Link>
                <Link href="#initiatives" className="text-gray-300 hover:text-white transition uppercase text-sm font-semibold">Initiatives</Link>
                <Link href="#team" className="text-gray-300 hover:text-white transition uppercase text-sm font-semibold">Team</Link>
                <Link href="#contact" className="text-gray-300 hover:text-white transition uppercase text-sm font-semibold">Contact</Link>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-bold uppercase text-sm px-6 py-2 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.5)]"
                >
                    Join Us
                </motion.button>
            </div>

            <div className="md:hidden">
                <button onClick={() => setIsOpen(!isOpen)} className="text-white">
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="absolute top-full left-0 w-full bg-black/95 border-b border-gray-800 flex flex-col items-center py-6 gap-6 md:hidden">
                    <Link href="/" className="text-white uppercase font-bold" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link href="#about" className="text-white uppercase font-bold" onClick={() => setIsOpen(false)}>About</Link>
                    <Link href="#initiatives" className="text-white uppercase font-bold" onClick={() => setIsOpen(false)}>Initiatives</Link>
                    <Link href="#team" className="text-white uppercase font-bold" onClick={() => setIsOpen(false)}>Team</Link>
                    <Link href="#contact" className="text-white uppercase font-bold" onClick={() => setIsOpen(false)}>Contact</Link>
                </div>
            )}
        </nav>
    );
}
