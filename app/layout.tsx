'use client';

import { ReactNode, useState, useEffect } from 'react';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';
import { Moon, Sun } from "lucide-react";

const inter = Inter({ subsets: ['latin'] });
const montserrat = Montserrat({ subsets: ['latin'], weight: '700' });

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    const [theme, setTheme] = useState<'light' | 'dark'>('light');

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
        if (savedTheme) {
            setTheme(savedTheme);
            document.documentElement.classList.add(savedTheme);
        } else {
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            if (prefersDark) {
                setTheme('dark');
                document.documentElement.classList.add('dark');
            }
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light';
        setTheme(newTheme);
        document.documentElement.classList.remove('light', 'dark');
        document.documentElement.classList.add(newTheme);
        localStorage.setItem('theme', newTheme);
    };

    return (
        <html lang="en" className={theme}>
        <body className={`${inter.className} min-h-screen bg-coolGray text-midnightBlue dark:bg-midnightBlue dark:text-alabasterWhite antialiased transition-colors duration-300`}>
        <div className="flex flex-col min-h-screen">
            <header className="sticky top-0 bg-electricBlue/80 dark:bg-electricBlue/90 shadow-custom-dark backdrop-blur-sm z-50">
                <div className="container mx-auto p-4 flex justify-between items-center">
                    <h1 className={`${montserrat.className} text-2xl font-bold`}>PC Builder</h1>
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg bg-electricBlue text-white hover:bg-electricBlue/90 dark:bg-alabasterWhite dark:text-midnightBlue dark:hover:bg-alabasterWhite/90 transition-colors duration-300"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'light' ? (
                            <Moon className="h-6 w-6 text-alabasterWhite" />
                        ) : (
                            <Sun className="h-6 w-6 text-electricBlue" />
                        )}
                    </button>
                </div>
            </header>
            <main className="flex-growcontainer">
                {children}
            </main>
            <footer className="bg-electricBlue/80 dark:bg-electricBlue/90 shadow-custom-dark backdrop-blur-sm">
                <div className="container mx-auto p-4 text-center">
                    <p className="text-sm text-midnightBlue dark:text-alabasterWhite">&copy; 2024 Jakub Krasuski. All rights reserved.</p>
                </div>
            </footer>
        </div>
        </body>
        </html>
    );
};

export default Layout;
