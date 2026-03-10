'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Lock } from 'lucide-react';
import Link from 'next/link';

import Footer from '@/components/layout/Footer';
import Background from '@/components/layout/Background';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
    const [rollNumber, setRollNumber] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const formFields = [
        {
            id: 'rollNumber',
            label: 'Roll Number',
            type: 'text',
            placeholder: 'Enter your roll number',
            value: rollNumber,
            setter: setRollNumber,
            icon: <User className="w-5 h-5" />
        },
        {
            id: 'password',
            label: 'Password',
            type: 'password',
            placeholder: 'Enter your password',
            value: password,
            setter: setPassword,
            icon: <Lock className="w-5 h-5" />
        }
    ];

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
                    <div className="backdrop-blur-xl bg-black/40 border border-yellow-500/30 rounded-2xl p-10 shadow-[0_0_40px_rgba(234,179,8,0.15)] flex flex-col gap-8">

                        {/* Title */}
                        <div className="text-center">
                            <h2 className="text-3xl font-bold">
                                Welcome <span className="text-yellow-400">Back</span>
                            </h2>

                            <p className="text-gray-400 mt-2">
                                Sign in to your account
                            </p>
                        </div>

                        {/* FORM */}
                        <form className="flex flex-col" onSubmit={handleSubmit}>

                            <div className="flex flex-col gap-6">
                                {formFields.map((field) => (
                                    <div key={field.id}>
                                        <label className="block text-sm text-gray-300 mb-3 font-medium">
                                            {field.label}
                                        </label>
                                        <Input
                                            icon={field.icon}
                                            type={field.type}
                                            placeholder={field.placeholder}
                                            value={field.value}
                                            onChange={(e) => field.setter(e.target.value)}
                                        />
                                    </div>
                                ))}
                            </div>

                            {/* Fixed Height Error Container (Prevents Layout Shifting & Overlap) */}
                            <div className="py-6 min-h-[5rem] flex items-center justify-center">
                                {error && (
                                    <p className="text-gray-300 text-sm font-medium">
                                        {error}
                                    </p>
                                )}
                            </div>

                            {/* Sign In Button Container */}
                            <div>
                                <Button type="submit" variant="primary">
                                    Sign In
                                </Button>
                            </div>
                        </form>

                        {/* Links */}
                        <div className="mt-8 text-center text-sm text-gray-400 flex flex-col items-center gap-2">
                            <span>Don't have an account?</span>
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