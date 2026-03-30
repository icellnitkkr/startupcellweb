import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Background from "@/components/layout/Background";
import Navbar from "@/components/layout/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Startup Cell - NIT Kurukshetra",
    description: "The central hub for entrepreneurship and innovation at NIT Kurukshetra",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth" suppressHydrationWarning>
            <body 
                className={`${inter.className} antialiased min-h-screen flex flex-col`}
                suppressHydrationWarning
            >
                <Background />
                <Navbar />
                <main className="flex-grow">
                    {children}
                </main>
            </body>
        </html>
    );
}