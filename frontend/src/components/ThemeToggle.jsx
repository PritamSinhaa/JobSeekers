import React from 'react'
import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';

const ThemeToggle = () => {
    const [isDark, setIsDark] = useState(() => {
        return document.documentElement.classList.contains('dark') ||
            localStorage.getItem('theme') === 'dark';
    });
    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('theme', 'dark');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('theme', 'light');
        }
    }, [isDark]);

    const toggleTheme = () => {
        setIsDark(!isDark);
    };

    return (
        <button onClick={toggleTheme} className='p-2 rounded-full bg-gray-200
         dark:bg-gray-800 border-gray-100 dark:border-gray-800 cursor-pointer'>
            {isDark ? <Sun size={20}/> : <Moon size={20}/>}
        </button>
    )
}

export default ThemeToggle