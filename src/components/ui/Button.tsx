import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    children: React.ReactNode;
    variant?: 'primary' | 'secondary' | 'outline';
}

export function Button({ children, className = '', variant = 'primary', ...props }: ButtonProps) {
    const baseStyles = "w-full font-bold py-4 rounded-full transition-shadow";

    const variants = {
        primary: "bg-gradient-to-r from-yellow-500 to-yellow-300 text-black shadow-[0_0_20px_rgba(234,179,8,0.6)]",
        secondary: "bg-black/60 text-white border border-gray-700 hover:border-gray-500",
        outline: "bg-transparent text-yellow-500 border border-yellow-500 hover:bg-yellow-500/10"
    };

    return (
        <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className={`${baseStyles} ${variants[variant]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
}
