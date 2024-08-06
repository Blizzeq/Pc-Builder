import { ReactNode } from 'react';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

interface LayoutProps {
    children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
    return (
        <html lang="en">
        <body className={`${inter.className} bg-[#c0b3a0] text-[#35454c] dark:bg-[#35454c] dark:text-[#c0b3a0] antialiased transition-colors duration-300`}>
        <header className="sticky top-0 bg-[#ac8e69]/80 dark:bg-[#5c8491]/80 shadow-md backdrop-blur-sm z-50">
            <div className="container mx-auto p-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold">Pc Builder</h1>
            </div>
        </header>
        <main className="container mx-auto p-4">
            {children}
        </main>
        <footer className="bg-[#ac8e69]/80 dark:bg-[#5c8491]/80 shadow-md mt-8 backdrop-blur-sm">
            <div className="container mx-auto p-4 text-center">
                <p className="text-sm text-[#35454c] dark:text-[#c0b3a0]">&copy; 2024 Jakub Krasuski. All rights reserved.</p>
            </div>
        </footer>
        </body>
        </html>
    );
};

export default Layout;
