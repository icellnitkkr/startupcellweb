'use client';

import { useState } from "react";
import { motion } from "framer-motion";
import { User, Lock, Mail } from "lucide-react";
import Link from "next/link";

import Footer from "@/components/layout/Footer";
import Background from "@/components/layout/Background";

import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

import { BRANCHES } from "@/constants";

export default function SignupPage() {

  const [name, setName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [branch, setBranch] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleVerify = () => {
    if (!rollNumber) return;

    const email = `${rollNumber}@nitkkr.ac.in`;

    console.log("OTP sent to:", email);

    setOtpSent(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    console.log({
      name,
      rollNumber,
      branch,
      password,
      confirmPassword
    });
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

          <div className="backdrop-blur-xl bg-black/40 border border-yellow-500/30 rounded-2xl p-10 shadow-[0_0_40px_rgba(234,179,8,0.15)] flex flex-col gap-8">

            <div className="text-center">
              <h2 className="text-3xl font-bold">
                Create <span className="text-yellow-400">Account</span>
              </h2>

              <p className="text-gray-400 mt-2">
                Join Startup Cell
              </p>
            </div>

            <form className="flex flex-col gap-6" onSubmit={handleSubmit}>

              <Input
                icon={<User className="w-5 h-5"/>}
                placeholder="Student Name"
                value={name}
                onChange={(e)=>setName(e.target.value)}
              />

              {/* Roll Number + Verify */}

              <div className="flex gap-3">

                <Input
                  icon={<Mail className="w-5 h-5"/>}
                  placeholder="Roll Number"
                  value={rollNumber}
                  onChange={(e)=>setRollNumber(e.target.value)}
                />

                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleVerify}
                >
                  Verify
                </Button>

              </div>

              {otpSent && (
                <p className="text-green-400 text-sm">
                  OTP sent to {rollNumber}@nitkkr.ac.in
                </p>
              )}

              {/* Branch Dropdown */}

              <select
                className="bg-black/40 border border-yellow-500/30 rounded-lg p-3 text-gray-300"
                value={branch}
                onChange={(e)=>setBranch(e.target.value)}
              >

                <option value="">Select Branch</option>

                {BRANCHES.map((b)=>(
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}

              </select>

              <Input
                icon={<Lock className="w-5 h-5"/>}
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
              />

              <Input
                icon={<Lock className="w-5 h-5"/>}
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e)=>setConfirmPassword(e.target.value)}
              />

              <Button type="submit" variant="primary">
                Create Account
              </Button>

            </form>

            <div className="text-center text-sm text-gray-400">

              <span>Already have an account?</span>

              <Link
                href="/login"
                className="ml-2 hover:text-yellow-400"
              >
                Sign In
              </Link>

            </div>

          </div>

        </motion.div>

      </main>

      <Footer />

    </div>
  );
}