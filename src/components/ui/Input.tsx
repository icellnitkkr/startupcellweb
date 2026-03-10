import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    icon?: React.ReactNode;
}

export function Input({ icon, className = '', ...props }: InputProps) {
    return (
        <div className={`flex items-center w-full px-5 py-4 bg-black/40 border border-gray-700 rounded-xl focus-within:border-yellow-400 focus-within:ring-1 focus-within:ring-yellow-400 transition ${className}`}>
            {icon && (
                <div className="shrink-0 mr-3 text-gray-400 pointer-events-none">
                    {icon}
                </div>
            )}
            <input
                {...props}
                className="w-full bg-transparent outline-none text-white placeholder:text-gray-500"
            />
        </div>
    );
}
