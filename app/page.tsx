'use client';

import React from 'react';
import Obliczenia from '@/components/Obliczenia';

const Page = () => {
    return (
        <div className="min-h-screen bg-coolGray dark:bg-midnightBlue text-midnightBlue dark:text-alabasterWhite transition-colors duration-300 p-4 flex items-center justify-center">
            <div className="container mx-auto p-6 bg-white dark:bg-midnightBlue shadow-custom-light dark:shadow-custom-dark rounded-lg">
                <Obliczenia />
            </div>
        </div>
    );
};

export default Page;
