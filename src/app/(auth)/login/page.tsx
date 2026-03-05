'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock } from 'lucide-react';
import Link from 'next/link';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Background from '@/components/layout/Background';

export default function LoginPage() {
    const [rollNumber, setRollNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!rollNumber || !password) {
            setError('Please fill all fields');
            return;
        }

        console.log({ rollNumber, password });
    };

    return (
        <div className="min-h-screen flex flex-col text-white relative overflow-hidden">

            <Background />

            <main className="flex-grow flex items-center justify-center px-6 py-22 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="w-full max-w-xl mx-auto"
                >
                    {/* LOGIN CARD */}
                    <div className="backdrop-blur-xl bg-black/40 border border-yellow-500/30 rounded-2xl p-10 shadow-[0_0_40px_rgba(234,179,8,0.15)]">

                        {/* Title */}
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold">
                                Welcome <span className="text-yellow-400">Back</span>
                            </h2>

                            <p className="text-gray-400 mt-2">
                                Sign in to your account
                            </p>
                        </div>

                        {/* FORM */}
                        <form className="space-y-6" onSubmit={handleSubmit}>

                            {/* Roll Number */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-3">
                                    Roll Number
                                </label>

                                <div className="flex items-center w-full px-5 py-4 bg-black/40 border border-gray-700 rounded-xl focus-within:border-yellow-400 focus-within:ring-1 focus-within:ring-yellow-400 transition">
                                    <User className="w-5 h-5 text-gray-400 shrink-0 mr-3" />

                                    <input
                                        type="text"
                                        placeholder="Enter your roll number"
                                        value={rollNumber}
                                        onChange={(e) => setRollNumber(e.target.value)}
                                        className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm text-gray-300 mb-3">
                                    Password
                                </label>

                                <div className="flex items-center w-full px-5 py-4 bg-black/40 border border-gray-700 rounded-xl focus-within:border-yellow-400 focus-within:ring-1 focus-within:ring-yellow-400 transition">
                                    <Lock className="w-5 h-5 text-gray-400 shrink-0 mr-3" />

                                    <input
                                        type="password"
                                        placeholder="Enter your password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="text-red-400 text-sm text-center bg-red-900/20 py-3 rounded-lg">
                                    {error}
                                </div>
                            )}

                            {/* Button */}
                            <div className="pt-4">
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-300 text-black font-bold py-4 rounded-full shadow-[0_0_20px_rgba(234,179,8,0.6)]"
                                >
                                    Sign In
                                </motion.button>
                            </div>
                        </form>

                        {/* Links */}
                        <div className="mt-6 text-center text-sm text-gray-400 flex flex-col gap-1">
                            <Link href="/register" className="hover:text-yellow-400 transition">
                                Don't have an account?
                            </Link>

                            <Link href="/forget-password" className="hover:text-yellow-400 transition">
                                Reset Password
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </main>

            <Footer />
        </div>
    );
}