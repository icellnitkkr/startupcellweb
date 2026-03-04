'use client';

import Link from 'next/link';
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative w-full border-t border-gray-800 bg-black/80 backdrop-blur-md pt-16 pb-8 px-6 md:px-20 z-10 text-gray-400">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
                <div className="col-span-1 md:col-span-2">
                    <div className="flex flex-col items-start gap-2 mb-4">
                        <img src="/logo.png" alt="Startup Cell Logo" className="h-14 w-auto" />
                    </div>
                    <p className="max-w-sm mb-6 text-sm">
                        Where ideas ignite. The central hub for entrepreneurship and innovation at NIT Kurukshetra.
                    </p>
                    <div className="flex gap-4 text-emerald-50">
                        <Link href="#" className="hover:text-yellow-400 hover:-translate-y-1 transition transform"><Twitter size={20} /></Link>
                        <Link href="#" className="hover:text-yellow-400 hover:-translate-y-1 transition transform"><Linkedin size={20} /></Link>
                        <Link href="#" className="hover:text-yellow-400 hover:-translate-y-1 transition transform"><Instagram size={20} /></Link>
                        <Link href="#" className="hover:text-yellow-400 hover:-translate-y-1 transition transform"><Github size={20} /></Link>
                    </div>
                </div>

                <div>
                    <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Quick Links</h4>
                    <ul className="flex flex-col gap-2 text-sm">
                        <li><Link href="#about" className="hover:text-yellow-400 transition">About Us</Link></li>
                        <li><Link href="#initiatives" className="hover:text-yellow-400 transition">Initiatives</Link></li>
                        <li><Link href="#team" className="hover:text-yellow-400 transition">Our Team</Link></li>
                        <li><Link href="#contact" className="hover:text-yellow-400 transition">Contact</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4">Contact</h4>
                    <ul className="flex flex-col gap-2 text-sm">
                        <li>startupcell@nitkkr.ac.in</li>
                        <li>NIT Kurukshetra</li>
                        <li>Haryana, India 136119</li>
                    </ul>
                </div>
            </div>

            <div className="max-w-7xl mx-auto text-center border-t border-gray-800 pt-8 text-xs">
                <p>&copy; {new Date().getFullYear()} Startup Cell NIT Kurukshetra. All rights reserved.</p>
            </div>
        </footer>
    );
}
